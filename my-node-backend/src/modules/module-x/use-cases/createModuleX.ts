import type { IModuleXRepository } from '../ports/module-x.repository'
import type { CreateModuleXDto } from '../dtos/create-module-x.dto'
import { wss } from '@/shared/realtime/adapters/websocket.adapter'

export async function createModuleX(
  repo: IModuleXRepository,
  dto: CreateModuleXDto,
) {
  const record = await repo.create(dto)

  wss.broadcast({
    type: 'created',
    entity: 'ModuleX',
    payload: record,
    timestamp: new Date().toISOString(),
  })

  return record
}
