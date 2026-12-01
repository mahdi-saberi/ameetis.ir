<?php
declare(strict_types=1);

const MAX_RESUME = 5 * 1024 * 1024;
const CAREER_SUBJECT = 'درخواست همکاری';
const CONTACT_SUBJECTS = ['همکاری سازمانی', 'آشنایی با محصولات', CAREER_SUBJECT, 'سایر موضوعات'];

function db(): PDO {
    $directory = getenv('AMEETIS_DATA_DIR') ?: dirname(__DIR__) . '/var';
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Cannot create private data directory.');
    }
    $directory = realpath($directory);
    $public = realpath($_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/../dist');
    if ($directory === false || $public === false || $directory === $public || str_starts_with($directory, $public . DIRECTORY_SEPARATOR)) {
        throw new RuntimeException('Data directory must be outside the document root.');
    }
    umask(0077);
    $db = new PDO('sqlite:' . $directory . '/ameetis.sqlite');
    $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $db->exec('PRAGMA busy_timeout = 5000');
    $db->exec("CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
        organization TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL,
        resume_name TEXT, resume_mime TEXT, resume BLOB
    );
    CREATE TABLE IF NOT EXISTS admin (
        id INTEGER PRIMARY KEY CHECK(id=1), password_hash TEXT NOT NULL,
        must_change INTEGER NOT NULL, credential_version INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS login_attempts (
        ip TEXT PRIMARY KEY, attempts INTEGER NOT NULL, until_time INTEGER NOT NULL
    )");
    return $db;
}

function h(mixed $value): string {
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function headers_private(): void {
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: same-origin');
}

function redirect(string $path): never {
    header('Location: ' . $path, true, 303);
    exit;
}

function posted(string $key): string {
    return is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
}

function length_of(string $value): int {
    $n = preg_match_all('/./us', $value);
    return $n === false ? PHP_INT_MAX : $n;
}
