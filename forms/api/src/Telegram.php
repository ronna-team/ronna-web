<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Posts to one private channel as a bot. */
final readonly class Telegram
{
    public const URL = 'https://api.telegram.org';

    public function __construct(#[\SensitiveParameter] private string $token, private string $chat, private string $url = self::URL)
    {
        if (!preg_match('/^\d+:[\w-]{30,}$/', $token)) {
            throw new \RuntimeException('TELEGRAM_TOKEN does not look like a bot token');
        }
        if (!preg_match('/^-\d+$/', $chat)) { // a name with @ is a public channel
            throw new \RuntimeException('TELEGRAM_CHAT must be the number of a private channel, with its minus');
        }
    }

    /** Text in Telegram's HTML, made by Message, which escapes what a visitor typed; no link is opened for a preview. */
    public function send(string $text, float $seconds = 8): void
    {
        $this->call('sendMessage', ['chat_id' => $this->chat, 'text' => $text, 'parse_mode' => 'HTML', 'link_preview_options' => '{"is_disabled":true}'], $seconds);
    }

    /** A PNG with a caption in Telegram's HTML. */
    public function sendPhoto(string $png, string $caption, float $seconds = 8): void
    {
        $this->call('sendPhoto', ['chat_id' => $this->chat, 'photo' => new \CURLStringFile($png, 'ariza.png', 'image/png'), 'caption' => $caption, 'parse_mode' => 'HTML'], $seconds);
    }

    /** Requests hold names and phone numbers, so a channel that anyone can open gets none. Returns the channel's name. */
    public function requirePrivate(): string
    {
        $chat = $this->call('getChat', ['chat_id' => $this->chat]);
        if (($chat['username'] ?? '') !== '' || ($chat['active_usernames'] ?? []) !== []) {
            throw new \RuntimeException('the channel in TELEGRAM_CHAT is public, nothing is sent to it');
        }
        return $chat['title'] ?? '';
    }

    /** @return list<string> */
    public function check(): array
    {
        $bot = $this->call('getMe');
        $title = $this->requirePrivate();
        $member = $this->call('getChatMember', ['chat_id' => $this->chat, 'user_id' => $bot['id']]);
        if (($member['status'] ?? '') !== 'administrator' || ($member['can_post_messages'] ?? true) !== true) {
            throw new \RuntimeException('the bot may not post in the channel: make it an administrator with "Post messages"');
        }
        return ["Telegram bot @{$bot['username']}: ok", "Private channel \"$title\", the bot may post: ok"];
    }

    private function call(string $method, array $fields = [], float $seconds = 8): array
    {
        [$status, $answer] = Http::post("$this->url/bot$this->token/$method", $fields, $seconds);
        if (($answer['ok'] ?? false) !== true) {
            throw new TelegramError("telegram $method: $status " . ($answer['description'] ?? ''), $status);
        }
        return (array) $answer['result'];
    }
}
