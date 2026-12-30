<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** One filled-in form. Labels such as the service arrive in the language of the page. */
final readonly class Order
{
    /** field => shortest and longest, in characters */
    private const LINES = [
        'name' => [2, 100], 'contact' => [3, 100], 'contactType' => [0, 40],
        'service' => [0, 120], 'page' => [0, 120], 'language' => [0, 10],
    ];
    private const MAX_DETAILS = 3000;
    private const TURNS = '\x{202A}-\x{202E}\x{2066}-\x{2069}'; // invisible signs that show text in another order than it was typed

    /** @param array<string, string> $fields */
    private function __construct(public array $fields)
    {
    }

    /** Refuses a form without consent, keeps single-line fields on one line and checks lengths. */
    public static function fromForm(array $form): self
    {
        if (($form['consent'] ?? false) !== true) {
            throw new \InvalidArgumentException('no consent');
        }
        $fields = [];
        foreach (self::LINES as $name => [$min, $max]) {
            $fields[$name] = self::sized(trim(preg_replace(['/[' . self::TURNS . ']/u', '/[\p{Z}\p{Cc}]+/u'], ['', ' '], self::text($form, $name))), $min, $max);
        }
        $details = preg_replace(['/\r\n?/', '/[' . self::TURNS . ']|(?![\n\t])\p{Cc}/u', '/\n(?:[^\S\n]*\n){2,}/u'], ["\n", '', "\n\n"], self::text($form, 'details'));
        return new self([...$fields, 'details' => self::sized(trim($details), 0, self::MAX_DETAILS)]);
    }

    private static function text(array $form, string $name): string
    {
        $value = $form[$name] ?? '';
        return is_string($value) ? $value : throw new \InvalidArgumentException($name);
    }

    private static function sized(string $value, int $min, int $max): string
    {
        $size = mb_strlen($value, 'UTF-8');
        return $size >= $min && $size <= $max ? $value : throw new \InvalidArgumentException('length');
    }
}
