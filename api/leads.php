<?php
/**
 * DevWright Labs — admin leads endpoint (token-protected).
 * GET /api/leads.php?token=...&status=new&limit=50&offset=0
 * Returns JSON: { ok, total, limit, offset, items: [...] }
 */
declare(strict_types=1);

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/lib/util.php';
require __DIR__ . '/lib/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    header('Allow: GET');
    dw_json(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// ---- Auth (constant-time Bearer / ?token=) ----
dw_require_admin($cfg);

// ---- Query params (bounded) ----
$limit  = isset($_GET['limit'])  ? (int) $_GET['limit']  : 50;
$offset = isset($_GET['offset']) ? (int) $_GET['offset'] : 0;
$limit  = max(1, min($limit, 200));
$offset = max(0, $offset);

$status = null;
if (isset($_GET['status']) && is_string($_GET['status'])) {
    $s = trim($_GET['status']);
    $allowed = ['new', 'read', 'archived', 'spam'];
    if (in_array($s, $allowed, true)) {
        $status = $s;
    }
}

try {
    $pdo = dw_pdo($cfg);
    $res = dw_list_leads($pdo, $limit, $offset, $status);
} catch (\Throwable $e) {
    dw_json(503, ['ok' => false, 'error' => 'service_unavailable']);
}

dw_json(200, [
    'ok'     => true,
    'total'  => $res['total'],
    'limit'  => $limit,
    'offset' => $offset,
    'status' => $status,
    'items'  => $res['items'],
]);
