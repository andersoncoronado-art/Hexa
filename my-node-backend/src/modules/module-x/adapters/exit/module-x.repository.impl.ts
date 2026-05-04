import { pool } from '@/config/database'
import type { IModuleXRepository, ModuleXFilters, PaginatedModuleX } from '../../ports/module-x.repository'
import type { CreateModuleXDto } from '../../dtos/create-module-x.dto'
import type { UpdateModuleXDto } from '../../dtos/update-module-x.dto'
import type { ModuleX } from '../../domain/module-x.entity'

function toEntity(row: Record<string, unknown>): ModuleX {
  return {
    id:          String(row['id']),
    title:       String(row['title']),
    description: String(row['description'] ?? ''),
    status:      row['status'] as 'active' | 'inactive',
    createdAt:   new Date(row['created_at'] as string),
    updatedAt:   new Date(row['updated_at'] as string),
  }
}

export class ModuleXRepositoryImpl implements IModuleXRepository {
  async findAll(filters: ModuleXFilters): Promise<PaginatedModuleX> {
    const page  = filters.page  ?? 1
    const limit = filters.limit ?? 20
    const offset = (page - 1) * limit

    const conditions: string[] = []
    const params: unknown[]    = []

    if (filters.search) {
      params.push(`%${filters.search}%`)
      conditions.push(`(title ILIKE $${params.length} OR description ILIKE $${params.length})`)
    }
    if (filters.status) {
      params.push(filters.status)
      conditions.push(`status = $${params.length}`)
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

    const [{ rows }, { rows: countRows }] = await Promise.all([
      pool.query<Record<string, unknown>>(
        `SELECT * FROM module_x ${where} ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, limit, offset],
      ),
      pool.query<{ count: string }>(
        `SELECT COUNT(*) as count FROM module_x ${where}`,
        params,
      ),
    ])

    return {
      data:  rows.map(toEntity),
      total: parseInt(countRows[0]?.count ?? '0', 10),
      page,
      limit,
    }
  }

  async findById(id: string): Promise<ModuleX | null> {
    const { rows } = await pool.query<Record<string, unknown>>(
      'SELECT * FROM module_x WHERE id = $1',
      [id],
    )
    return rows[0] ? toEntity(rows[0]) : null
  }

  async create(dto: CreateModuleXDto): Promise<ModuleX> {
    const { rows } = await pool.query<Record<string, unknown>>(
      `INSERT INTO module_x (title, description, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [dto.title, dto.description ?? '', dto.status ?? 'active'],
    )
    return toEntity(rows[0]!)
  }

  async update(id: string, dto: UpdateModuleXDto): Promise<ModuleX> {
    const sets: string[]    = []
    const params: unknown[] = []

    if (dto.title !== undefined)       { params.push(dto.title);       sets.push(`title = $${params.length}`) }
    if (dto.description !== undefined) { params.push(dto.description); sets.push(`description = $${params.length}`) }
    if (dto.status !== undefined)      { params.push(dto.status);      sets.push(`status = $${params.length}`) }

    params.push(id)
    sets.push(`updated_at = NOW()`)

    const { rows } = await pool.query<Record<string, unknown>>(
      `UPDATE module_x SET ${sets.join(', ')} WHERE id = $${params.length} RETURNING *`,
      params,
    )
    return toEntity(rows[0]!)
  }

  async delete(id: string): Promise<void> {
    await pool.query('DELETE FROM module_x WHERE id = $1', [id])
  }
}
