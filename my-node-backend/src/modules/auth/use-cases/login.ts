import bcrypt from 'bcryptjs'
import { AppError } from '@/shared/errors/app.error'
import { generateTokens } from '../domain/session.value-objects'
import type { UserRepository } from '@/modules/user/ports/user.repository'
import type { TokenRepository } from '../ports/token.repository'
import type { LoginDto } from '../dtos/login.dto'
import type { PublicUser } from '@/modules/user/domain/user.entity'
import type { Tokens } from '../domain/token.entity'

export async function login(
  userRepo: UserRepository,
  tokenRepo: TokenRepository,
  dto: LoginDto
): Promise<{ user: PublicUser; tokens: Tokens }> {
  const user = await userRepo.findByEmail(dto.email)
  if (!user) throw new AppError('Credenciales inválidas', 401)

  if (!user.passwordHash) throw new AppError('Esta cuenta usa Google Sign-In. Inicia con Google.', 401)
  const valid = await bcrypt.compare(dto.password, user.passwordHash)
  if (!valid) throw new AppError('Credenciales inválidas', 401)

  if (user.status !== 'active') throw new AppError('Cuenta desactivada', 403)

  const tokens = generateTokens(user)
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  await tokenRepo.save(user.id, tokens.refreshToken, expiresAt)

  const { passwordHash: _, ...pub } = user
  return { user: pub, tokens }
}
