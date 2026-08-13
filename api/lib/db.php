<?php
/**
 * DevWright Labs — PDO bootstrap + typed lead access layer.
 * No SELECT *, prepared statements only, explicit column contracts.
 */
declare(strict_types=1);

/** Build a strict PDO connection from config. Throws on failure. */
function dw_pdo(array $cfg): PDO
{
    $db = $cfg['db'];
    $dsn = sprintf('mysql:host=%s;dbname=%s;charset=%s', $db['host'], $db['name'], $db['charset']);
    $pdo = new PDO($dsn, $db['user'], $db['pass'], [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
    return $pdo;
}

/**
 * Insert a lead. $data keys: name, email, company, message, source, ip_hash, user_agent.
 * Returns the new lead id.
 */
function dw_insert_lead(PDO $pdo, array $data): int
{
    $sql = 'INSERT INTO leads (name, email, company, message, source, ip_hash, user_agent)
            VALUES (:name, :email, :company, :message, :source, :ip_hash, :user_agent)';
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name'       => $data['name'],
        ':email'      => $data['email'],
        ':company'    => $data['company'] !== '' ? $data['company'] : null,
        ':message'    => $data['message'],
        ':source'     => $data['source'] ?? 'website',
        ':ip_hash'    => $data['ip_hash'] ?? null,
        ':user_agent' => $data['user_agent'] ?? null,
    ]);
    return (int) $pdo->lastInsertId();
}

/** Count submissions from an ip_hash within the trailing window (seconds). */
function dw_rate_count(PDO $pdo, string $ipHash, string $endpoint, int $windowSecs): int
{
    // MySQL native prepared statements (ATTR_EMULATE_PREPARES=false) do NOT allow a
    // bound placeholder as the operand of INTERVAL — it throws. $windowSecs is a
    // strictly-typed int (re-clamped below), so inlining it is injection-safe, and
    // NOW() keeps timezone alignment with the TIMESTAMP `created_at` column.
    $windowSecs = max(1, (int) $windowSecs);
    $sql = "SELECT COUNT(*) AS c FROM rate_hits
            WHERE ip_hash = :h AND endpoint = :e
              AND created_at >= (NOW() - INTERVAL {$windowSecs} SECOND)";
    $stmt = $pdo->prepare($sql);
    $stmt->bindValue(':h', $ipHash, PDO::PARAM_STR);
    $stmt->bindValue(':e', $endpoint, PDO::PARAM_STR);
    $stmt->execute();
    $row = $stmt->fetch();
    return (int) ($row['c'] ?? 0);
}

/** Record a rate-limit hit. */
function dw_rate_hit(PDO $pdo, string $ipHash, string $endpoint): void
{
    $stmt = $pdo->prepare('INSERT INTO rate_hits (ip_hash, endpoint) VALUES (:h, :e)');
    $stmt->execute([':h' => $ipHash, ':e' => $endpoint]);
}

/**
 * List leads for the admin endpoint. Explicit columns, bounded, filterable by status.
 * Returns ['items' => array, 'total' => int].
 */
function dw_list_leads(PDO $pdo, int $limit, int $offset, ?string $status): array
{
    $where = 'deleted_at IS NULL';
    $params = [];
    if ($status !== null && $status !== '') {
        $where .= ' AND status = :status';
        $params[':status'] = $status;
    }

    $countStmt = $pdo->prepare("SELECT COUNT(*) AS c FROM leads WHERE $where");
    $countStmt->execute($params);
    $total = (int) ($countStmt->fetch()['c'] ?? 0);

    $sql = "SELECT id, name, email, company, message, source, status, created_at, updated_at
            FROM leads WHERE $where
            ORDER BY created_at DESC
            LIMIT :limit OFFSET :offset";
    $stmt = $pdo->prepare($sql);
    foreach ($params as $k => $v) {
        $stmt->bindValue($k, $v, PDO::PARAM_STR);
    }
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();

    return ['items' => $stmt->fetchAll(), 'total' => $total];
}
