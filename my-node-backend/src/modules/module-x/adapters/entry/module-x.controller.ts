import type { Request, Response, NextFunction } from 'express'
import { ModuleXRepositoryImpl } from '../exit/module-x.repository.impl'
import { getModuleXList }   from '../../use-cases/getModuleXList'
import { getModuleXById }   from '../../use-cases/getModuleXById'
import { createModuleX }    from '../../use-cases/createModuleX'
import { updateModuleX }    from '../../use-cases/updateModuleX'
import { deleteModuleX }    from '../../use-cases/deleteModuleX'

const repo = new ModuleXRepositoryImpl()

export async function listModuleX(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await getModuleXList(repo, {
      search: req.query['search'] as string | undefined,
      status: req.query['status'] as string | undefined,
      page:   req.query['page']  ? Number(req.query['page'])  : undefined,
      limit:  req.query['limit'] ? Number(req.query['limit']) : undefined,
    })
    res.json(result)
  } catch (err) { next(err) }
}

export async function getOneModuleX(req: Request, res: Response, next: NextFunction) {
  try {
    const record = await getModuleXById(repo, req.params['id']!)
    res.json(record)
  } catch (err) { next(err) }
}

export async function postModuleX(req: Request, res: Response, next: NextFunction) {
  try {
    const record = await createModuleX(repo, req.body)
    res.status(201).json(record)
  } catch (err) { next(err) }
}

export async function putModuleX(req: Request, res: Response, next: NextFunction) {
  try {
    const record = await updateModuleX(repo, req.params['id']!, req.body)
    res.json(record)
  } catch (err) { next(err) }
}

export async function removeModuleX(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteModuleX(repo, req.params['id']!)
    res.status(204).send()
  } catch (err) { next(err) }
}
