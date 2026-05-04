import bcrypt from 'bcryptjs'
import type { UserRepository } from '../ports/user.repository'
import type { CreateUserDto } from '../dtos/create-user.dto'
import type { PublicUser } from '../domain/user.entity'
import { Email, UserName } from '../domain/user.value-objects'

export async function createUser(repo: UserRepository, dto: CreateUserDto): Promise<PublicUser> {
  const email = new Email(dto.email)
  const name = new UserName(dto.name)

  const existing = await repo.findByEmail(email.value)
  if (existing) throw new Error('Ya existe un usuario con ese email')

  const passwordHash = await bcrypt.hash(dto.password, 12)

  const user = await repo.create({
    name: name.value,
    email: email.value,
    passwordHash,
    role: dto.role ?? 'user',
    status: 'active',
    googleId: null,
    avatar: null,
  })

  const { passwordHash: _, ...pub } = user
  return pub
}
