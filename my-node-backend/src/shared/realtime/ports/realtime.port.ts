export type RealtimeEventType = 'created' | 'updated' | 'deleted' | 'ping'

export interface RealtimeEvent {
  type: RealtimeEventType
  entity: string
  payload: unknown
  timestamp: string
}

export interface IRealtimeService {
  broadcast(event: RealtimeEvent): void
  clientCount(): number
}
