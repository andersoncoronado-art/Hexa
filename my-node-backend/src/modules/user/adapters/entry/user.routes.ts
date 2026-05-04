import { Router } from 'express'
import { userController } from './user.controller'
// import { authMiddleware } from '@/shared/middlewares/auth.middleware'
// import { validateMiddleware } from '@/shared/middlewares/validate.middleware'

export const userRouter = Router()

// userRouter.use(authMiddleware)   // se activa cuando tengamos login

userRouter.get('/', userController.list)
userRouter.get('/:id', userController.getOne)
userRouter.post('/', userController.create)
userRouter.patch('/:id', userController.update)
userRouter.delete('/:id', userController.remove)
