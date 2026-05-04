export interface Permission {
  id: string
  module: string
  action: 'read' | 'create' | 'update' | 'delete'
  description: string
}

export interface Role {
  id: string
  name: string
  label: string
  description: string
  permissions: Permission[]
  isSystem: boolean
  createdAt: Date
  updatedAt: Date
}
