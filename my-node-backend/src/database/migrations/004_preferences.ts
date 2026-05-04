import { db } from '@/config/database'

export async function up(): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS user_preferences (
      user_id     BIGINT      PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      theme_color VARCHAR(7)  NOT NULL DEFAULT '#006941',
      dark_mode   BOOLEAN     NOT NULL DEFAULT FALSE,
      font_size   VARCHAR(5)  NOT NULL DEFAULT 'md',
      nav_config  JSONB       NOT NULL DEFAULT '[]',
      updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `)
}

export async function down(): Promise<void> {
  await db.query('DROP TABLE IF EXISTS user_preferences CASCADE;')
}
