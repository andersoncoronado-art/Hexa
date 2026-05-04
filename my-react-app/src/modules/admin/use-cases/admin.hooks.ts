import { useQuery } from '@tanstack/react-query'
import { adminApi } from '../adapters/admin.api'

export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: adminApi.getStats,
  })
}
