import { AppError } from '@/shared/errors/app.error'
import { verifyRefreshToken, generateTokens } from '../domain/session.value-objects'
import type { UserRepository } from '@/modules/user/ports/user.repository'
import type { TokenRepository } from '../ports/token.repository'
import type { Tokens } from '../domain/token.entity'

export async function refreshToken(
  userRepo: UserRepository,
  tokenRepo: TokenRepository,
  token: string
): Promise<Tokens> {
  const record = await tokenRepo.find(token)
  if (!record) throw new AppError('Refresh token inválido', 401)
  if (record.expiresAt < new Date()) {
    await tokenRepo.revoke(token)
    throw new AppError('Refresh token expirado', 401)
  }

  let payload: { sub: string }
  try {
    payload = verifyRefreshToken(token)
  } catch {
    throw new AppError('Refresh token inválido', 401)
  }

  const user = await userRepo.findById(Number(payload.sub))
  if (!user) throw new AppError('Usuario no encontrado', 404)

  await tokenRepo.revoke(token)
  const tokens = generateTokens(user)
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  await tokenRepo.save(user.id, tokens.refreshToken, expiresAt)
  return tokens
}
