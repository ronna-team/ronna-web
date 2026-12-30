<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** A request as a till receipt. Font: JetBrains Mono (OFL), with Cyrillic; every letter is equally wide, so places are counted in columns. */
final class Paper
{
    private const WIDTH = 1280;
    private const LEFT = 220;
    private const RIGHT = 1060;
    private const TEXT = 38; // pixels
    private const COLUMNS = 36; // letters of TEXT between LEFT and RIGHT
    private const ROW = 57;
    private const TASK_ROWS = 16; // Telegram makes a taller picture too small to read
    /** What the font cannot draw, such as an emoji. */
    private const MISSING = '/[^\n\x20-\x7E\xA0-\xAC\xAE-\x{17F}\x{18F}\x{259}\x{2BC}\x{401}-\x{40C}\x{40E}-\x{44F}\x{451}-\x{45C}\x{45E}\x{45F}\x{490}-\x{493}\x{49A}\x{49B}\x{4A2}\x{4A3}\x{4AE}-\x{4B3}\x{4B6}\x{4B7}\x{4BA}\x{4BB}\x{4D8}\x{4D9}\x{4E8}\x{4E9}\x{2010}\x{2013}\x{2014}\x{2018}-\x{2022}\x{2026}\x{2030}\x{2039}\x{203A}\x{20AC}\x{20BD}\x{2116}\x{2122}\x{2190}-\x{2193}\x{2212}\x{2248}\x{2260}\x{2264}\x{2265}\x{2713}]+/u';
    private const SAME = ["\u{2BB}" => "\u{2018}", "\t" => ' ', "\u{202F}" => ' ', "\u{2009}" => ' ']; // drawn alike

    public static function works(): bool
    {
        return function_exists('imagettftext') && function_exists('imagepng');
    }

    /**
     * @param array<string, string> $fields one without text is left out
     * @return array{string, bool} the PNG, and whether the whole task is on it
     */
    public static function draw(array $fields, string $task, string $time, string $number): array
    {
        $fields = array_filter(array_map(self::known(...), $fields), static fn(string $v) => $v !== '');
        $values = self::COLUMNS - 2 - max([0, ...array_map(static fn($k) => mb_strlen((string) $k, 'UTF-8'), array_keys($fields))]);
        $fields = array_map(static fn(string $v) => self::wrap($v, $values), $fields);
        $known = self::known($task);
        $lines = self::wrap($known, self::COLUMNS);
        $whole = $known === trim(strtr($task, self::SAME)) && count($lines) <= self::TASK_ROWS;
        if (count($lines) > self::TASK_ROWS) {
            $lines = array_slice($lines, 0, self::TASK_ROWS);
            $lines[] = rtrim(mb_substr(array_pop($lines), 0, self::COLUMNS - 1, 'UTF-8'), ' .') . '…';
        }

        $height = 896 - 88 + array_sum(array_map(static fn(array $l) => 14 + count($l) * self::ROW, $fields)) - 4 * 71
            + ($lines ? 88 + (count($lines) - 1) * self::ROW + 62 : 0) + 272;
        $image = imagecreatetruecolor(self::WIDTH, $height);
        $color = static fn(int $rgb): int => imagecolorallocate($image, $rgb >> 16, $rgb >> 8 & 255, $rgb & 255);
        [$ink, $grey, $dash] = [$color(0x1B1B1F), $color(0x66666F), $color(0x9A9AA3)];
        imagefill($image, 0, 0, $color(0xD5DAE3));
        imagefilledrectangle($image, 140, 78, 1139, $height - 80, $color(0xFFFFFF));
        $edge = self::picture('edge');
        imagecopy($image, $edge, 140, 58, 0, 0, 1000, 20);
        imageflip($edge, IMG_FLIP_VERTICAL);
        imagecopy($image, $edge, 140, $height - 79, 0, 0, 1000, 20);
        $logo = self::picture('logo');
        imagecopy($image, $logo, intdiv(self::WIDTH - imagesx($logo), 2), 168, 0, 0, imagesx($logo), imagesy($logo));

        $middle = static fn(int $y, string $text, int $color, int $size) => self::write($image, (int) ((self::WIDTH - self::wide($text, $size)) / 2), $y, $text, $color, $size);
        $rule = static function (int $y) use ($image, $dash): void {
            for ($x = self::LEFT; $x < self::RIGHT; $x += 23) { // the last dash ends at RIGHT
                imagefilledrectangle($image, $x, $y - 2, min($x + 12, self::RIGHT - 1), $y + 1, $dash);
            }
        };
        $middle(332, 'Yangi ariza', $ink, 60);
        $middle(387, $time, $grey, 34);
        $rule(448);
        $y = 463;
        foreach ($fields as $name => $value) {
            $y += 14;
            self::write($image, self::LEFT, $y + self::ROW, (string) $name, $grey);
            foreach ($value as $line) {
                $y += self::ROW;
                self::write($image, (int) (self::RIGHT - self::wide($line)), $y, $line, $ink);
            }
        }
        $rule($y += 62);
        if ($lines) {
            $y += 88 - self::ROW;
            foreach ($lines as $line) {
                self::write($image, self::LEFT, $y += self::ROW, $line, $ink);
            }
            $rule($y += 62);
        }
        $middle($y + 88, "№ $number", $grey, 34);

        ob_start();
        imagepng($image, null, 9);
        return [(string) ob_get_clean(), $whole];
    }

    private static function write(\GdImage $image, int $x, int $y, string $text, int $color, int $size = self::TEXT): void
    {
        imagettftext($image, $size * 0.75, 0, $x, $y, $color, __DIR__ . '/paper/mono.ttf', strtr($text, ['ҳ' => 'х', 'Ҳ' => 'Х']));
        foreach (mb_str_split($text, 1, 'UTF-8') as $i => $letter) { // the font has no ҳ: х with a tail is drawn instead
            if ($letter === 'ҳ' || $letter === 'Ҳ') {
                $right = $x + (int) round(self::wide('x', $size) * ($i + 1)) - 2;
                imagefilledrectangle($image, $right - 3, $y - 3, $right, $y + 7, $color);
            }
        }
    }

    private static function wide(string $text, int $size = self::TEXT): float
    {
        return mb_strlen($text, 'UTF-8') * round($size * 0.6); // whole pixels, as gd places the letters
    }

    private static function known(string $text): string
    {
        return trim((string) preg_replace(self::MISSING, '', strtr($text, self::SAME)));
    }

    /** @return list<string> a word wider than the row goes on in the next one */
    private static function wrap(string $text, int $columns): array
    {
        $lines = [];
        foreach ($text === '' ? [] : explode("\n", $text) as $paragraph) {
            $line = '';
            foreach (preg_split('/ +/', trim($paragraph)) as $word) {
                foreach (mb_str_split($word, $columns, 'UTF-8') as $piece) {
                    $longer = $line === '' ? $piece : "$line $piece";
                    if (mb_strlen($longer, 'UTF-8') > $columns) {
                        $lines[] = $line;
                        $longer = $piece;
                    }
                    $line = $longer;
                }
            }
            $lines[] = $line;
        }
        return $lines;
    }

    private static function picture(string $name): \GdImage
    {
        return imagecreatefrompng(__DIR__ . "/paper/$name.png") ?: throw new \RuntimeException("no picture $name");
    }
}
