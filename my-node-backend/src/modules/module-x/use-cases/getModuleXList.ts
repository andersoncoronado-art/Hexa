import type { IModuleXRepository, ModuleXFilters } from '../ports/module-x.repository'

export async function getModuleXList(
  repo: IModuleXRepository,
  filters: ModuleXFilters = {},
) {
  return repo.findAll(filters)
}
