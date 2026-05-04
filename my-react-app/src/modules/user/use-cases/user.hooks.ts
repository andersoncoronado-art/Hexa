import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userApi } from '../adapters/user.api'
import type { UserFilters } from '../ports/user.repository'
import type { CreateUserDto } from '../dtos/create-user.dto'
import type { UpdateUserDto } from '../dtos/update-user.dto'

const KEYS = {
  all: ['users'] as const,
  list: (f?: UserFilters) => ['users', 'list', f] as const,
  detail: (id: string) => ['users', 'detail', id] as const,
}

export function useUsers(filters?: UserFilters) {
  return useQuery({
    queryKey: KEYS.list(filters),
    queryFn: () => userApi.getAll(filters),
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: KEYS.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateUserDto) => userApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
  })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateUserDto }) => userApi.update(id, dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => userApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
  })
}
