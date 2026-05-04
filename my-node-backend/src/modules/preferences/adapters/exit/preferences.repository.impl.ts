import { db } from '@/config/database'
import type { UserPreferences, UpdatePreferencesDto } from '../../domain/preferences.entity'

// Simple format: {id, label, items: [{id, path}]}
// Icons and labels per item are resolved client-side from the pages registry.
const DEFAULT_NAV: string = JSON.stringify([
  {
    id: 'admin', label: 'Administración',
    items: [
      { id: 'admin-dash',     path: '/admin' },
      { id: 'admin-users',    path: '/admin/users' },
      { id: 'admin-roles',    path: '/admin/roles' },
      { id: 'admin-settings', path: '/admin/settings' },
    ],
  },
  {
    id: 'user', label: 'Mi Panel',
    items: [
      { id: 'user-dash',     path: '/user' },
      { id: 'user-profile',  path: '/user/profile' },
      { id: 'user-settings', path: '/user/settings' },
    ],
  },
  {
    id: 'dev', label: 'Herramientas',
    items: [
      { id: 'ui-library', path: '/ui-library' },
      { id: 'nav-config', path: '/nav-config' },
    ],
  },
])

function mapRow(row: {
  user_id: number; theme_color: string; dark_mode: boolean
  font_size: string; nav_config: unknown; updated_at: Date
}): UserPreferences {
  return {
    userId: row.user_id,
    themeColor: row.theme_color,
    darkMode: row.dark_mode,
    fontSize: row.font_size as UserPreferences['fontSize'],
    navConfig: row.nav_config as UserPreferences['navConfig'],
    updatedAt: row.updated_at,
  }
}

export class PreferencesRepositoryImpl {
  async get(userId: number): Promise<UserPreferences> {
    const r = await db.query<{
      user_id: number; theme_color: string; dark_mode: boolean
      font_size: string; nav_config: unknown; updated_at: Date
    }>(
      'SELECT * FROM user_preferences WHERE user_id = $1',
      [userId]
    )

    if (r.rows[0]) return mapRow(r.rows[0])

    // Auto-create defaults on first access
    const created = await db.query<{
      user_id: number; theme_color: string; dark_mode: boolean
      font_size: string; nav_config: unknown; updated_at: Date
    }>(
      `INSERT INTO user_preferences (user_id, nav_config)
       VALUES ($1, $2::jsonb)
       RETURNING *`,
      [userId, DEFAULT_NAV]
    )
    return mapRow(created.rows[0])
  }

  async update(userId: number, dto: UpdatePreferencesDto): Promise<UserPreferences> {
    const sets: string[] = []
    const vals: unknown[] = [userId]
    let i = 2

    if (dto.themeColor !== undefined) { sets.push(`theme_color = $${i++}`); vals.push(dto.themeColor) }
    if (dto.darkMode   !== undefined) { sets.push(`dark_mode = $${i++}`);   vals.push(dto.darkMode) }
    if (dto.fontSize   !== undefined) { sets.push(`font_size = $${i++}`);   vals.push(dto.fontSize) }
    if (dto.navConfig  !== undefined) { sets.push(`nav_config = $${i++}::jsonb`); vals.push(JSON.stringify(dto.navConfig)) }

    if (!sets.length) return this.get(userId)

    sets.push(`updated_at = NOW()`)
    const r = await db.query<{
      user_id: number; theme_color: string; dark_mode: boolean
      font_size: string; nav_config: unknown; updated_at: Date
    }>(
      `INSERT INTO user_preferences (user_id, theme_color, dark_mode, font_size, nav_config)
       VALUES ($1, '#006941', false, 'md', '[]'::jsonb)
       ON CONFLICT (user_id) DO UPDATE SET ${sets.join(', ')}
       RETURNING *`,
      vals
    )
    return mapRow(r.rows[0])
  }
}
