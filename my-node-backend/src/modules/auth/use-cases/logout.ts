import type { TokenRepository } from '../ports/token.repository'

export async function logout(tokenRepo: TokenRepository, refreshToken: string): Promise<void> {
  await tokenRepo.revoke(refreshToken)
}
