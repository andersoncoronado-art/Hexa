import jwt from 'jsonwebtoken'
import { env } from '@/config/env'
import type { User } from '@/modules/user/domain/user.entity'
import type { JwtPayload, Tokens } from './token.entity'

export function generateTokens(user: Pick<User, 'id' | 'email' | 'role'>): Tokens {
  const payload: JwtPayload = { sub: String(user.id), email: user.email, role: user.role }
  const accessToken  = jwt.sign(payload,            env.JWT_SECRET, { expiresIn: '15m' })
  const refreshToken = jwt.sign({ sub: String(user.id) }, env.JWT_SECRET, { expiresIn: '7d' })
  return { accessToken, refreshToken }
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload
}

export function verifyRefreshToken(token: string): { sub: string } {
  return jwt.verify(token, env.JWT_SECRET) as { sub: string }
}
