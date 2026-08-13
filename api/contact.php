<?php
/**
 * DevWright Labs — public contact endpoint.
 * POST JSON or form-encoded: { name, email, company?, message, website? (honeypot) }
 * Validates, blocks spam (honeypot + rate limit), persists the lead, emails a notice.
 */
declare(strict_types=1);

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/lib/util.php';
require __DIR__ . '/lib/db.php';

// ---- Method guard ----
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Allow: POST');
    dw_json(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// ---- Same-origin guard ----
dw_check_origin($cfg);

// ---- Parse input ----
$in = dw_read_input();

// ---- Honeypot: bots fill hidden "website" field; humans never see it ----
$honey = dw_str($in, 'website', 255);
if ($honey !== '') {
    // Pretend success so bots don't retry, but persist nothing.
    dw_json(200, ['ok' => true, 'message' => 'Thanks — we\'ll be in touch.']);
}

// ---- Field extraction (bounded) ----
$name    = dw_str($in, 'name', 120);
$email   = dw_str($in, 'email', 190);
$company = dw_str($in, 'company', 160);
$message = dw_str($in, 'message', 5000);

// ---- Validation with field-level errors ----
$errors = [];
if ($name === '' || mb_strlen($name) < 2) {
    $errors['name'] = 'Please enter your name.';
}
if (!dw_valid_email($email)) {
    $errors['email'] = 'Please enter a valid email address.';
}
if ($message === '' || mb_strlen($message) < 10) {
    $errors['message'] = 'Please include a short message (at least 10 characters).';
}
if ($errors) {
    dw_json(422, ['ok' => false, 'error' => 'validation_failed', 'fields' => $errors]);
}

// ---- Connect DB ----
try {
    $pdo = dw_pdo($cfg);
} catch (\Throwable $e) {
    dw_json(503, ['ok' => false, 'error' => 'service_unavailable']);
}

$ipHash = dw_ip_hash((string) $cfg['ip_salt']);

// ---- Rate limit (per hashed IP) ----
if ($ipHash !== null) {
    try {
        $rl = $cfg['rate_limit'];
        $count = dw_rate_count($pdo, $ipHash, 'contact', (int) $rl['window_secs']);
        if ($count >= (int) $rl['max']) {
            dw_json(429, ['ok' => false, 'error' => 'rate_limited',
                'message' => 'Too many messages from your connection. Please try again later.']);
        }
    } catch (\Throwable $e) {
        // If the ledger check fails, don't hard-block a legitimate lead.
    }
}

// ---- Persist ----
try {
    $lead = [
        'name'       => $name,
        'email'      => $email,
        'company'    => $company,
        'message'    => $message,
        'source'     => 'website',
        'ip_hash'    => $ipHash,
        'user_agent' => mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255),
    ];
    $id = dw_insert_lead($pdo, $lead);
    if ($ipHash !== null) {
        try { dw_rate_hit($pdo, $ipHash, 'contact'); } catch (\Throwable $e) { /* non-fatal */ }
    }
} catch (\Throwable $e) {
    dw_json(500, ['ok' => false, 'error' => 'save_failed',
        'message' => 'Something went wrong on our end. Please email hello@devwrightlabs.in.']);
}

// ---- Best-effort notify (never blocks success) ----
dw_notify($cfg, $lead);

dw_json(201, ['ok' => true, 'id' => $id,
    'message' => 'Thanks — we\'ll be in touch within one business day.']);
