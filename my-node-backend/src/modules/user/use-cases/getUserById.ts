import type { UserRepository } from '../ports/user.repository'
import type { PublicUser } from '../domain/user.entity'

export async function getUserById(repo: UserRepository, id: number): Promise<PublicUser> {
  const user = await repo.findById(id)
  if (!user) throw new Error(`Usuario no encontrado: ${id}`)
  const { passwordHash: _, ...pub } = user
  return pub
}
