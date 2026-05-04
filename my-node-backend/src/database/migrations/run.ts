import 'dotenv/config'
import { connectDB } from '@/config/database'
import { up as m001 } from './001_create_module_x'
import { up as m002 } from './002_create_sessions'
import { up as m003 } from './003_numeric_ids'
import { up as m004 } from './004_preferences'

async function runMigrations() {
  await connectDB()
  console.log('▶ Ejecutando migraciones...')
  await m001(); console.log('  ✓ 001_create_users')
  await m002(); console.log('  ✓ 002_create_roles_sessions')
  await m003(); console.log('  ✓ 003_numeric_ids')
  await m004(); console.log('  ✓ 004_preferences')
  console.log('✅ Migraciones completadas')
  process.exit(0)
}

runMigrations().catch(err => {
  console.error('❌ Error en migraciones:', err)
  process.exit(1)
})
