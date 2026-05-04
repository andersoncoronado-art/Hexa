import type { User, PaginatedUsers } from '../domain/user.entity'
import type { CreateUserDto } from '../dtos/create-user.dto'
import type { UpdateUserDto } from '../dtos/update-user.dto'

export interface UserFilters {
  role?: string
  status?: string
  search?: string
  page?: number
  limit?: number
}

export interface UserRepository {
  getAll(filters?: UserFilters): Promise<PaginatedUsers>
  getById(id: string): Promise<User>
  create(dto: CreateUserDto): Promise<User>
  update(id: string, dto: UpdateUserDto): Promise<User>
  remove(id: string): Promise<void>
}
