<?php
declare(strict_types=1);

namespace Ronna\Forms;

final class Http
{
    /**
     * Posts a form and reads a JSON answer. Errors never hold the address, because Telegram's has the token in it.
     * @return array{int, array<string, mixed>}
     */
    public static function post(string $url, array $fields, float $seconds): array
    {
        $c = curl_init($url);
        curl_setopt_array($c, [
            CURLOPT_POSTFIELDS => array_filter($fields, is_object(...)) ? $fields : http_build_query($fields), // with a file it goes as multipart
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT_MS => (int) min(5000, $seconds * 1000),
            CURLOPT_TIMEOUT_MS => (int) ($seconds * 1000),
        ]);
        $body = curl_exec($c);
        if ($body === false) {
            throw new \RuntimeException(parse_url($url, PHP_URL_HOST) . ' cannot be reached: ' . curl_strerror(curl_errno($c)));
        }
        $json = json_decode($body, true);
        return [curl_getinfo($c, CURLINFO_RESPONSE_CODE), is_array($json) ? $json : []];
    }
}
