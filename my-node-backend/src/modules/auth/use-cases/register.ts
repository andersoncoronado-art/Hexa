import bcrypt from 'bcryptjs'
import { AppError } from '@/shared/errors/app.error'
import { generateTokens } from '../domain/session.value-objects'
import type { UserRepository } from '@/modules/user/ports/user.repository'
import type { TokenRepository } from '../ports/token.repository'
import type { RegisterDto } from '../dtos/login.dto'
import type { PublicUser } from '@/modules/user/domain/user.entity'
import type { Tokens } from '../domain/token.entity'

export async function register(
  userRepo: UserRepository,
  tokenRepo: TokenRepository,
  dto: RegisterDto
): Promise<{ user: PublicUser; tokens: Tokens }> {
  const existing = await userRepo.findByEmail(dto.email)
  if (existing) throw new AppError('El email ya está registrado', 409)

  const passwordHash = await bcrypt.hash(dto.password, 12)
  const user = await userRepo.create({
    name: dto.name,
    email: dto.email.toLowerCase().trim(),
    passwordHash,
    role: 'user',
    status: 'active',
    googleId: null,
    avatar: null,
  })

  const tokens = generateTokens(user)
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  await tokenRepo.save(user.id, tokens.refreshToken, expiresAt)

  const { passwordHash: _, ...pub } = user
  return { user: pub, tokens }
}
