import { db } from '@/config/database'
import type { User, PublicUser } from '../../domain/user.entity'
import type { UserRepository, PaginatedUsers, UserFilters } from '../../ports/user.repository'

// All columns mapped from snake_case to camelCase
const SELECT = `
  id,
  name,
  email,
  password_hash  AS "passwordHash",
  role,
  status,
  google_id      AS "googleId",
  avatar,
  created_at     AS "createdAt",
  updated_at     AS "updatedAt"
`

const toPublic = (row: User): PublicUser => {
  const { passwordHash: _, ...pub } = row
  return pub
}

export class UserRepositoryImpl implements UserRepository {
  async findAll(page: number, limit: number, filters?: UserFilters): Promise<PaginatedUsers> {
    const offset = (page - 1) * limit
    const conditions: string[] = []
    const values: unknown[] = []
    let idx = 1

    if (filters?.role)   { conditions.push(`role = $${idx++}`);   values.push(filters.role) }
    if (filters?.status) { conditions.push(`status = $${idx++}`); values.push(filters.status) }
    if (filters?.search) {
      conditions.push(`(name ILIKE $${idx} OR email ILIKE $${idx})`)
      values.push(`%${filters.search}%`)
      idx++
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const [rows, count] = await Promise.all([
      db.query<User>(`SELECT ${SELECT} FROM users ${where} ORDER BY id DESC LIMIT $${idx} OFFSET $${idx + 1}`, [...values, limit, offset]),
      db.query<{ count: string }>(`SELECT COUNT(*) FROM users ${where}`, values),
    ])

    return { data: rows.rows.map(toPublic), total: parseInt(count.rows[0].count), page, limit }
  }

  async findById(id: number): Promise<User | null> {
    const r = await db.query<User>(`SELECT ${SELECT} FROM users WHERE id = $1`, [id])
    return r.rows[0] ?? null
  }

  async findByEmail(email: string): Promise<User | null> {
    const r = await db.query<User>(`SELECT ${SELECT} FROM users WHERE email = $1`, [email])
    return r.rows[0] ?? null
  }

  async findByGoogleId(googleId: string): Promise<User | null> {
    const r = await db.query<User>(`SELECT ${SELECT} FROM users WHERE google_id = $1`, [googleId])
    return r.rows[0] ?? null
  }

  async create(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const r = await db.query<User>(
      `INSERT INTO users (name, email, password_hash, role, status, google_id, avatar)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING ${SELECT}`,
      [data.name, data.email, data.passwordHash, data.role, data.status, data.googleId, data.avatar]
    )
    return r.rows[0]
  }

  async update(id: number, data: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<User | null> {
    const colMap: Record<string, string> = {
      name: 'name', email: 'email', passwordHash: 'password_hash',
      role: 'role', status: 'status', googleId: 'google_id', avatar: 'avatar',
    }
    const entries = Object.entries(data).filter(([, v]) => v !== undefined)
    if (!entries.length) return this.findById(id)

    const fields = entries.map(([k], i) => `${colMap[k] ?? k} = $${i + 2}`)
    const values = entries.map(([, v]) => v)

    const r = await db.query<User>(
      `UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $1 RETURNING ${SELECT}`,
      [id, ...values]
    )
    return r.rows[0] ?? null
  }

  async delete(id: number): Promise<boolean> {
    const r = await db.query('DELETE FROM users WHERE id = $1', [id])
    return (r.rowCount ?? 0) > 0
  }
}
