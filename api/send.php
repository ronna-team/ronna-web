<?php
// Scheduled task, every 5 minutes: sends the requests that Telegram did not take at once.
// "send.php check" sends nothing: it says whether the settings, Google and the channel are right.
declare(strict_types=1);

namespace Ronna\Forms;

if (isset($_SERVER['REQUEST_METHOD'])) { // not for visitors
    http_response_code(404);
    exit;
}
require __DIR__ . '/src/boot.php';

try {
    $app = App::start();
    if (($_SERVER['argv'][1] ?? '') === 'check') {
        echo implode("\n", $app->check()), "\n";
    } else {
        $app->queue->flush($app->telegram, seconds: 50);
    }
} catch (\Throwable $e) { // on stderr, so that Plesk can mail it: "Notify: errors only"
    file_put_contents('php://stderr', 'ronna-forms: ' . $e->getMessage() . "\n");
    exit(1);
}
