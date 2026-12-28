<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Counts tries per address and forgets all of them when the window ends. The file holds salted hashes, no addresses. */
final readonly class Limiter
{
    public function __construct(
        private string $file,
        private int $max = 10, // mobile operators put many people behind one address
        private int $window = 600,
    ) {
    }

    public function allow(string $address, ?int $now = null): bool
    {
        $now ??= time();
        $f = fopen($this->file, 'c+');
        if (!$f || !flock($f, LOCK_EX)) {
            throw new \RuntimeException('cannot count tries');
        }
        $seen = json_decode((string) stream_get_contents($f), true);
        if (!is_array($seen) || $now >= $seen['ends']) {
            $seen = ['ends' => $now + $this->window, 'salt' => bin2hex(random_bytes(16)), 'tries' => []];
        }
        $key = substr(hash_hmac('sha256', $address, $seen['salt']), 0, 16);
        $tries = $seen['tries'][$key] = ($seen['tries'][$key] ?? 0) + 1;
        rewind($f);
        ftruncate($f, 0);
        fwrite($f, json_encode($seen, JSON_THROW_ON_ERROR));
        fclose($f);
        return $tries <= $this->max;
    }

    /** The visitor's address; behind the hosting's own nginx, the last entry of X-Forwarded-For. An IPv6 visitor counts by /64. */
    public static function address(array $server): string
    {
        $ip = $server['REMOTE_ADDR'] ?? '';
        if (in_array($ip, ['127.0.0.1', '::1', $server['SERVER_ADDR'] ?? ''], true) && isset($server['HTTP_X_FORWARDED_FOR'])) {
            $hops = explode(',', $server['HTTP_X_FORWARDED_FOR']);
            $ip = trim(end($hops));
        }
        $raw = (string) @inet_pton($ip);
        if (strlen($raw) !== 16) {
            return $ip;
        }
        return str_starts_with($raw, str_repeat("\0", 10) . "\xff\xff") ? inet_ntop(substr($raw, 12)) : inet_ntop(substr($raw, 0, 8) . str_repeat("\0", 8));
    }
}
