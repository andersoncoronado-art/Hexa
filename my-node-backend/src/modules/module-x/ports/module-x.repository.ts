import type { ModuleX } from '../domain/module-x.entity'
import type { CreateModuleXDto } from '../dtos/create-module-x.dto'
import type { UpdateModuleXDto } from '../dtos/update-module-x.dto'

export interface ModuleXFilters {
  search?: string
  status?: string
  page?: number
  limit?: number
}

export interface PaginatedModuleX {
  data: ModuleX[]
  total: number
  page: number
  limit: number
}

export interface IModuleXRepository {
  findAll(filters: ModuleXFilters): Promise<PaginatedModuleX>
  findById(id: string): Promise<ModuleX | null>
  create(dto: CreateModuleXDto): Promise<ModuleX>
  update(id: string, dto: UpdateModuleXDto): Promise<ModuleX>
  delete(id: string): Promise<void>
}
