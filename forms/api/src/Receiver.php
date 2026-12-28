<?php
declare(strict_types=1);

namespace Ronna\Forms;

/** Takes one form and returns the HTTP status; send-request.js has a message for each. */
final readonly class Receiver
{
    public const MAX_BODY = 32 << 10;

    public function __construct(private Limiter $tries, private Recaptcha $captcha, private Queue $queue)
    {
    }

    public function accept(string $address, string $type, string $body): int
    {
        if (!$this->tries->allow($address)) {
            return 429;
        }
        // a JSON body cannot be posted from another site without CORS, which is not offered
        if (strtolower(trim(explode(';', $type)[0])) !== 'application/json' || strlen($body) > self::MAX_BODY) {
            return 400;
        }
        try {
            $form = json_decode($body, true, 4, JSON_THROW_ON_ERROR);
            $order = Order::fromForm(is_array($form) ? $form : []);
        } catch (\JsonException | \InvalidArgumentException) {
            return 400;
        }
        $token = $form['token'] ?? '';
        if (!is_string($token) || $token === '') {
            return 403;
        }
        $score = $this->captcha->score($token);
        if ($score === null) {
            return 403;
        }
        $this->queue->add($order, $score);
        return 202;
    }
}
