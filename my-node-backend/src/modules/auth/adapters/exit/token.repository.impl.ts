import { db } from '@/config/database'
import type { TokenRepository } from '../../ports/token.repository'

export class TokenRepositoryImpl implements TokenRepository {
  async save(userId: number, token: string, expiresAt: Date): Promise<void> {
    await db.query(
      `INSERT INTO refresh_tokens (user_id, token, expires_at)
       VALUES ($1, $2, $3) ON CONFLICT (token) DO NOTHING`,
      [userId, token, expiresAt]
    )
  }

  async find(token: string): Promise<{ userId: number; expiresAt: Date } | null> {
    const r = await db.query<{ user_id: number; expires_at: Date }>(
      'SELECT user_id, expires_at FROM refresh_tokens WHERE token = $1',
      [token]
    )
    if (!r.rows[0]) return null
    return { userId: r.rows[0].user_id, expiresAt: r.rows[0].expires_at }
  }

  async revoke(token: string): Promise<void> {
    await db.query('DELETE FROM refresh_tokens WHERE token = $1', [token])
  }

  async revokeAllForUser(userId: number): Promise<void> {
    await db.query('DELETE FROM refresh_tokens WHERE user_id = $1', [userId])
  }
}
