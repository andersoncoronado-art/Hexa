import type { IModuleXRepository } from '../ports/module-x.repository'
import { AppError } from '@/shared/errors/app.error'

export async function getModuleXById(
  repo: IModuleXRepository,
  id: string,
) {
  const record = await repo.findById(id)
  if (!record) throw new AppError('NOT_FOUND', 'Registro no encontrado', 404)
  return record
}
