<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Puts the parts together from ronna-forms/settings.ini, in the folder beside the public one. */
final readonly class App
{
    private function __construct(
        public Receiver $receiver,
        public Queue $queue,
        public Telegram $telegram,
        private Recaptcha $captcha,
    ) {
    }

    public static function start(): self
    {
        umask(0o077);
        $home = dirname(__DIR__, 3) . '/ronna-forms';
        $set = (is_file("$home/settings.ini") ? parse_ini_file("$home/settings.ini", false, INI_SCANNER_RAW) : [])
            ?: throw new \RuntimeException('no readable ronna-forms/settings.ini beside the public folder');
        $missing = array_filter(['RECAPTCHA_SECRET', 'TELEGRAM_TOKEN', 'TELEGRAM_CHAT'], static fn(string $k) => ($set[$k] ?? '') === '');
        if ($missing) {
            throw new \RuntimeException('settings.ini lacks ' . implode(', ', $missing));
        }

        $captcha = new Recaptcha(
            $set['RECAPTCHA_SECRET'],
            array_map(trim(...), explode(',', $set['RECAPTCHA_HOSTS'] ?? 'ronna.uz,www.ronna.uz')),
            (float) ($set['RECAPTCHA_MIN_SCORE'] ?? 0.5),
            $set['RECAPTCHA_URL'] ?? Recaptcha::URL,
        );
        $queue = new Queue("$home/unsent");
        return new self(
            new Receiver(new Limiter("$home/tries.json"), $captcha, $queue),
            $queue,
            new Telegram($set['TELEGRAM_TOKEN'], $set['TELEGRAM_CHAT'], $set['TELEGRAM_URL'] ?? Telegram::URL),
            $captcha,
        );
    }

    /** @return list<string> what is right; throws at the first thing that is wrong */
    public function check(): array
    {
        $this->captcha->checkSecret();
        return [
            'PHP ' . PHP_VERSION . ': ok',
            'Google takes the reCAPTCHA secret: ok',
            ...$this->telegram->check(),
            Paper::works() ? 'PHP can draw, requests go as a receipt: ok' : 'PHP cannot draw (turn on the gd extension), requests go as text',
            'Unsent requests: ' . count($this->queue->pending()),
        ];
    }

    /** Goes to the site's error log, or on the screen of the scheduled task. Never a token, a secret or anything a visitor typed. */
    public static function log(string $line): void
    {
        PHP_SAPI === 'cli' ? print("$line\n") : error_log("ronna-forms: $line");
    }
}
