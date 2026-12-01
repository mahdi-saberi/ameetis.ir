<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';

headers_private();
header("Content-Security-Policy: default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
header('X-Robots-Tag: noindex, nofollow');
if (!session_start([
    'use_strict_mode' => 1,
    'cookie_httponly' => true,
    'cookie_secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || getenv('AMEETIS_SECURE_COOKIES') === '1',
    'cookie_samesite' => 'Strict',
    'cookie_path' => '/admin/',
])) {
    http_response_code(503);
    exit('ایجاد نشست مدیریت ممکن نیست.');
}
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));

try {
    $db = db();
    $initialHash = getenv('AMEETIS_ADMIN_PASSWORD_HASH') ?: '$2b$12$o9P6jZ2qGae3IUJbLpLeHuL8ZTdKYOj/p0R.sipMyxqZWOUmax.16';
    $db->prepare('INSERT OR IGNORE INTO admin (id,password_hash,must_change) VALUES (1,?,1)')->execute([$initialHash]);
    $admin = $db->query('SELECT * FROM admin WHERE id=1')->fetch();
} catch (Throwable $e) {
    error_log('Ameetis admin storage error: ' . $e->getMessage());
    http_response_code(503);
    exit('دسترسی به پایگاه داده موقتاً ممکن نیست.');
}
$now = time();
$loggedIn = ($_SESSION['credential_version'] ?? null) === (int)$admin['credential_version']
    && ($now - ($_SESSION['last_seen'] ?? 0)) <= 1800;
if ($loggedIn) $_SESSION['last_seen'] = $now;
$mustChange = (bool)$admin['must_change'];
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf'], posted('csrf'))) {
        http_response_code(403);
        exit('درخواست معتبر نیست. صفحه را دوباره بارگذاری کنید.');
    }
    $action = posted('action');
    if ($action === 'login' && !$loggedIn) {
        $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
        $db->prepare('DELETE FROM login_attempts WHERE until_time <= ?')->execute([$now]);
        $attempt = $db->prepare('SELECT attempts FROM login_attempts WHERE ip=?');
        $attempt->execute([$ip]);
        if ((int)$attempt->fetchColumn() >= 8) {
            http_response_code(429);
            $error = 'تعداد تلاش‌ها زیاد است. تا پایان مهلت ۱۵ دقیقه‌ای دوباره تلاش کنید.';
        } elseif (strlen(posted('password')) <= 72 && password_verify(posted('password'), $admin['password_hash']) && posted('username') === 'modir') {
            $db->prepare('DELETE FROM login_attempts WHERE ip=?')->execute([$ip]);
            session_regenerate_id(true);
            $_SESSION = ['csrf'=>bin2hex(random_bytes(32)), 'credential_version'=>(int)$admin['credential_version'], 'last_seen'=>$now];
            redirect('/admin/');
        } else {
            $db->prepare('INSERT INTO login_attempts VALUES (?,1,?) ON CONFLICT(ip) DO UPDATE SET attempts=attempts+1')->execute([$ip,$now+900]);
            $error = 'نام کاربری یا رمز عبور صحیح نیست.';
        }
    } elseif ($action === 'logout' && $loggedIn) {
        $_SESSION = [];
        session_regenerate_id(true);
        redirect('/admin/');
    } elseif ($action === 'change' && $loggedIn) {
        $new = is_string($_POST['new_password'] ?? null) ? $_POST['new_password'] : '';
        if (!password_verify(posted('current_password'), $admin['password_hash'])) {
            $error = 'رمز فعلی صحیح نیست.';
        } elseif (strlen($new) > 72 || length_of($new) < 12 || $new !== trim($new) || str_contains($new, "\0")
            || $new !== ($_POST['confirm_password'] ?? null) || password_verify($new, $admin['password_hash'])) {
            $error = 'رمز جدید باید متفاوت، حداقل ۱۲ نویسه و حداکثر ۷۲ بایت باشد. تکرار رمز و فاصله ابتدا و انتهای آن را بررسی کنید.';
        } else {
            $update = $db->prepare('UPDATE admin SET password_hash=?,must_change=0,credential_version=credential_version+1 WHERE id=1 AND credential_version=?');
            $update->execute([password_hash($new, PASSWORD_DEFAULT),$admin['credential_version']]);
            if ($update->rowCount() !== 1) redirect('/admin/');
            session_regenerate_id(true);
            $_SESSION = ['csrf'=>bin2hex(random_bytes(32)), 'credential_version'=>(int)$admin['credential_version']+1, 'last_seen'=>$now, 'changed'=>true];
            redirect('/admin/');
        }
    }
}

if (isset($_GET['download'])) {
    if (!$loggedIn || $mustChange) {
        http_response_code(403);
        exit('دسترسی مجاز نیست.');
    }
    $id = filter_input(INPUT_GET,'download',FILTER_VALIDATE_INT,['options'=>['min_range'=>1]]);
    $stmt = $db->prepare('SELECT resume_name,resume FROM messages WHERE id=? AND resume IS NOT NULL');
    $stmt->execute([$id ?: 0]);
    $resume = $stmt->fetch();
    if (!$resume) {
        http_response_code(404);
        exit('رزومه یافت نشد.');
    }
    header('Content-Type: application/octet-stream');
    header("Content-Disposition: attachment; filename=\"resume." . (str_ends_with(strtolower($resume['resume_name']), '.docx') ? 'docx' : 'pdf') . "\"; filename*=UTF-8''" . rawurlencode($resume['resume_name']));
    header('Content-Length: ' . strlen($resume['resume']));
    echo $resume['resume'];
    exit;
}

$changing = $loggedIn && ($mustChange || isset($_GET['password']) || posted('action') === 'change');
$changed = $loggedIn && !empty($_SESSION['changed']);
unset($_SESSION['changed']);
$page = 1;
$pages = 1;
$selected = null;
$rows = [];
if ($loggedIn && !$changing) {
    $pages = max(1, (int)ceil((int)$db->query('SELECT COUNT(*) FROM messages')->fetchColumn() / 25));
    $page = min($pages, filter_input(INPUT_GET, 'page', FILTER_VALIDATE_INT, ['options'=>['min_range'=>1]]) ?: 1);
    $query = $db->prepare('SELECT id,created_at,name,subject,resume_name FROM messages ORDER BY id DESC LIMIT 25 OFFSET :offset');
    $query->bindValue(':offset', ($page-1)*25, PDO::PARAM_INT);
    $query->execute();
    $rows = $query->fetchAll();
    if ($id = filter_input(INPUT_GET,'message',FILTER_VALIDATE_INT,['options'=>['min_range'=>1]])) {
        $query = $db->prepare('SELECT id,created_at,name,email,phone,organization,subject,message,resume_name FROM messages WHERE id=?');
        $query->execute([$id]);
        $selected = $query->fetch();
    }
}
function form_start(string $action): void {
    echo '<form method="post"><input type="hidden" name="action" value="' . h($action) . '"><input type="hidden" name="csrf" value="' . h($_SESSION['csrf']) . '">';
}
?>
<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>مدیریت پیام‌ها | آمیتیس</title>
<meta name="theme-color" content="#0c0e14"><script src="/theme.js"></script>
<link rel="stylesheet" href="/assets/fonts.css"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/theme.css">
</head>
<body><main class="shell page-content admin-shell">
<h1>مدیریت پیام‌های آمیتیس</h1>
<p><a class="text-link" href="/">بازگشت به سایت</a></p>
<?php if ($loggedIn): ?>
<div class="admin-actions">
<?php if (!$mustChange): ?><a class="text-link" href="/admin/?password=1">تغییر رمز عبور</a><?php endif ?>
<?php form_start('logout'); ?><button class="button secondary" type="submit">خروج</button></form>
</div>
<?php endif ?>
<?php if ($error): ?><p role="alert" class="form-feedback" data-state="error"><?= h($error) ?></p><?php endif ?>
<?php if ($changed): ?><p role="status" class="form-feedback" data-state="success">رمز عبور تغییر کرد.</p><?php endif ?>
<?php if (!$loggedIn): ?>
<section class="info-card admin-credentials"><h2>ورود مدیر</h2>
<?php form_start('login'); ?>
<div class="field"><label for="username">نام کاربری</label><input id="username" name="username" autocomplete="username" maxlength="64" required dir="ltr"></div>
<div class="field"><label for="password">رمز عبور</label><input id="password" type="password" name="password" autocomplete="current-password" maxlength="72" required dir="ltr"></div>
<button class="button">ورود</button></form></section>
<?php elseif ($changing): ?>
<section class="info-card admin-credentials"><h2>تغییر رمز عبور</h2>
<?php if ($mustChange): ?><p>در نخستین ورود، برای دسترسی به پیام‌ها رمز اولیه را تغییر دهید.</p><?php endif ?>
<?php form_start('change'); ?>
<div class="field"><label for="current-password">رمز فعلی</label><input id="current-password" type="password" name="current_password" autocomplete="current-password" maxlength="72" required dir="ltr"></div>
<div class="field"><label for="new-password">رمز جدید</label><input id="new-password" type="password" name="new_password" autocomplete="new-password" minlength="12" maxlength="72" required dir="ltr"></div>
<div class="field"><label for="confirm-password">تکرار رمز جدید</label><input id="confirm-password" type="password" name="confirm_password" autocomplete="new-password" minlength="12" maxlength="72" required dir="ltr"></div>
<button class="button">ذخیره رمز جدید</button></form></section>
<?php else: ?>
<?php if ($selected): ?>
<section class="info-card admin-message"><h2><?= h($selected['subject']) ?></h2>
<dl><dt>فرستنده</dt><dd><?= h($selected['name']) ?></dd><dt>ایمیل</dt><dd><bdi><?= h($selected['email']) ?></bdi></dd><dt>شماره تماس</dt><dd><bdi><?= h($selected['phone']) ?></bdi></dd><dt>سازمان یا حوزه تخصصی</dt><dd><?= h($selected['organization'] ?: '—') ?></dd><dt>زمان ثبت</dt><dd><bdi><?= h($selected['created_at']) ?> UTC</bdi></dd></dl>
<h3>متن پیام</h3><p class="message-copy"><?= h($selected['message']) ?></p>
<?php if ($selected['resume_name']): ?><a class="text-link" href="/admin/?download=<?= (int)$selected['id'] ?>">دانلود رزومه <bdi><?= h($selected['resume_name']) ?></bdi></a><?php endif ?>
</section>
<?php endif ?>
<section class="admin-inbox"><h2>پیام‌های دریافتی</h2>
<?php if (!$rows): ?><p>هنوز پیامی ثبت نشده است.</p><?php else: ?>
<div class="article-content"><div class="article-table-wrap"><table><thead><tr><th scope="col">فرستنده</th><th scope="col">موضوع</th><th scope="col">زمان ثبت (UTC)</th><th scope="col">رزومه</th></tr></thead><tbody>
<?php foreach ($rows as $row): ?>
<tr><td><a class="text-link" href="/admin/?message=<?= (int)$row['id'] ?>&amp;page=<?= $page ?>"><?= h($row['name']) ?></a></td><td><?= h($row['subject']) ?></td><td><bdi><?= h($row['created_at']) ?></bdi></td><td><?= $row['resume_name'] ? 'دارد' : '—' ?></td></tr>
<?php endforeach ?>
</tbody></table></div></div>
<nav class="admin-actions" aria-label="صفحات پیام‌ها"><?php if ($page>1): ?><a class="text-link" href="/admin/?page=<?= $page-1 ?>">صفحه قبل</a><?php endif ?><span>صفحه <?= $page ?> از <?= $pages ?></span><?php if ($page<$pages): ?><a class="text-link" href="/admin/?page=<?= $page+1 ?>">صفحه بعد</a><?php endif ?></nav>
<?php endif ?>
</section>
<?php endif ?>
</main></body></html>
