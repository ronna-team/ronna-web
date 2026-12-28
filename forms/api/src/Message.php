<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** The words staff read in the channel. */
final class Message
{
    private const MAX = 4096; // Telegram's limit for one message, counted in UTF-16 units

    /** @return list<string> nearly always one; what the visitor typed freely comes last, so it cannot pass for another field */
    public static function parts(array $saved): array
    {
        ['id' => $id, 'order' => $o] = $saved;
        $lines = array_filter([
            'Ism' => $o['name'],
            'Aloqa' => ltrim("{$o['contactType']}: {$o['contact']}", ': '),
            'Xizmat' => $o['service'],
            'Sahifa' => trim("{$o['page']} ({$o['language']})"),
            'Vaqt' => (new \DateTimeImmutable("@{$saved['received']}"))->setTimezone(new \DateTimeZone('+05:00'))->format('d.m.Y H:i'),
            'Rozilik' => 'berilgan', // Order takes no form without it
            'reCAPTCHA' => sprintf('%.1f', $saved['score']),
            'Ariza' => $id, // the same on a retry, so a repeated message can be told apart
        ], static fn(string $v) => $v !== '');
        $text = "Yangi ariza\n\n" . implode("\n", array_map(static fn(string $k, string $v) => "$k: $v", array_keys($lines), $lines));
        if ($o['details'] !== '') {
            $text .= "\n\nVazifa:\n{$o['details']}";
        }
        return self::split($text, "Ariza $id, davomi:\n");
    }

    /** @return list<string> */
    private static function split(string $text, string $next): array
    {
        $rest = mb_convert_encoding($text, 'UTF-16LE', 'UTF-8');
        for ($parts = [], $head = ''; $rest !== ''; $head = $next) {
            $size = 2 * (self::MAX - strlen($head));
            if (strlen($rest) > $size && (ord($rest[$size - 1]) & 0xFC) === 0xD8) {
                $size -= 2; // never through the middle of an emoji
            }
            $parts[] = $head . mb_convert_encoding(substr($rest, 0, $size), 'UTF-8', 'UTF-16LE');
            $rest = substr($rest, $size);
        }
        return $parts;
    }
}
