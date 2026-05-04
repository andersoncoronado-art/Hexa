import type { Role } from '../domain/role.entity'

export interface RoleRepository {
  findAll(): Promise<Role[]>
  findById(id: string): Promise<Role | null>
  findByName(name: string): Promise<Role | null>
  create(data: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<Role>
  update(id: string, data: Partial<Omit<Role, 'id' | 'createdAt'>>): Promise<Role | null>
  delete(id: string): Promise<boolean>
}
