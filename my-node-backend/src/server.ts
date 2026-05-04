import 'dotenv/config'
import { app } from './app'
import { connectDB } from './config/database'
import { env } from './config/env'

async function bootstrap() {
  await connectDB()

  app.listen(Number(env.PORT), () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${env.PORT}`)
    console.log(`   Entorno: ${env.NODE_ENV}`)
    console.log(`   Health:  http://localhost:${env.PORT}/health`)
  })
}

bootstrap().catch((err) => {
  console.error('❌ Error al iniciar el servidor:', err)
  process.exit(1)
})
