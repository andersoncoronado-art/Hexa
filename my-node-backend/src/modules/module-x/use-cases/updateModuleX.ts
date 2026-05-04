import type { IModuleXRepository } from '../ports/module-x.repository'
import type { UpdateModuleXDto } from '../dtos/update-module-x.dto'
import { AppError } from '@/shared/errors/app.error'
import { wss } from '@/shared/realtime/adapters/websocket.adapter'

export async function updateModuleX(
  repo: IModuleXRepository,
  id: string,
  dto: UpdateModuleXDto,
) {
  const existing = await repo.findById(id)
  if (!existing) throw new AppError('NOT_FOUND', 'Registro no encontrado', 404)

  const updated = await repo.update(id, dto)

  wss.broadcast({
    type: 'updated',
    entity: 'ModuleX',
    payload: updated,
    timestamp: new Date().toISOString(),
  })

  return updated
}
