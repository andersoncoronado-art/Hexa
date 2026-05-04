// ─── ModuleX Entity ───────────────────────────────────────────��────────────────
// Rename "ModuleX" and its fields to match your real domain object.

export interface ModuleX {
  id: string
  title: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface PaginatedModuleX {
  data: ModuleX[]
  total: number
  page: number
  limit: number
}
