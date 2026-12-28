<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Checks the tokens of a score-based key with Google. */
final readonly class Recaptcha
{
    public const URL = 'https://www.google.com/recaptcha/api/siteverify';
    private const ACTION = 'request'; // the same word as ACTION in send-request.js

    /** @param list<string> $hosts */
    public function __construct(private string $secret, private array $hosts, private float $minScore, private string $url = self::URL)
    {
    }

    /** The score, or null when Google or our own checks said no. Throws when the check could not be made. */
    public function score(string $token): ?float
    {
        $v = $this->ask($token);
        $errors = implode(',', $v['error-codes'] ?? []);
        $score = (float) ($v['score'] ?? 0);
        $success = ($v['success'] ?? false) === true;
        if ($success && $errors !== '') { // the static answer is not tied to a page, and Google means it to let visitors through
            App::log("recaptcha passes everybody, probably over the free quota: $errors");
            return $score;
        }
        if (!$success || ($v['action'] ?? '') !== self::ACTION || !in_array($v['hostname'] ?? '', $this->hosts, true) || $score < $this->minScore) {
            App::log("recaptcha rejected: score $score, " . ($errors ?: 'no errors'));
            return null;
        }
        return $score;
    }

    public function checkSecret(): void
    {
        $this->ask('check'); // no real token, so only a wrong secret is an error here
    }

    private function ask(string $token): array
    {
        [$status, $v] = Http::post($this->url, ['secret' => $this->secret, 'response' => $token], 8);
        if ($status !== 200) {
            throw new \RuntimeException("recaptcha: status $status");
        }
        if (preg_grep('/-input-secret$/', $v['error-codes'] ?? [])) {
            throw new \RuntimeException('recaptcha: wrong RECAPTCHA_SECRET');
        }
        return $v;
    }
}
