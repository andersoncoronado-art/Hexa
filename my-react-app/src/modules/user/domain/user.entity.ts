export type UserRole = 'admin' | 'user'
export type UserStatus = 'active' | 'inactive' | 'suspended'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
  updatedAt: string
}

export interface PaginatedUsers {
  data: User[]
  total: number
  page: number
  limit: number
}
