import type { UserRepository } from '../ports/user.repository'
import type { UpdateUserDto } from '../dtos/update-user.dto'
import type { PublicUser } from '../domain/user.entity'

export async function updateUser(
  repo: UserRepository,
  id: number,
  dto: UpdateUserDto
): Promise<PublicUser> {
  const user = await repo.update(id, dto)
  if (!user) throw new Error(`Usuario no encontrado: ${id}`)
  const { passwordHash: _, ...pub } = user
  return pub
}
