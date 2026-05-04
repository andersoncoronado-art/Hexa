export interface TokenRepository {
  save(userId: number, token: string, expiresAt: Date): Promise<void>
  find(token: string): Promise<{ userId: number; expiresAt: Date } | null>
  revoke(token: string): Promise<void>
  revokeAllForUser(userId: number): Promise<void>
}
