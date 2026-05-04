import { WebSocketServer, WebSocket } from 'ws'
import type { Server } from 'http'
import type { IRealtimeService, RealtimeEvent } from '../ports/realtime.port'

/**
 * WebSocketService — singleton que gestiona todas las conexiones WS.
 *
 * Uso:
 *   // En server.ts, una sola vez:
 *   const wss = WebSocketService.init(httpServer)
 *
 *   // En cualquier use-case:
 *   import { wss } from '@/shared/realtime/adapters/websocket.adapter'
 *   wss.broadcast({ type: 'created', entity: 'ModuleX', payload: record, timestamp: new Date().toISOString() })
 */
class WebSocketService implements IRealtimeService {
  private clients = new Set<WebSocket>()
  private server: WebSocketServer | null = null

  init(httpServer: Server): WebSocketServer {
    this.server = new WebSocketServer({ server: httpServer, path: '/ws' })

    this.server.on('connection', (ws, req) => {
      this.clients.add(ws)
      const ip = req.socket.remoteAddress ?? 'unknown'
      console.log(`[WS] Cliente conectado — ${ip} (total: ${this.clients.size})`)

      // Envía un ping inicial para confirmar la conexión
      ws.send(JSON.stringify({
        type: 'ping',
        entity: 'server',
        payload: { message: 'Conectado al servidor Hexa', clients: this.clients.size },
        timestamp: new Date().toISOString(),
      }))

      ws.on('close', () => {
        this.clients.delete(ws)
        console.log(`[WS] Cliente desconectado (total: ${this.clients.size})`)
      })

      ws.on('error', (err) => {
        console.error('[WS] Error en cliente:', err.message)
        this.clients.delete(ws)
      })
    })

    console.log('[WS] Servidor WebSocket escuchando en ws://localhost/ws')
    return this.server
  }

  broadcast(event: RealtimeEvent): void {
    const message = JSON.stringify(event)
    let sent = 0
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message)
        sent++
      }
    }
    if (sent > 0) {
      console.log(`[WS] Broadcast "${event.type}" (${event.entity}) → ${sent} cliente(s)`)
    }
  }

  clientCount(): number {
    return this.clients.size
  }
}

// Singleton exportado — importar `wss` en cualquier use-case
export const wss = new WebSocketService()
