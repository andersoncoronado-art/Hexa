import type { UserRepository } from '../ports/user.repository'

export async function deleteUser(repo: UserRepository, id: number): Promise<void> {
  const deleted = await repo.delete(id)
  if (!deleted) throw new Error(`Usuario no encontrado: ${id}`)
}
