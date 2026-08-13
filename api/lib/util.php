<?php
/**
 * DevWright Labs — shared helpers: JSON I/O, validation, auth, spam defense.
 */
declare(strict_types=1);

/** Emit a JSON response with an explicit HTTP status and stop. */
function dw_json(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/** Read + decode the request body as an assoc array (JSON or form-encoded). */
function dw_read_input(): array
{
    $ctype = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($ctype, 'application/json') !== false) {
        $raw = file_get_contents('php://input') ?: '';
        if ($raw === '') {
            return [];
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }
    // fall back to form-encoded POST
    return is_array($_POST) ? $_POST : [];
}

/** Trim + coerce a field to string, capped at $max chars (multibyte-safe). */
function dw_str(array $src, string $key, int $max): string
{
    $v = isset($src[$key]) && is_scalar($src[$key]) ? trim((string) $src[$key]) : '';
    if (mb_strlen($v) > $max) {
        $v = mb_substr($v, 0, $max);
    }
    return $v;
}

/** Hash a visitor IP with the configured salt. Never store raw IPs. */
function dw_ip_hash(string $salt): ?string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if ($ip === '') {
        return null;
    }
    return hash('sha256', $salt . '|' . $ip);
}

/** Constant-time Bearer token check against the configured admin token. */
function dw_require_admin(array $cfg): void
{
    $hdr = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($hdr === '' && function_exists('apache_request_headers')) {
        $all = apache_request_headers();
        $hdr = $all['Authorization'] ?? ($all['authorization'] ?? '');
    }
    $token = '';
    if (preg_match('/^Bearer\s+(.+)$/i', trim($hdr), $m)) {
        $token = trim($m[1]);
    } elseif (isset($_GET['token']) && is_string($_GET['token'])) {
        $token = trim($_GET['token']); // convenience for the admin dashboard fetch
    }
    $expected = (string) $cfg['admin_token'];
    if ($token === '' || !hash_equals($expected, $token)) {
        dw_json(401, ['ok' => false, 'error' => 'unauthorized']);
    }
}

/** Same-origin guard: the Origin/Referer host must be allowlisted. */
function dw_check_origin(array $cfg): void
{
    $allowed = $cfg['allowed_hosts'] ?? [];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $referer = $_SERVER['HTTP_REFERER'] ?? '';
    $host = '';
    if ($origin !== '') {
        $host = parse_url($origin, PHP_URL_HOST) ?: '';
    } elseif ($referer !== '') {
        $host = parse_url($referer, PHP_URL_HOST) ?: '';
    } else {
        // No Origin/Referer at all — allow (some privacy tools strip them),
        // the honeypot + rate limit still apply.
        return;
    }
    if ($host !== '' && !in_array($host, $allowed, true)) {
        dw_json(403, ['ok' => false, 'error' => 'forbidden_origin']);
    }
}

/** RFC-ish email validation. */
function dw_valid_email(string $email): bool
{
    return $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/** Best-effort notification email. Returns true on accepted, false otherwise. Never throws. */
function dw_notify(array $cfg, array $lead): bool
{
    $n = $cfg['notify'] ?? [];
    if (empty($n['enabled'])) {
        return false;
    }
    try {
        $to = $n['to'];
        $subject = $n['subject'] ?? 'New lead';
        $body = "New lead from the DevWright Labs website\n\n"
            . 'Name:    ' . $lead['name'] . "\n"
            . 'Email:   ' . $lead['email'] . "\n"
            . 'Company: ' . ($lead['company'] !== '' ? $lead['company'] : '—') . "\n"
            . 'Source:  ' . ($lead['source'] ?? 'website') . "\n"
            . "\nMessage:\n" . $lead['message'] . "\n";
        $headers = 'From: ' . ($n['from'] ?? 'no-reply@devwrightlabs.in') . "\r\n"
            . 'Reply-To: ' . $lead['email'] . "\r\n"
            . 'Content-Type: text/plain; charset=utf-8';
        return @mail($to, $subject, $body, $headers);
    } catch (\Throwable $e) {
        return false;
    }
}
