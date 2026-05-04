import { http } from '@/shared/utils/http'
import type { ModuleX, PaginatedModuleX } from '../domain/module-x.entity'

export interface ModuleXFilters {
  search?: string
  status?: string
  page?: number
  limit?: number
}

export interface CreateModuleXDto {
  title: string
  description: string
  status?: 'active' | 'inactive'
}

export type UpdateModuleXDto = Partial<CreateModuleXDto>

export const moduleXApi = {
  getAll: (filters?: ModuleXFilters) =>
    http.get<PaginatedModuleX>('/module-x', { params: filters }).then(r => r.data),

  getById: (id: string) =>
    http.get<ModuleX>(`/module-x/${id}`).then(r => r.data),

  create: (dto: CreateModuleXDto) =>
    http.post<ModuleX>('/module-x', dto).then(r => r.data),

  update: (id: string, dto: UpdateModuleXDto) =>
    http.put<ModuleX>(`/module-x/${id}`, dto).then(r => r.data),

  remove: (id: string) =>
    http.delete(`/module-x/${id}`).then(r => r.data),
}
