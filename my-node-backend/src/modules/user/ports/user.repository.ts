import type { User, PublicUser } from '../domain/user.entity'

export interface PaginatedUsers {
  data: PublicUser[]
  total: number
  page: number
  limit: number
}

export interface UserFilters {
  role?: string
  status?: string
  search?: string
}

export interface UserRepository {
  findAll(page: number, limit: number, filters?: UserFilters): Promise<PaginatedUsers>
  findById(id: number): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  findByGoogleId(googleId: string): Promise<User | null>
  create(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User>
  update(id: number, data: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<User | null>
  delete(id: number): Promise<boolean>
}
