<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Keeps every accepted request on disk until Telegram has taken it, so a failure there loses none. */
final readonly class Queue
{
    private const MAX_PENDING = 1000;

    public function __construct(private string $dir)
    {
        if (!is_dir($dir) && !@mkdir($dir, 0o700) && !is_dir($dir)) {
            throw new \RuntimeException('cannot make the folder for unsent requests');
        }
    }

    /** Returns once the request is safely on disk. */
    public function add(Order $order, float $score): void
    {
        if (count($this->pending()) >= self::MAX_PENDING) {
            throw new \RuntimeException('too many unsent requests');
        }
        $id = gmdate('Ymd-His') . '-' . bin2hex(random_bytes(4));
        $this->write("$this->dir/$id.json", ['id' => $id, 'received' => time(), 'score' => $score, 'sent' => 0, 'order' => $order->fields]);
        App::log("$id saved, score $score");
    }

    /** Sends what is waiting. One process at a time; a request that failed before goes last, so it never holds up the others. */
    public function flush(Telegram $telegram, float $seconds): void
    {
        $end = microtime(true) + $seconds;
        $lock = fopen("$this->dir/lock", 'c');
        if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
            return; // the other process looks for new files until none is left, and the scheduled task comes after it
        }
        $tried = [];
        $refused = null;
        while ($left = array_diff($this->pending(), $tried)) {
            if (!$tried) {
                $telegram->requirePrivate();
            }
            $tried[] = $file = reset($left);
            try {
                $this->deliver($file, $telegram, $end);
            } catch (\Throwable $e) {
                touch($file);
                $refused = new \RuntimeException(basename($file, '.json') . ': ' . $e->getMessage(), 0, $e);
                if (!($e instanceof TelegramError && $e->getCode() === 400) && !$e instanceof \JsonException) {
                    break;
                }
            }
            if (microtime(true) >= $end) {
                break;
            }
        }
        if ($refused) {
            throw $refused;
        }
    }

    /** @return list<string> the waiting files, oldest first */
    public function pending(): array
    {
        clearstatcache();
        $files = glob("$this->dir/*.json");
        usort($files, static fn(string $a, string $b) => [@filemtime($a), $a] <=> [@filemtime($b), $b]);
        return $files;
    }

    private function deliver(string $file, Telegram $telegram, float $end): void
    {
        $saved = json_decode((string) file_get_contents($file), true, 8, JSON_THROW_ON_ERROR);
        $parts = self::pages($saved);
        if ($parts === null) {
            $parts = Message::parts($saved);
            $saved = ['text' => true, 'sent' => ($saved['text'] ?? false) ? $saved['sent'] : 0] + $saved; // the parts are other ones now, and a retry keeps to them
        }
        foreach (array_slice($parts, $saved['sent'], preserve_keys: true) as $i => $part) {
            $left = max(2, min(8, $end - microtime(true)));
            try {
                is_string($part) ? $telegram->send($part, $left) : $telegram->sendPhoto($part['photo'], $part['caption'], $left);
            } catch (TelegramError $e) {
                if (is_string($part) || $e->getCode() !== 400) {
                    throw $e;
                }
                App::log("{$saved['id']} goes as text, the picture was refused: " . $e->getMessage());
                $this->write($file, ['text' => true] + $saved);
                $this->deliver($file, $telegram, $end);
                return;
            }
            $this->write($file, ['sent' => $i + 1] + $saved); // a retry goes on with the next part
        }
        unlink($file);
        App::log("{$saved['id']} sent");
    }

    /** The request drawn, or null when it has to go as text: a picture is never worth a lost request. */
    private static function pages(array $saved): ?array
    {
        if (($saved['text'] ?? false) || !Paper::works()) {
            return null;
        }
        try {
            return Message::pages($saved);
        } catch (\Throwable $e) {
            App::log("{$saved['id']} goes as text, not drawn: " . $e->getMessage());
            return null;
        }
    }

    /** The file appears whole or not at all. */
    private function write(string $file, array $data): void
    {
        $f = fopen("$file.tmp", 'w');
        $json = json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
        if (!$f || fwrite($f, $json) !== strlen($json) || !fsync($f) || !fclose($f) || !rename("$file.tmp", $file)) {
            throw new \RuntimeException('cannot write a request to disk');
        }
    }
}
