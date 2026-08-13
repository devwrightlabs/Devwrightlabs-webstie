-- ============================================================
-- DevWright Labs — 001_init
-- MySQL 8 / InnoDB / utf8mb4. Fully idempotent.
-- ============================================================

CREATE TABLE IF NOT EXISTS leads (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name          VARCHAR(120)    NOT NULL,
  email         VARCHAR(190)    NOT NULL,
  company       VARCHAR(160)    NULL,
  message       TEXT            NOT NULL,
  source        VARCHAR(40)     NOT NULL DEFAULT 'website',
  status        ENUM('new','read','archived','spam') NOT NULL DEFAULT 'new',
  ip_hash       CHAR(64)        NULL,
  user_agent    VARCHAR(255)    NULL,
  created_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at    TIMESTAMP       NULL DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_leads_created_at (created_at),
  KEY idx_leads_status     (status),
  KEY idx_leads_email      (email),
  KEY idx_leads_deleted_at (deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rate-limiting ledger: one row per submission attempt, keyed by hashed IP.
CREATE TABLE IF NOT EXISTS rate_hits (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  ip_hash     CHAR(64)        NOT NULL,
  endpoint    VARCHAR(40)     NOT NULL DEFAULT 'contact',
  created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_rate_lookup (ip_hash, endpoint, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Lightweight schema-version registry so migrations stay idempotent & tracked.
CREATE TABLE IF NOT EXISTS schema_migrations (
  version     VARCHAR(64)  NOT NULL,
  applied_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (version)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migrations (version) VALUES ('001_init');
