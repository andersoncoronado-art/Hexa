import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userApi } from './user.api'
import type { UserFilters } from '../ports/user.repository'
import type { CreateUserDto } from '../dtos/create-user.dto'
import type { UpdateUserDto } from '../dtos/update-user.dto'

const USERS_KEY = 'users'

export function useUsers(filters?: UserFilters) {
  return useQuery({
    queryKey: [USERS_KEY, filters],
    queryFn: () => userApi.getAll(filters),
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: [USERS_KEY, id],
    queryFn: () => userApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateUserDto) => userApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateUserDto }) => userApi.update(id, dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => userApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}
