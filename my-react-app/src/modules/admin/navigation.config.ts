import { LayoutDashboard, Users, ShieldCheck, Settings } from 'lucide-react'
import type { NavModule } from '@/app/navigation'

export const adminNavigation: NavModule = {
  id: 'admin',
  label: 'Administración',
  icon: ShieldCheck,
  allowedRoles: ['admin'],
  submodules: [
    { id: 'admin-dashboard', label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { id: 'admin-users', label: 'Usuarios', path: '/admin/users', icon: Users },
    { id: 'admin-roles', label: 'Roles y Permisos', path: '/admin/roles', icon: ShieldCheck },
    { id: 'admin-settings', label: 'Configuración', path: '/admin/settings', icon: Settings },
  ],
}
