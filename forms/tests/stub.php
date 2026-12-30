<?php
// Stands in for Google and Telegram during the tests. The file "mode" says how Telegram behaves; every message it takes goes to "taken".
$dir = getenv('STUB_DIR');
$mode = trim((string) @file_get_contents("$dir/mode"));
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$say = static function (int $status, array $answer): never {
    http_response_code($status);
    exit(json_encode($answer));
};
if ($path === '/siteverify') {
    $token = $_POST['response'];
    $good = ['success' => true, 'action' => 'request', 'hostname' => 'ronna.uz', 'score' => 0.9];
    $say($token === 'down' ? 500 : 200, match (true) {
        $_POST['secret'] !== 'right' => ['success' => false, 'error-codes' => ['invalid-input-secret']],
        $token === 'bot' => ['score' => 0.1] + $good,
        $token === 'other-site' => ['hostname' => 'evil.uz'] + $good,
        $token === 'other-action' => ['action' => 'login'] + $good,
        $token === 'over-quota' => ['success' => true, 'score' => 0.9, 'error-codes' => ['Over free quota.']],
        in_array($token, ['invalid', 'check'], true) => ['success' => false, 'error-codes' => ['invalid-input-response']],
        default => $good,
    });
}
file_put_contents("$dir/calls", basename($path) . "\n", FILE_APPEND);
if ($mode === 'down') {
    $say(502, []);
}
switch (basename($path)) {
    case 'getMe':
        $say(200, ['ok' => true, 'result' => ['id' => 7, 'username' => 'test_bot']]);
    case 'getChat':
        $say(200, ['ok' => true, 'result' => ['title' => 'Arizalar'] + ($mode === 'public' ? ['username' => 'everybody'] : [])]);
    case 'getChatMember':
        $say(200, ['ok' => true, 'result' => ['status' => $mode === 'member' ? 'member' : 'administrator', 'can_post_messages' => true]]);
    case 'sendPhoto':
        $size = getimagesize($_FILES['photo']['tmp_name']);
        if ($mode === 'no-photo' || $size['mime'] !== 'image/png' || $size[0] + $size[1] > 10000 || $_FILES['photo']['size'] > 10_000_000 || $_POST['parse_mode'] !== 'HTML') {
            $say(400, ['ok' => false, 'description' => 'Bad Request: PHOTO_INVALID_DIMENSIONS']);
        }
        file_put_contents("$dir/taken", json_encode(['text' => "[photo {$size[0]}x{$size[1]}]\n{$_POST['caption']}"]) . "\n", FILE_APPEND);
        $say(200, ['ok' => true, 'result' => []]);
    case 'sendMessage':
        $text = $_POST['text'];
        $plain = html_entity_decode(strip_tags($text), ENT_NOQUOTES);
        if (strlen(mb_convert_encoding($plain, 'UTF-16LE')) > 8192 || str_contains($text, 'REFUSE') || ($mode === 'one-part' && preg_match("/davomi|to'liq/", $text))) {
            $say(400, ['ok' => false, 'description' => 'Bad Request']);
        }
        file_put_contents("$dir/taken", json_encode($_POST) . "\n", FILE_APPEND);
        $say(200, ['ok' => true, 'result' => []]);
}
