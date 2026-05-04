import type { Request, Response, NextFunction } from 'express'
import { UserRepositoryImpl } from '@/modules/user/adapters/exit/user.repository.impl'
import { TokenRepositoryImpl } from '../exit/token.repository.impl'
import { login } from '../../use-cases/login'
import { register } from '../../use-cases/register'
import { logout } from '../../use-cases/logout'
import { refreshToken } from '../../use-cases/refreshToken'
import { googleAuth } from '../../use-cases/googleAuth'
import { loginSchema, registerSchema, googleAuthSchema } from '../../dtos/login.dto'

const userRepo = new UserRepositoryImpl()
const tokenRepo = new TokenRepositoryImpl()

export const authController = {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = loginSchema.parse(req.body)
      const result = await login(userRepo, tokenRepo, dto)
      res.json(result)
    } catch (err) { next(err) }
  },

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = registerSchema.parse(req.body)
      const result = await register(userRepo, tokenRepo, dto)
      res.status(201).json(result)
    } catch (err) { next(err) }
  },

  async google(req: Request, res: Response, next: NextFunction) {
    try {
      const { credential } = googleAuthSchema.parse(req.body)
      const result = await googleAuth(userRepo, tokenRepo, credential)
      res.json(result)
    } catch (err) { next(err) }
  },

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken: token } = req.body as { refreshToken: string }
      if (!token) { res.status(400).json({ error: 'Refresh token requerido' }); return }
      const tokens = await refreshToken(userRepo, tokenRepo, token)
      res.json(tokens)
    } catch (err) { next(err) }
  },

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken: token } = req.body as { refreshToken: string }
      if (token) await logout(tokenRepo, token)
      res.status(204).send()
    } catch (err) { next(err) }
  },

  async me(req: Request, res: Response) {
    res.json(req.user)
  },
}
