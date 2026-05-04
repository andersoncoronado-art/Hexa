import { LayoutDashboard, UserCircle, Settings } from 'lucide-react'
import type { NavModule } from '@/app/navigation'

export const userNavigation: NavModule = {
  id: 'user',
  label: 'Panel de Usuario',
  icon: UserCircle,
  allowedRoles: ['admin', 'user'],
  submodules: [
    { id: 'user-dashboard', label: 'Dashboard', path: '/user', icon: LayoutDashboard },
    { id: 'user-profile', label: 'Mi Perfil', path: '/user/profile', icon: UserCircle },
    { id: 'user-settings', label: 'Configuración', path: '/user/settings', icon: Settings },
  ],
}
