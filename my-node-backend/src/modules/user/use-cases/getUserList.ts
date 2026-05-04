import type { UserRepository, PaginatedUsers, UserFilters } from '../ports/user.repository'

export async function getUserList(
  repo: UserRepository,
  page = 1,
  limit = 20,
  filters?: UserFilters
): Promise<PaginatedUsers> {
  return repo.findAll(page, limit, filters)
}
