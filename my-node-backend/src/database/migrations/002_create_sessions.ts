import { db } from '@/config/database'

export async function up(): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS roles (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name        VARCHAR(50) NOT NULL UNIQUE,
      label       VARCHAR(100) NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      is_system   BOOLEAN NOT NULL DEFAULT FALSE,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS permissions (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      module      VARCHAR(50) NOT NULL,
      action      VARCHAR(20) NOT NULL CHECK (action IN ('read','create','update','delete')),
      description TEXT NOT NULL DEFAULT '',
      UNIQUE(module, action)
    );

    CREATE TABLE IF NOT EXISTS role_permissions (
      role_id       UUID REFERENCES roles(id) ON DELETE CASCADE,
      permission_id UUID REFERENCES permissions(id) ON DELETE CASCADE,
      PRIMARY KEY (role_id, permission_id)
    );

    CREATE TABLE IF NOT EXISTS refresh_tokens (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id     UUID REFERENCES users(id) ON DELETE CASCADE,
      token       TEXT NOT NULL UNIQUE,
      expires_at  TIMESTAMPTZ NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON refresh_tokens(user_id);

    INSERT INTO roles (name, label, description, is_system) VALUES
      ('admin', 'Administrador', 'Acceso completo al sistema', TRUE),
      ('user',  'Usuario',       'Acceso al panel de usuario', TRUE)
    ON CONFLICT (name) DO NOTHING;
  `)
}

export async function down(): Promise<void> {
  await db.query(`
    DROP TABLE IF EXISTS role_permissions;
    DROP TABLE IF EXISTS permissions;
    DROP TABLE IF EXISTS refresh_tokens;
    DROP TABLE IF EXISTS roles;
  `)
}
