import { db } from '@/config/database'

// Drops all tables and recreates them with BIGSERIAL (numeric auto-increment)
// Also adds google_id and avatar to users for Google OAuth
export async function up(): Promise<void> {
  await db.query(`
    DROP TABLE IF EXISTS role_permissions CASCADE;
    DROP TABLE IF EXISTS refresh_tokens    CASCADE;
    DROP TABLE IF EXISTS permissions       CASCADE;
    DROP TABLE IF EXISTS roles             CASCADE;
    DROP TABLE IF EXISTS users             CASCADE;

    CREATE TABLE users (
      id            BIGSERIAL PRIMARY KEY,
      name          VARCHAR(100)  NOT NULL,
      email         VARCHAR(255)  NOT NULL UNIQUE,
      password_hash TEXT,
      role          VARCHAR(20)   NOT NULL DEFAULT 'user' CHECK (role IN ('admin','user')),
      status        VARCHAR(20)   NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','suspended')),
      google_id     VARCHAR(255)  UNIQUE,
      avatar        VARCHAR(500),
      created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
      updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    );
    CREATE INDEX idx_users_email     ON users(email);
    CREATE INDEX idx_users_role      ON users(role);
    CREATE INDEX idx_users_google_id ON users(google_id);

    CREATE TABLE roles (
      id          BIGSERIAL    PRIMARY KEY,
      name        VARCHAR(50)  NOT NULL UNIQUE,
      label       VARCHAR(100) NOT NULL,
      description TEXT         NOT NULL DEFAULT '',
      is_system   BOOLEAN      NOT NULL DEFAULT FALSE,
      created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
      updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    );

    CREATE TABLE permissions (
      id          BIGSERIAL   PRIMARY KEY,
      module      VARCHAR(50) NOT NULL,
      action      VARCHAR(20) NOT NULL CHECK (action IN ('read','create','update','delete')),
      description TEXT        NOT NULL DEFAULT '',
      UNIQUE(module, action)
    );

    CREATE TABLE role_permissions (
      role_id       BIGINT NOT NULL REFERENCES roles(id)       ON DELETE CASCADE,
      permission_id BIGINT NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
      PRIMARY KEY (role_id, permission_id)
    );

    CREATE TABLE refresh_tokens (
      id          BIGSERIAL   PRIMARY KEY,
      user_id     BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token       TEXT        NOT NULL UNIQUE,
      expires_at  TIMESTAMPTZ NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);

    INSERT INTO roles (name, label, description, is_system) VALUES
      ('admin', 'Administrador', 'Acceso completo al sistema', TRUE),
      ('user',  'Usuario',       'Acceso al panel de usuario', TRUE)
    ON CONFLICT (name) DO NOTHING;
  `)
}

export async function down(): Promise<void> {
  await db.query(`
    DROP TABLE IF EXISTS role_permissions CASCADE;
    DROP TABLE IF EXISTS refresh_tokens   CASCADE;
    DROP TABLE IF EXISTS permissions      CASCADE;
    DROP TABLE IF EXISTS roles            CASCADE;
    DROP TABLE IF EXISTS users            CASCADE;
  `)
}
