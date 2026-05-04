import { Router } from 'express'
import { authMiddleware } from '@/shared/middlewares/auth.middleware'
import { preferencesController } from './preferences.controller'

export const preferencesRouter = Router()

preferencesRouter.use(authMiddleware)
preferencesRouter.get('/',  preferencesController.get)
preferencesRouter.put('/',  preferencesController.update)
