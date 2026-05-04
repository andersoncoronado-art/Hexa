import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { moduleXApi, type ModuleXFilters, type CreateModuleXDto, type UpdateModuleXDto } from '../adapters/module-x.api'

const KEY = 'module-x'

export function useModuleXList(filters?: ModuleXFilters) {
  return useQuery({
    queryKey: [KEY, filters],
    queryFn: () => moduleXApi.getAll(filters),
  })
}

export function useModuleX(id: string) {
  return useQuery({
    queryKey: [KEY, id],
    queryFn: () => moduleXApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateModuleX() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateModuleXDto) => moduleXApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export function useUpdateModuleX() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateModuleXDto }) =>
      moduleXApi.update(id, dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export function useDeleteModuleX() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => moduleXApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}
