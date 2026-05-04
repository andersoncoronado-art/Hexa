/**
 * RealtimePage — demo de datos en tiempo real.
 *
 * Patrón usado:
 *   WebSocket nativo → hook personalizado (useRealtimeStore) → UI reactiva
 *
 * Si el backend no está corriendo, el hook vuelve a modo simulado (setInterval).
 * La URL del WebSocket se toma de la variable de entorno:
 *   VITE_WS_URL=ws://localhost:3000/ws   (ver .env.example)
 */
import { useEffect, useRef, useState, useCallback } from 'react'
import { Zap, Wifi, WifiOff, Trash2, Circle } from 'lucide-react'

// ─── Tipos ────────────────────────────────────────────────────────────────────

type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'simulated'

interface RealtimeEvent {
  id: string
  type: 'created' | 'updated' | 'deleted' | 'ping'
  payload: Record<string, unknown>
  timestamp: Date
}

// ─── Colores por tipo de evento ───────────────────────────────────────────────

const EVENT_COLORS: Record<RealtimeEvent['type'], string> = {
  created: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
  updated: 'text-blue-600   dark:text-blue-400   bg-blue-50   dark:bg-blue-900/20',
  deleted: 'text-red-600    dark:text-red-400    bg-red-50    dark:bg-red-900/20',
  ping:    'text-slate-500  dark:text-slate-400  bg-slate-100 dark:bg-slate-700',
}

const STATUS_CONFIG: Record<ConnectionStatus, { label: string; color: string; dot: string }> = {
  connecting:   { label: 'Conectando…',       color: 'text-amber-500',          dot: 'bg-amber-400 animate-pulse' },
  connected:    { label: 'Conectado',          color: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500' },
  disconnected: { label: 'Desconectado',       color: 'text-red-500',            dot: 'bg-red-400' },
  simulated:    { label: 'Modo simulado',      color: 'text-slate-500 dark:text-[rgb(var(--dark-muted))]', dot: 'bg-slate-400 animate-pulse' },
}

// ─── Datos simulados ──────────────────────────────────────────────────────────

const SAMPLE_ENTITIES = ['Producto', 'Usuario', 'Pedido', 'Factura', 'Inventario']
const SAMPLE_TYPES: RealtimeEvent['type'][] = ['created', 'updated', 'deleted', 'ping']

function makeSimulatedEvent(): RealtimeEvent {
  const type = SAMPLE_TYPES[Math.floor(Math.random() * SAMPLE_TYPES.length)]
  const entity = SAMPLE_ENTITIES[Math.floor(Math.random() * SAMPLE_ENTITIES.length)]
  return {
    id: Math.random().toString(36).slice(2, 9),
    type,
    payload: type === 'ping'
      ? { uptime: Math.floor(Math.random() * 10000) }
      : { entity, id: Math.floor(Math.random() * 999) + 1 },
    timestamp: new Date(),
  }
}

// ─── Hook de conexión ─────────────────────────────────────────────────────────

function useRealtimeConnection(wsUrl: string, maxEvents = 50) {
  const [events, setEvents]       = useState<RealtimeEvent[]>([])
  const [status, setStatus]       = useState<ConnectionStatus>('connecting')
  const wsRef                     = useRef<WebSocket | null>(null)
  const simRef                    = useRef<ReturnType<typeof setInterval> | null>(null)

  const pushEvent = useCallback((ev: RealtimeEvent) =>
    setEvents(prev => [ev, ...prev].slice(0, maxEvents)), [maxEvents])

  const startSimulation = useCallback(() => {
    setStatus('simulated')
    simRef.current = setInterval(() => pushEvent(makeSimulatedEvent()), 1800)
  }, [pushEvent])

  useEffect(() => {
    let ws: WebSocket
    let connectTimeout: ReturnType<typeof setTimeout>

    try {
      ws = new WebSocket(wsUrl)
      wsRef.current = ws

      connectTimeout = setTimeout(() => {
        if (ws.readyState !== WebSocket.OPEN) {
          ws.close()
          startSimulation()
        }
      }, 3000)

      ws.onopen = () => {
        clearTimeout(connectTimeout)
        setStatus('connected')
      }

      ws.onmessage = (msg) => {
        try {
          const data = JSON.parse(msg.data) as Omit<RealtimeEvent, 'id' | 'timestamp'>
          pushEvent({ ...data, id: Math.random().toString(36).slice(2, 9), timestamp: new Date() })
        } catch { /* ignore malformed */ }
      }

      ws.onerror = () => {
        clearTimeout(connectTimeout)
        startSimulation()
      }

      ws.onclose = () => {
        setStatus('disconnected')
      }
    } catch {
      startSimulation()
    }

    return () => {
      clearTimeout(connectTimeout)
      ws?.close()
      if (simRef.current) clearInterval(simRef.current)
    }
  }, [wsUrl, pushEvent, startSimulation])

  const clear = () => setEvents([])

  return { events, status, clear }
}

// ─── Página ───────────────────────────────────────────────────────────────────

export function RealtimePage() {
  const WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:3000/ws'
  const { events, status, clear } = useRealtimeConnection(WS_URL)
  const cfg = STATUS_CONFIG[status]

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Tiempo Real</h1>
          <p className="page-subtitle">
            Eventos WebSocket en vivo desde el backend
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Estado de conexión */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[rgb(var(--dark-surface))]
                          border border-slate-200 dark:border-[rgb(var(--dark-border))] text-xs font-medium">
            <span className={`relative flex h-2 w-2 flex-shrink-0`}>
              <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${cfg.dot.includes('animate') ? 'animate-ping' : ''} ${cfg.dot.replace('animate-pulse', '')}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${cfg.dot.replace(' animate-pulse', '').replace(' animate-ping', '')}`} />
            </span>
            <span className={cfg.color}>{cfg.label}</span>
            {status === 'connected'
              ? <Wifi size={12} className="text-emerald-500" />
              : <WifiOff size={12} className="text-slate-400" />
            }
          </div>

          {events.length > 0 && (
            <button
              onClick={clear}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                         text-slate-500 dark:text-[rgb(var(--dark-text2))]
                         hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
            >
              <Trash2 size={12} /> Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Info de configuración */}
      {status === 'simulated' && (
        <div className="card p-4 border-l-4 border-amber-400">
          <p className="text-sm font-semibold text-slate-700 dark:text-[rgb(var(--dark-text))]">
            Modo simulado activo
          </p>
          <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-1">
            No se pudo conectar a{' '}
            <code className="font-mono bg-slate-100 dark:bg-[rgb(var(--dark-surface2))] px-1.5 py-0.5 rounded text-[11px]">
              {WS_URL}
            </code>
            . Configura <code className="font-mono text-[11px]">VITE_WS_URL</code> en{' '}
            <code className="font-mono text-[11px]">.env</code> para conectarte al backend real.
          </p>
        </div>
      )}

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['created', 'updated', 'deleted', 'ping'] as const).map(type => (
          <div key={type} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-800 dark:text-[rgb(var(--dark-text))]">
              {events.filter(e => e.type === type).length}
            </p>
            <p className={`text-xs font-medium mt-1 ${EVENT_COLORS[type].split(' ').slice(0, 2).join(' ')}`}>
              {type}
            </p>
          </div>
        ))}
      </div>

      {/* Feed de eventos */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-[rgb(var(--dark-border))] flex items-center gap-2">
          <Zap size={14} style={{ color: 'rgb(var(--p-600))' }} />
          <span className="text-sm font-semibold text-slate-700 dark:text-[rgb(var(--dark-text))]">
            Feed de eventos
          </span>
          <span className="ml-auto text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))]">
            Últimos {events.length} eventos
          </span>
        </div>

        {events.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'rgb(var(--p-50))' }}
            >
              <Zap size={22} style={{ color: 'rgb(var(--p-400))' }} />
            </div>
            <p className="text-sm text-slate-400 dark:text-[rgb(var(--dark-muted))]">
              Esperando eventos…
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-[rgb(var(--dark-border)/0.4)] max-h-[520px] overflow-y-auto">
            {events.map(ev => (
              <div
                key={ev.id}
                className="px-5 py-3 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
              >
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase flex-shrink-0 mt-0.5 ${EVENT_COLORS[ev.type]}`}>
                  <Circle size={5} className="fill-current" />
                  {ev.type}
                </span>
                <code className="flex-1 text-xs text-slate-600 dark:text-[rgb(var(--dark-text2))] font-mono break-all">
                  {JSON.stringify(ev.payload)}
                </code>
                <span className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))] flex-shrink-0">
                  {ev.timestamp.toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
