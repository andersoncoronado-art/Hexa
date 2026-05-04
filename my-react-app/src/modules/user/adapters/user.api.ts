import { http } from '@/shared/utils/http'
import type { UserRepository, UserFilters } from '../ports/user.repository'
import type { User, PaginatedUsers } from '../domain/user.entity'
import type { CreateUserDto } from '../dtos/create-user.dto'
import type { UpdateUserDto } from '../dtos/update-user.dto'

export const userApi: UserRepository = {
  async getAll(filters?: UserFilters): Promise<PaginatedUsers> {
    return http.get('/users', { params: filters }).then((r) => r.data)
  },
  async getById(id: string): Promise<User> {
    return http.get(`/users/${id}`).then((r) => r.data)
  },
  async create(dto: CreateUserDto): Promise<User> {
    return http.post('/users', dto).then((r) => r.data)
  },
  async update(id: string, dto: UpdateUserDto): Promise<User> {
    return http.patch(`/users/${id}`, dto).then((r) => r.data)
  },
  async remove(id: string): Promise<void> {
    await http.delete(`/users/${id}`)
  },
}
