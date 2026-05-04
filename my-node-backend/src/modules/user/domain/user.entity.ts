export type UserRole = 'admin' | 'user'
export type UserStatus = 'active' | 'inactive' | 'suspended'

export interface User {
  id: number
  name: string
  email: string
  passwordHash: string | null   // null for Google-only accounts
  role: UserRole
  status: UserStatus
  googleId: string | null
  avatar: string | null
  createdAt: Date
  updatedAt: Date
}

export type PublicUser = Omit<User, 'passwordHash'>
