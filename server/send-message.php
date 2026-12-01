<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';

headers_private();

function respond(int $status, string $message, bool $career = false): never {
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        exit;
    }
    if ($status === 201) redirect('/contact/?sent=1');
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>فرم تماس آمیتیس</title><link rel="stylesheet" href="/assets/fonts.css"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/theme.css"><main class="shell page-content"><h1>فرم تماس آمیتیس</h1><p>' . h($message) . '</p><a class="text-link" href="/contact/' . ($career ? '?topic=careers' : '') . '">بازگشت به فرم</a></main>';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'برای ثبت پیام از فرم تماس استفاده کنید.');
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 6 * 1024 * 1024 || (!$_POST && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0)) {
    respond(413, 'حجم ارسال بیش از حد مجاز است.');
}
$name = posted('name');
$email = posted('email');
$phone = strtr(posted('phone'), array_combine(preg_split('//u', '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', -1, PREG_SPLIT_NO_EMPTY), str_split('01234567890123456789')));
$phone = preg_replace('/[\s().-]+/u', '', $phone) ?? '';
$organization = posted('organization');
$subject = posted('subject');
$message = posted('message');
$career = $subject === CAREER_SUBJECT;
if ($name === '' || length_of($name) > 120 || strlen($email) > 200 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !preg_match('/^\+?[0-9]{7,15}$/D', $phone) || length_of($organization) > 180
    || !in_array($subject, CONTACT_SUBJECTS, true) || length_of($message) < 10 || length_of($message) > 6000) {
    respond(422, 'نام، ایمیل، شماره تماس، موضوع و متن پیام را بررسی کنید.', $career);
}

$resumeName = $resumeMime = $resume = null;
$file = $_FILES['resume'] ?? null;
if ($career || ($file && ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE)) {
    if (!$career || !$file || ($file['error'] ?? null) !== UPLOAD_ERR_OK || $file['size'] < 1
        || $file['size'] > MAX_RESUME || !is_uploaded_file($file['tmp_name'])) {
        respond(422, 'برای درخواست همکاری یک رزومه PDF یا DOCX تا ۵ مگابایت بارگذاری کنید.', $career);
    }
    $resumeName = basename(str_replace('\\', '/', $file['name']));
    $type = strtolower(pathinfo($resumeName, PATHINFO_EXTENSION));
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $pdf = $type === 'pdf' && $mime === 'application/pdf';
    $docx = $type === 'docx' && $mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    if ((!$pdf && !$docx) || length_of($resumeName) > 180 || preg_match('/[\x00-\x1f\x7f]/', $resumeName)) {
        respond(422, 'فقط فایل معتبر PDF یا DOCX پذیرفته می‌شود.', true);
    }
    $resumeMime = $mime;
    $resume = file_get_contents($file['tmp_name']);
    if ($resume === false) respond(500, 'خواندن فایل ممکن نشد. دوباره تلاش کنید.', true);
}

try {
    $statement = db()->prepare('INSERT INTO messages (name,email,phone,organization,subject,message,resume_name,resume_mime,resume)
        VALUES (:name,:email,:phone,:organization,:subject,:message,:resume_name,:resume_mime,:resume)');
    foreach (['name'=>$name,'email'=>$email,'phone'=>$phone,'organization'=>$organization,'subject'=>$subject,'message'=>$message,'resume_name'=>$resumeName,'resume_mime'=>$resumeMime] as $key => $value) {
        $statement->bindValue(':' . $key, $value, $value === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    }
    $statement->bindValue(':resume', $resume, $resume === null ? PDO::PARAM_NULL : PDO::PARAM_LOB);
    $statement->execute();
    respond(201, 'پیام شما ثبت شد.');
} catch (Throwable $e) {
    error_log('Ameetis contact storage error: ' . $e->getMessage());
    respond(503, 'ثبت پیام موقتاً ممکن نیست. لطفاً دوباره تلاش کنید.', $career);
}
