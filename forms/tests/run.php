<?php
// php forms/tests/run.php: the real receiver on PHP's own server, against stand-ins for Google and Telegram.
declare(strict_types=1);

const TOKEN = '123456:test-token-test-token-test-token-0';
const GOOD = ['token' => 'good', 'name' => ' Aziz ', 'contactType' => 'Telefon', 'contact' => '+998 90 123 45 67', 'service' => 'ERP va CRM', 'details' => "Ombor\nva savdo", 'page' => '/services/erp/', 'language' => 'uz', 'consent' => true];

$dir = sys_get_temp_dir() . '/ronna-forms-' . bin2hex(random_bytes(4));
$home = "$dir/ronna-forms";
mkdir("$dir/httpdocs", recursive: true);
mkdir($home);
passthru('cp -r ' . escapeshellarg(dirname(__DIR__) . '/api') . ' ' . escapeshellarg("$dir/httpdocs/api"));

$port = static function (): int {
    $s = stream_socket_server('tcp://127.0.0.1:0');
    return (int) substr(strrchr(stream_socket_get_name($s, false), ':'), 1);
};
$serve = static fn(int $at, array $args, string $log) => proc_open([PHP_BINARY, '-S', "127.0.0.1:$at", ...$args], [2 => ['file', $log, 'a'], 1 => ['file', $log, 'a']], $pipes, null, ['STUB_DIR' => $dir] + getenv());
$stub = $port();
$site = $port();
$drawing = $port();
const NO_DRAWING = ['-d', 'disable_functions=imagettftext']; // most tests read the words, so they run as on a hosting without gd
$servers = [
    $serve($stub, [__DIR__ . '/stub.php'], "$dir/stub.log"),
    $serve($site, ['-t', "$dir/httpdocs", '-d', 'log_errors=1', ...NO_DRAWING], "$dir/site.log"),
    $serve($drawing, ['-t', "$dir/httpdocs", '-d', 'log_errors=1'], "$dir/site.log"),
];
register_shutdown_function(static function () use ($servers, $dir): void {
    array_map(proc_terminate(...), $servers);
    passthru('rm -rf ' . escapeshellarg($dir));
});
foreach ([$stub, $site, $drawing] as $p) {
    for ($i = 0; $i < 100 && !@fsockopen('127.0.0.1', $p); $i++) {
        usleep(50_000);
    }
}

$settings = static fn(array $set = []) => file_put_contents("$home/settings.ini", implode("\n", array_map(static fn($k, $v) => "$k = \"$v\"", array_keys($set += [
    'RECAPTCHA_SECRET' => 'right', 'TELEGRAM_TOKEN' => TOKEN, 'TELEGRAM_CHAT' => '-1001', 'RECAPTCHA_URL' => "http://127.0.0.1:$stub/siteverify", 'TELEGRAM_URL' => "http://127.0.0.1:$stub",
]), $set)));
$mode = static fn(string $m) => file_put_contents("$dir/mode", $m);
$visitor = 0;
$draws = false;
$post = static function (array|string $form = [], ?string $from = null, string $type = 'application/json', string $method = 'POST') use ($site, $drawing, &$draws, &$visitor): int {
    $c = curl_init('http://127.0.0.1:' . ($draws ? $drawing : $site) . "/api/request.php");
    curl_setopt_array($c, [CURLOPT_CUSTOMREQUEST => $method, CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POSTFIELDS => is_string($form) ? $form : json_encode($form + GOOD, JSON_UNESCAPED_UNICODE),
        CURLOPT_HTTPHEADER => ["Content-Type: $type", 'X-Forwarded-For: 6.6.6.6, ' . ($from ?? '10.0.' . intdiv(++$visitor, 256) . '.' . $visitor % 256)]]);
    $body = curl_exec($c);
    same('', $body, 'an answer has no body');
    return curl_getinfo($c, CURLINFO_RESPONSE_CODE);
};
$taken = static function () use ($dir): array { // and forgets them
    $lines = @file("$dir/taken", FILE_IGNORE_NEW_LINES) ?: [];
    @unlink("$dir/taken");
    return array_map(static fn($l) => json_decode($l, true)['text'], $lines);
};
$left = static fn(): int => count(glob("$home/unsent/*.json"));
$task = static function (string ...$args) use ($dir, &$draws): array {
    $p = proc_open([PHP_BINARY, ...($draws ? [] : NO_DRAWING), "$dir/httpdocs/api/send.php", ...$args], [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $io);
    [$out, $err] = array_map(stream_get_contents(...), [$io[1], $io[2]]);
    return [proc_close($p), $out, $err];
};
$clear = static fn() => array_map(unlink(...), glob("$home/{unsent/*.json,tries.json}", GLOB_BRACE));

function same(mixed $want, mixed $got, string $what): void
{
    if ($want !== $got) {
        throw new Exception("$what: want " . var_export($want, true) . ', got ' . var_export($got, true));
    }
}
function has(string $part, string $in, string $what): void
{
    str_contains($in, $part) || throw new Exception("$what: no \"$part\" in: $in");
}

$tests = [
    'status for each case' => static function () use ($post, $taken, $left) {
        foreach ([
            'accepted' => [202, []], 'over the free quota' => [202, ['token' => 'over-quota']], 'only what is asked' => [202, ['details' => '', 'service' => '']],
            'no token' => [403, ['token' => '']], 'token of another type' => [403, ['token' => ['x']]], 'bot' => [403, ['token' => 'bot']], 'invalid' => [403, ['token' => 'invalid']],
            'other site' => [403, ['token' => 'other-site']], 'other action' => [403, ['token' => 'other-action']], 'google down' => [503, ['token' => 'down']],
            'no name' => [400, ['name' => '  ']], 'name of another type' => [400, ['name' => ['Aziz']]], 'no consent' => [400, ['consent' => false]], 'consent as a word' => [400, ['consent' => 'true']],
            'details too long' => [400, ['details' => str_repeat('x', 3001)]], 'longest details' => [202, ['details' => str_repeat('ў', 3000)]], 'too large' => [400, ['details' => str_repeat('x', 40000)]],
            'not json' => [400, 'name=x'], 'json, not a form' => [400, '"x"'], 'broken text' => [400, "{\"name\":\"\xff\xfe\"}"], 'nothing' => [400, '{}'],
        ] as $case => [$want, $form]) {
            same($want, $post($form), $case);
        }
        same(400, $post(type: 'text/plain'), 'a form from another site');
        same(202, $post(type: 'Application/JSON; charset=utf-8'), 'type with a charset');
        same(405, $post(method: 'GET'), 'wrong method');
        same(5, count($taken()), 'only what passed goes to Telegram');
        same(0, $left(), 'left on disk');
    },
    'the message holds the whole request' => static function () use ($post, $taken, $dir) {
        $post();
        $raw = json_decode(file("$dir/taken")[0], true);
        same(['chat_id', 'text', 'parse_mode', 'link_preview_options'], array_keys($raw), 'HTML, no preview');
        same('HTML', $raw['parse_mode'], 'parse_mode');
        [$text] = $taken();
        $l = "\n┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n";
        same(1, preg_match("~^🆕 <b>Yangi ariza</b>{$l}👤 <b>Yuboruvchi</b>\nIsm: <b>Aziz</b>\nTelefon: \+998 90 123 45 67{$l}💼 <b>Xizmat</b>\nERP va CRM{$l}📝 <b>Vazifa</b>\n<blockquote>Ombor\nva savdo</blockquote>{$l}"
            . "🌐 <b>Qaysi sahifadan</b>\n<a href=\"https://ronna\.uz/services/erp/\">ERP va CRM</a>\nTil: O'zbekcha{$l}🕒 <b>Vaqt</b>\n\d\d\.\d\d\.\d{4} \d\d:\d\d{$l}🔒 <b>Tekshiruv</b>\nRozilik: berilgan\nreCAPTCHA: 0\.9\nAriza: <code>\d{8}-\d{6}-[0-9a-f]{8}</code>\n\n#ariza$~u", $text), $text);
    },
    'an empty part is left out, the page is named' => static function () use ($post, $taken) {
        $post(['details' => '', 'service' => '', 'contactType' => '', 'page' => '/ru/contact/', 'language' => 'ru']);
        $post(['page' => '/x"><b>/', 'language' => '']);
        [$a, $b] = $taken();
        same([false, false], [str_contains($a, 'Vazifa'), str_contains($a, 'Xizmat')], $a);
        has("\nAloqa: +998", $a, 'the way of contact was not named');
        has("<a href=\"https://ronna.uz/ru/contact/\">Aloqa</a>\nTil: Ruscha", $a, 'page and language');
        has("</b>\n/x\"&gt;&lt;b&gt;/\n", $b, 'a strange address is no link');
    },
    'a visitor cannot forge a field or formatting' => static function () use ($post, $taken) {
        $post(['name' => "<b>Aziz</b>\r\nAloqa: evil\u{2028}*x*\u{202E}", 'details' => "a\r\n\r\n\r\n \n\nb\u{202E}\0 & [c](http://evil.uz)"]);
        [$text] = $taken();
        has("Ism: <b>&lt;b&gt;Aziz&lt;/b&gt; Aloqa: evil *x*</b>\n", $text, 'name on one line, as typed');
        has("<blockquote>a\n\nb &amp; [c](http://evil.uz)</blockquote>\n", $text, 'the task inside its quote');
    },
    'a long request goes in parts and none twice' => static function () use ($post, $taken, $left, $mode, $task) {
        $mode('one-part');
        same(202, $post(['details' => $emoji = str_repeat('😀', 3000)]), 'long');
        same([1, 1], [count($taken()), $left()], 'the second part was refused');
        $mode('');
        same(0, $task()[0], 'task');
        $parts = $taken();
        same([1, 0], [count($parts), $left()], 'only the second part goes');
        has('davomi', $parts[0], 'says what it continues');
        $post(['details' => $emoji]);
        preg_match_all('~<blockquote>(.*?)</blockquote>~su', implode('', $taken()), $m);
        same($emoji, implode('', $m[1]), 'nothing cut or broken');
        $post(['details' => $signs = str_repeat('<&>', 1000)]);
        same([1, true], [count($t = $taken()), str_contains($t[0], htmlspecialchars($signs))], 'signs count as one, not as they are escaped');
    },
    'a request goes as a receipt' => static function () use ($post, $taken, $left, $mode, $task, &$draws) {
        extension_loaded('gd') || throw new Exception('this PHP has no gd');
        $draws = true;
        $post();
        [$t] = $all = $taken();
        same([1, 0], [count($all), $left()], 'one picture');
        same(1, preg_match('~^\[photo 1280x\d+\]\n<b>Aziz</b>\n\+998 90 123 45 67$~', $t), $t);
        $post(['details' => '', 'service' => '', 'page' => '', 'language' => '', 'name' => '<b>😀😀</b>', 'contact' => '@aziz']);
        has("\n<b>&lt;b&gt;😀😀&lt;/b&gt;</b>\n@aziz", $taken()[0], 'the caption has what the font cannot draw');
        foreach (['long' => str_repeat('Омбор ҳисоби ', 230), 'one word' => str_repeat('W', 3000), 'emoji' => 'Salom 😀', 'many rows' => rtrim(str_repeat("a\n", 40))] as $case => $details) {
            $post(['details' => $details]);
            $t = $taken();
            same(2, count($t), "$case: picture and text");
            has('<blockquote>' . trim($details) . '</blockquote>', $t[1], "$case: the whole task as text");
        }
        $mode('one-part');
        $post(['details' => 'Salom 😀']);
        $mode('');
        same([1, 1, 0, 1, 0], [count($taken()), $left(), $task()[0], count($taken()), $left()], 'the picture is not sent twice');
        $mode('no-photo');
        $post();
        $t = $taken();
        same([1, 0], [count($t), $left()], 'a refused picture goes as text');
        has('📝 <b>Vazifa</b>', $t[0], 'whole');
        $mode('');
        has('requests go as a receipt: ok', $task('check')[1], 'check');
        $draws = false;
        has('requests go as text', $task('check')[1], 'check without gd');
    },
    'Telegram down: nothing is lost' => static function () use ($post, $taken, $left, $mode, $task) {
        $mode('down');
        same([202, 202], [$post(['name' => 'Bir']), $post(['name' => 'Ikki'])], 'the visitor is not turned away');
        [$code, , $err] = $task();
        same([1, 2], [$code, $left()], 'both wait');
        has('502', $err, 'the task says why');
        same(false, str_contains($err, 'test-token'), 'no token in errors');
        $mode('');
        same([0, ''], [($r = $task())[0], $r[2]], 'the task is quiet when all is sent');
        same([2, 0], [count($taken()), $left()], 'both sent once');
    },
    'one refused request does not hold up the others' => static function () use ($post, $taken, $left, $task, $home) {
        same(202, $post(['name' => 'REFUSE']), 'refused');
        touch(glob("$home/unsent/*.json")[0], time() - 60);
        same(202, $post(['name' => 'Keyingi']), 'next');
        same([1, 1], [count($taken()), $left()], 'the next one was sent');
        same([1, 1], [$task()[0], $left()], 'the refused one stays and the task reports it');
    },
    'two at once send nothing twice' => static function () use ($post, $taken, $left, $mode, $dir) {
        $mode('down');
        for ($i = 0; $i < 8; $i++) {
            $post(['name' => "Mijoz $i"]);
        }
        $mode('');
        $run = array_map(static fn() => proc_open([PHP_BINARY, ...NO_DRAWING, "$dir/httpdocs/api/send.php"], [1 => ['file', '/dev/null', 'w']], $io), range(1, 4));
        array_map(proc_close(...), $run);
        $names = array_map(static fn($t) => explode("\n", $t)[3], $taken());
        same([8, 8, 0], [count($names), count(array_unique($names)), $left()], 'sent, different, left');
    },
    'a public channel gets nothing' => static function () use ($post, $taken, $left, $mode, $task) {
        $mode('public');
        same(202, $post(), 'the visitor');
        same([0, 1], [count($taken()), $left()], 'kept, not sent');
        has('is public', $task()[2], 'the task says why');
    },
    'the limit counts by address' => static function () use ($post) {
        for ($i = 0; $i < 10; $i++) {
            same(403, $post(['token' => 'bot'], '1.2.3.4'), "try $i");
        }
        same(429, $post(from: '1.2.3.4'), 'the eleventh');
        same(202, $post(from: '1.2.3.5'), 'another visitor');
        for ($i = 0; $i < 10; $i++) {
            $post(['token' => 'bot'], "2001:db8:1:2::$i");
        }
        same(429, $post(from: '2001:db8:1:2:ffff::9'), 'IPv6 counts by /64');
        same(202, $post(from: '2001:db8:1:3::1'), 'the next /64');
    },
    'the limit forgets' => static function () use ($home) {
        require_once dirname(__DIR__) . '/api/src/boot.php';
        $l = new Ronna\Forms\Limiter("$home/tries.json", 1, 60);
        same([true, false, true], [$l->allow('a', 1000), $l->allow('a', 1059), $l->allow('a', 1060)], 'after a minute');
        same('8.8.8.8', Ronna\Forms\Limiter::address(['REMOTE_ADDR' => '8.8.8.8', 'HTTP_X_FORWARDED_FOR' => '1.1.1.1']), 'a visitor cannot name an address');
        same(false, str_contains(file_get_contents("$home/tries.json"), '"a"'), 'no address on disk');
    },
    'wrong settings: said by name, no request taken' => static function () use ($post, $settings, $task, $home) {
        foreach ([
            'RECAPTCHA_SECRET' => ['', 'wrong'], 'TELEGRAM_TOKEN' => ['', 'x'], 'TELEGRAM_CHAT' => ['', '@ronna_uz', '1001'],
        ] as $name => $values) {
            foreach ($values as $v) {
                $settings([$name => $v]);
                same([503, $v === 'wrong' ? 405 : 503], [$post(), $post(method: 'GET')], "$name '$v'"); // only Google knows a wrong secret
                [$code, , $err] = $task('check');
                same(1, $code, 'check');
                has($name, $err, 'check names it');
            }
        }
        unlink("$home/settings.ini");
        same(503, $post(), 'no settings');
        has('settings.ini', $task()[2], 'the task names the file');
        $settings();
    },
    'check says what is right and sends nothing' => static function () use ($task, $taken, $mode) {
        [$code, $out] = $task('check');
        same(0, $code, 'check');
        has('Private channel "Arizalar", the bot may post: ok', $out, 'check');
        same([], $taken(), 'sent');
        $mode('member');
        has('may not post', $task('check')[2], 'a bot without the right to post');
    },
    'nothing private is open or logged' => static function () use ($post, $site, $home, $dir) {
        $post(['name' => 'Maxfiy Ism', 'token' => 'bot']);
        $post(['name' => 'Maxfiy Ism']);
        same(['0600', '0700'], array_map(static fn($f) => substr(sprintf('%o', fileperms("$home/$f")), -4), ['tries.json', 'unsent']), 'rights');
        $log = file_get_contents("$dir/site.log");
        foreach (['Maxfiy', 'right', 'test-token', '+998'] as $word) {
            same(false, str_contains($log, $word), "\"$word\" in the log");
        }
        foreach (['send.php' => 404, 'src/App.php' => 200] as $file => $want) {
            $c = curl_init("http://127.0.0.1:$site/api/$file");
            curl_setopt($c, CURLOPT_RETURNTRANSFER, true);
            same(['', $want], [curl_exec($c), curl_getinfo($c, CURLINFO_RESPONSE_CODE)], $file);
        }
        same(false, (bool) preg_match('/PHP (Warning|Notice|Deprecated|Fatal)/', $log), 'warnings: ' . $log);
    },
];

$failed = 0;
foreach ($tests as $name => $test) {
    $settings();
    $mode('');
    $draws = false;
    $clear();
    $taken();
    try {
        $test();
        echo "ok    $name\n";
    } catch (Throwable $e) {
        $failed++;
        echo "FAIL  $name\n      ", mb_strimwidth($e->getMessage(), 0, 600, "..."), " (line {$e->getLine()})\n";
    }
}
exit($failed ? 1 : 0);
