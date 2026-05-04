import type { Request, Response, NextFunction } from 'express'
import { UserRepositoryImpl } from '../exit/user.repository.impl'
import { getUserList } from '../../use-cases/getUserList'
import { getUserById } from '../../use-cases/getUserById'
import { createUser } from '../../use-cases/createUser'
import { updateUser } from '../../use-cases/updateUser'
import { deleteUser } from '../../use-cases/deleteUser'
import { createUserSchema } from '../../dtos/create-user.dto'
import { updateUserSchema } from '../../dtos/update-user.dto'

const repo = new UserRepositoryImpl()

export const userController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.limit) || 20
      const result = await getUserList(repo, page, limit, {
        role: String(req.query.role ?? '') || undefined,
        status: String(req.query.status ?? '') || undefined,
        search: String(req.query.search ?? '') || undefined,
      })
      res.json(result)
    } catch (err) { next(err) }
  },

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await getUserById(repo, Number(req.params['id']))
      res.json(user)
    } catch (err) { next(err) }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = createUserSchema.parse(req.body)
      const user = await createUser(repo, dto)
      res.status(201).json(user)
    } catch (err) { next(err) }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = updateUserSchema.parse(req.body)
      const user = await updateUser(repo, Number(req.params['id']), dto)
      res.json(user)
    } catch (err) { next(err) }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await deleteUser(repo, Number(req.params['id']))
      res.status(204).send()
    } catch (err) { next(err) }
  },
}
