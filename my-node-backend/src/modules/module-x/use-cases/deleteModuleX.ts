import type { IModuleXRepository } from '../ports/module-x.repository'
import { AppError } from '@/shared/errors/app.error'
import { wss } from '@/shared/realtime/adapters/websocket.adapter'

export async function deleteModuleX(
  repo: IModuleXRepository,
  id: string,
) {
  const existing = await repo.findById(id)
  if (!existing) throw new AppError('NOT_FOUND', 'Registro no encontrado', 404)

  await repo.delete(id)

  wss.broadcast({
    type: 'deleted',
    entity: 'ModuleX',
    payload: { id },
    timestamp: new Date().toISOString(),
  })
}
