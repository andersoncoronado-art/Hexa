import type { Role } from '@/shared/store/auth.store'
import { adminNavigation } from '@/modules/admin/navigation.config'
import { userNavigation } from '@/modules/user/navigation.config'

export interface Submodule {
  id: string
  label: string
  path: string
  icon: React.ElementType
}

export interface NavModule {
  id: string
  label: string
  icon: React.ElementType
  allowedRoles: Role[]
  submodules: Submodule[]
}

export const navigation: NavModule[] = [adminNavigation, userNavigation]
