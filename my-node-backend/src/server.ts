import 'dotenv/config'
import http from 'http'
import { app } from './app'
import { connectDB } from './config/database'
import { env } from './config/env'
import { wss } from './shared/realtime/adapters/websocket.adapter'

async function bootstrap() {
  await connectDB()

  // Crear servidor HTTP a partir de Express
  // para que WebSocket y REST compartan el mismo puerto
  const httpServer = http.createServer(app)

  // Inicializar WebSocket en /ws
  wss.init(httpServer)

  httpServer.listen(Number(env.PORT), () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${env.PORT}`)
    console.log(`   WebSocket:  ws://localhost:${env.PORT}/ws`)
    console.log(`   Entorno:    ${env.NODE_ENV}`)
    console.log(`   Health:     http://localhost:${env.PORT}/health`)
    console.log(`   API docs:   http://localhost:${env.PORT}/api-docs`)
  })
}

bootstrap().catch((err) => {
  console.error('❌ Error al iniciar el servidor:', err)
  process.exit(1)
})
