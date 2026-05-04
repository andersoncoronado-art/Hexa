import 'dotenv/config'
import { connectDB } from '@/config/database'
import { seed } from './001_module_x.seed'

async function runSeeds() {
  await connectDB()
  console.log('▶ Ejecutando seeds...')
  await seed()
  console.log('✅ Seeds completados')
  process.exit(0)
}

runSeeds().catch((err) => {
  console.error('❌ Error en seeds:', err)
  process.exit(1)
})
