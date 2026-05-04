import { OAuth2Client } from 'google-auth-library'
import { AppError } from '@/shared/errors/app.error'
import { generateTokens } from '../domain/session.value-objects'
import { env } from '@/config/env'
import type { UserRepository } from '@/modules/user/ports/user.repository'
import type { TokenRepository } from '../ports/token.repository'
import type { PublicUser } from '@/modules/user/domain/user.entity'
import type { Tokens } from '../domain/token.entity'

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID)

export async function googleAuth(
  userRepo: UserRepository,
  tokenRepo: TokenRepository,
  credential: string
): Promise<{ user: PublicUser; tokens: Tokens }> {
  if (!env.GOOGLE_CLIENT_ID) throw new AppError('Google OAuth no configurado. Agrega GOOGLE_CLIENT_ID al .env', 501)

  const ticket = await client.verifyIdToken({ idToken: credential, audience: env.GOOGLE_CLIENT_ID })
  const payload = ticket.getPayload()
  if (!payload?.email) throw new AppError('Token de Google inválido', 401)

  // 1. Try by google_id first (returning users)
  let user = payload.sub ? await userRepo.findByGoogleId(payload.sub) : null

  // 2. Try by email (user may have registered with password before)
  if (!user) user = await userRepo.findByEmail(payload.email)

  // 3. Create new account
  if (!user) {
    user = await userRepo.create({
      name: payload.name ?? payload.email.split('@')[0],
      email: payload.email,
      passwordHash: null,          // Google users have no password
      role: 'user',
      status: 'active',
      googleId: payload.sub ?? null,
      avatar: payload.picture ?? null,
    })
  } else if (!user.googleId && payload.sub) {
    // Link google_id if signing in with Google for the first time on an email account
    user = (await userRepo.update(user.id, { googleId: payload.sub, avatar: user.avatar ?? payload.picture ?? null })) ?? user
  }

  if (user.status !== 'active') throw new AppError('Cuenta desactivada', 403)

  const tokens = generateTokens(user)
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  await tokenRepo.save(user.id, tokens.refreshToken, expiresAt)

  const { passwordHash: _, ...pub } = user
  return { user: pub, tokens }
}
