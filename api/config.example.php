<?php
/**
 * DevWright Labs — configuration TEMPLATE (safe to commit).
 * Copy to api/config.php and fill in real values on the server.
 * api/config.php is gitignored and must never be committed.
 */
declare(strict_types=1);

return [
    'db' => [
        'host'    => 'localhost',
        'name'    => 'YOUR_DB_NAME',
        'user'    => 'YOUR_DB_USER',
        'pass'    => 'YOUR_DB_PASSWORD',
        'charset' => 'utf8mb4',
    ],
    'admin_token' => 'GENERATE_A_LONG_RANDOM_HEX_TOKEN',
    'ip_salt'     => 'GENERATE_A_RANDOM_HEX_SALT',
    'notify' => [
        'enabled' => true,
        'to'      => 'hello@devwrightlabs.in',
        'from'    => 'no-reply@devwrightlabs.in',
        'subject' => 'New lead — DevWright Labs',
    ],
    'rate_limit'    => ['max' => 5, 'window_secs' => 600],
    'allowed_hosts' => ['devwrightlabs.in', 'www.devwrightlabs.in'],
];
