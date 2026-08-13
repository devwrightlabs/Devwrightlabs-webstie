<?php
/**
 * DevWright Labs — one-shot migration runner (token-protected).
 * GET /api/migrate.php?token=ADMIN_TOKEN
 * Applies every api/migrations/*.sql in filename order, idempotently.
 * Safe to run repeatedly. DELETE this file after setup if you prefer.
 */
declare(strict_types=1);

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/lib/util.php';
require __DIR__ . '/lib/db.php';

dw_require_admin($cfg);

try {
    $pdo = dw_pdo($cfg);
} catch (\Throwable $e) {
    dw_json(503, ['ok' => false, 'error' => 'db_unavailable']);
}

$dir = __DIR__ . '/migrations';
$files = glob($dir . '/*.sql') ?: [];
sort($files, SORT_STRING);

$applied = [];
$errors = [];
foreach ($files as $file) {
    $sql = file_get_contents($file);
    if ($sql === false || trim($sql) === '') {
        continue;
    }
    try {
        // PDO can execute multiple statements in one exec() on MySQL.
        $pdo->exec($sql);
        $applied[] = basename($file);
    } catch (\Throwable $e) {
        $errors[basename($file)] = $e->getMessage();
    }
}

// Verify the expected tables now exist.
$tables = [];
try {
    $stmt = $pdo->query("SHOW TABLES");
    foreach ($stmt->fetchAll(PDO::FETCH_NUM) as $row) {
        $tables[] = $row[0];
    }
} catch (\Throwable $e) {
    // ignore
}

dw_json($errors ? 500 : 200, [
    'ok'      => empty($errors),
    'applied' => $applied,
    'errors'  => $errors,
    'tables'  => $tables,
]);
