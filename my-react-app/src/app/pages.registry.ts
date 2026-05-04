import type { LucideIcon } from 'lucide-react'
import { BookOpen, Zap, Layers } from 'lucide-react'

export interface PageMeta {
  path: string
  label: string
  icon: LucideIcon
  description?: string
  group?: string
}

/**
 * PAGES_REGISTRY — fuente de verdad para la navegación.
 * Agrega aquí cada nueva página que quieras que aparezca en el sidebar.
 */
export const PAGES_REGISTRY: PageMeta[] = [
  {
    path: '/example',
    label: 'Módulo Ejemplo',
    icon: BookOpen,
    description: 'CRUD de ejemplo siguiendo la arquitectura del proyecto',
    group: 'Módulos',
  },
  {
    path: '/realtime',
    label: 'Tiempo Real',
    icon: Zap,
    description: 'Demo de WebSocket / SSE con datos en vivo',
    group: 'Módulos',
  },
]

export function getPageMeta(path: string): PageMeta {
  const segment = '/' + path.split('/').filter(Boolean).slice(0, 1).join('/')
  return (
    PAGES_REGISTRY.find(p => p.path === path || p.path === segment) ?? {
      path,
      label: path.split('/').filter(Boolean).pop() ?? path,
      icon: Layers,
    }
  )
}
