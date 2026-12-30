<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** What staff read in Telegram: a receipt with the name and the contact under it. Where PHP cannot draw, the same as text: a title, then sections with a bold name and a dashed line between them. In Telegram's HTML; everything a visitor typed goes through safe(). */
final class Message
{
    private const MAX = 4096; // Telegram's limit for one message, counted in UTF-16 units after the tags are read
    private const LINE = "\n┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n";
    private const SITE = 'https://ronna.uz';
    private const LANGUAGES = ['uz' => "O'zbekcha", 'ru' => 'Ruscha', 'en' => 'Inglizcha'];
    private const PAGES = [
        '' => 'Bosh sahifa', 'contact' => 'Aloqa', 'company' => 'Kompaniya',
        'services/ai' => "Sun'iy intellekt", 'services/consulting' => 'IT konsalting', 'services/data' => 'Data va analitika', 'services/devops' => 'DevOps',
        'services/erp' => 'ERP va CRM', 'services/home-design' => 'Uy dizayni', 'services/integration' => 'Integratsiya', 'services/marketing' => 'Raqamli marketing',
        'services/security' => 'Kiberxavfsizlik', 'services/specialists' => 'IT mutaxassislar', 'services/support' => "Qo'llab-quvvatlash", 'services/uiux' => 'UI/UX dizayn',
        'services/web' => 'Web va mobil',
    ];

    /**
     * The receipt, and after it the task as text when it did not go on the receipt whole.
     * @return list<string|array{photo: string, caption: string}>
     */
    public static function pages(array $saved): array
    {
        ['id' => $id, 'order' => $o] = $saved;
        $slug = self::slug($o['page']);
        $page = $o['page'] === '' ? '' : (isset(self::PAGES[$slug]) ? self::PAGES[$slug] . ($slug === '' ? '' : ' sahifasi') : $o['page']);
        $language = $o['language'] === 'uz' ? '' : mb_strtolower(self::LANGUAGES[$o['language']] ?? $o['language'], 'UTF-8');
        [$photo, $whole] = Paper::draw([
            'Mijoz' => $o['name'],
            self::way($o['contactType'], $o['contact']) => $o['contact'],
            'Xizmat' => $o['service'],
            'Sahifa' => implode(', ', array_filter([$page, $language])),
        ], $o['details'], self::time($saved, 'd.m.Y, H:i'), substr($id, -8)); // the number is the same on a retry, so a repeated message can be told apart
        $caption = '<b>' . self::safe($o['name']) . "</b>\n" . self::safe($o['contact']);
        return [['photo' => $photo, 'caption' => $caption], ...($whole ? [] : self::task($o['details'], $id, "📝 <b>Vazifa, to'liq</b>"))];
    }

    /** @return list<string> nearly always one; a long task goes on in the next ones, always inside a quote, so it cannot pass for another field */
    public static function parts(array $saved): array
    {
        ['id' => $id, 'order' => $o] = $saved;
        $time = self::time($saved);
        $before = [
            '🆕 <b>Yangi ariza</b>',
            "👤 <b>Yuboruvchi</b>\nIsm: <b>" . self::safe($o['name']) . "</b>\n" . self::safe($o['contactType'] ?: 'Aloqa') . ': ' . self::safe($o['contact']),
        ];
        if ($o['service'] !== '') {
            $before[] = "💼 <b>Xizmat</b>\n" . self::safe($o['service']);
        }
        $after = [
            "🌐 <b>Qaysi sahifadan</b>\n" . self::page($o['page']) . ($o['language'] === '' ? '' : "\nTil: " . self::safe(self::LANGUAGES[$o['language']] ?? $o['language'])),
            // the number is the same on a retry, so a repeated message can be told apart; Order takes no form without consent
            "🕒 <b>Vaqt</b>\n$time",
            "🔒 <b>Tekshiruv</b>\nRozilik: berilgan\nreCAPTCHA: " . sprintf('%.1f', $saved['score']) . "\nAriza: <code>$id</code>",
        ];
        $task = $o['details'];
        $whole = static fn(string $quote): string => implode(self::LINE, [...$before, ...($task === '' ? [] : ["📝 <b>Vazifa</b>\n<blockquote>$quote</blockquote>"]), ...$after]) . "\n\n#ariza";
        [$first, $rest] = self::cut($task, self::MAX - self::size($whole('')));
        return [$whole(self::safe($first)), ...self::task($rest, $id, '📝 <b>Vazifa, davomi</b>')];
    }

    /** @return list<string> */
    private static function task(string $rest, string $id, string $title): array
    {
        for ($parts = []; $rest !== '';) {
            $head = "$title\nAriza: <code>$id</code>\n";
            [$next, $rest] = self::cut($rest, self::MAX - self::size($head));
            $parts[] = "$head<blockquote>" . self::safe($next) . '</blockquote>';
        }
        return $parts;
    }

    private static function time(array $saved, string $format = 'd.m.Y H:i'): string
    {
        return (new \DateTimeImmutable("@{$saved['received']}"))->setTimezone(new \DateTimeZone('+05:00'))->format($format);
    }

    /** The way of contact in Uzbek; the form sends its name in the language of the page. */
    private static function way(string $type, string $contact): string
    {
        return match (true) {
            (bool) preg_match('/whatsapp/i', $type) => 'WhatsApp',
            (bool) preg_match('/telegram/i', $type), (bool) preg_match('~^@|t\.me/~', $contact) => 'Telegram',
            (bool) preg_match('/\S@\S+\.\S/', $contact) => 'Email',
            (bool) preg_match('/^[+\d][\d\s()-]+$/', $contact) => 'Telefon',
            default => 'Aloqa',
        };
    }

    private static function slug(string $path): string
    {
        return preg_replace('~^(?:ru|en)(?:/|$)~', '', trim($path, '/'));
    }

    /** The page by its name; only an address of our own becomes a link. */
    private static function page(string $path): string
    {
        $name = self::PAGES[self::slug($path)] ?? '';
        $text = $name === '' ? self::safe($path) : $name;
        return preg_match('~^/(?:[a-z0-9-]+/)*$~D', $path) ? '<a href="' . self::SITE . "$path\">$text</a>" : ($path === '' ? "Noma'lum" : self::safe($path));
    }

    private static function safe(string $typed): string
    {
        return htmlspecialchars($typed, ENT_NOQUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    /** How long Telegram counts a text: without tags, in UTF-16 units. */
    private static function size(string $html): int
    {
        return intdiv(strlen(mb_convert_encoding(html_entity_decode(strip_tags($html), ENT_NOQUOTES, 'UTF-8'), 'UTF-16LE', 'UTF-8')), 2);
    }

    /** @return array{string, string} the first $units of the text and what is left */
    private static function cut(string $text, int $units): array
    {
        $all = mb_convert_encoding($text, 'UTF-16LE', 'UTF-8');
        $size = 2 * $units;
        if (strlen($all) > $size && (ord($all[$size - 1]) & 0xFC) === 0xD8) {
            $size -= 2; // never through the middle of an emoji
        }
        return array_map(static fn(string $s) => mb_convert_encoding($s, 'UTF-8', 'UTF-16LE'), [substr($all, 0, $size), substr($all, $size)]);
    }
}
