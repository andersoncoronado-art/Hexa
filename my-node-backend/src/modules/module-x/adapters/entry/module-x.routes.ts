import { Router } from 'express'
import { authMiddleware } from '@/shared/middlewares/auth.middleware'
import {
  listModuleX,
  getOneModuleX,
  postModuleX,
  putModuleX,
  removeModuleX,
} from './module-x.controller'

export const moduleXRouter = Router()

moduleXRouter.use(authMiddleware)

moduleXRouter.get('/',     listModuleX)
moduleXRouter.get('/:id',  getOneModuleX)
moduleXRouter.post('/',    postModuleX)
moduleXRouter.put('/:id',  putModuleX)
moduleXRouter.delete('/:id', removeModuleX)
