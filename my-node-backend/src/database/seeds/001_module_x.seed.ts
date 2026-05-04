import bcrypt from 'bcryptjs'
import { db } from '@/config/database'

export async function seed(): Promise<void> {
  // Usuarios iniciales
  const adminHash = await bcrypt.hash('Admin1234!', 12)
  const userHash = await bcrypt.hash('User1234!', 12)

  await db.query(`
    INSERT INTO users (name, email, password_hash, role, status) VALUES
      ('Administrador', 'admin@myapp.com', $1, 'admin', 'active'),
      ('Usuario Demo',  'user@myapp.com',  $2, 'user',  'active')
    ON CONFLICT (email) DO NOTHING
  `, [adminHash, userHash])

  // Permisos por módulo
  const permissions = [
    ['users',  'read',   'Ver usuarios'],
    ['users',  'create', 'Crear usuarios'],
    ['users',  'update', 'Editar usuarios'],
    ['users',  'delete', 'Eliminar usuarios'],
    ['roles',  'read',   'Ver roles'],
    ['roles',  'create', 'Crear roles'],
    ['roles',  'update', 'Editar roles'],
    ['roles',  'delete', 'Eliminar roles'],
    ['admin',  'read',   'Ver panel admin'],
    ['profile','read',   'Ver perfil'],
    ['profile','update', 'Editar perfil'],
  ]

  for (const [module, action, description] of permissions) {
    await db.query(
      `INSERT INTO permissions (module, action, description)
       VALUES ($1, $2, $3) ON CONFLICT (module, action) DO NOTHING`,
      [module, action, description]
    )
  }

  // Asignar todos los permisos al rol admin
  await db.query(`
    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id
    FROM roles r, permissions p
    WHERE r.name = 'admin'
    ON CONFLICT DO NOTHING
  `)

  // Asignar permisos básicos al rol user
  await db.query(`
    INSERT INTO role_permissions (role_id, permission_id)
    SELECT r.id, p.id
    FROM roles r, permissions p
    WHERE r.name = 'user' AND p.module IN ('profile')
    ON CONFLICT DO NOTHING
  `)

  console.log('  ✓ Usuarios: admin@myapp.com / Admin1234! | user@myapp.com / User1234!')
  console.log('  ✓ Permisos y roles asignados')
}
