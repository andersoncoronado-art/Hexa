import { Router } from 'express'
import { authController } from './auth.controller'
import { authMiddleware } from '@/shared/middlewares/auth.middleware'

export const authRouter = Router()

authRouter.post('/login', authController.login)
authRouter.post('/register', authController.register)
authRouter.post('/google', authController.google)
authRouter.post('/refresh', authController.refresh)
authRouter.post('/logout', authController.logout)
authRouter.get('/me', authMiddleware, authController.me)
