<?php
// POST /api/request.php: takes one order form. The visitor is answered as soon as the request is on disk, then it goes to Telegram.
// GET answers 405 when the settings are complete and 503 when they are not; the release checks this.
declare(strict_types=1);

namespace Ronna\Forms;

require __DIR__ . '/src/boot.php';

ini_set('display_errors', '0');
ignore_user_abort(true);
header('Cache-Control: no-store');
header('Allow: POST');

try {
    $app = App::start();
    $status = $_SERVER['REQUEST_METHOD'] !== 'POST' ? 405 : $app->receiver->accept(
        Limiter::address($_SERVER),
        $_SERVER['CONTENT_TYPE'] ?? '',
        (string) file_get_contents('php://input', length: Receiver::MAX_BODY + 1),
    );
} catch (\Throwable $e) {
    App::log('request not taken: ' . $e->getMessage());
    $status = 503;
}

http_response_code($status);
if (function_exists('fastcgi_finish_request')) {
    fastcgi_finish_request(); // without it the visitor waits for Telegram too, a few seconds at most
}
if ($status === 202) {
    try {
        $app->queue->flush($app->telegram, seconds: 8);
    } catch (\Throwable $e) {
        App::log('not sent, will retry: ' . $e->getMessage());
    }
}
