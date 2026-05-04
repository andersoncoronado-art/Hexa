import type { UserRole } from '@/modules/user/domain/user.entity'

export interface JwtPayload {
  sub: string
  email: string
  role: UserRole
  iat?: number
  exp?: number
}

export interface Tokens {
  accessToken: string
  refreshToken: string
}
