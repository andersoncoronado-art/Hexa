import type { Request, Response, NextFunction } from 'express'
import { PreferencesRepositoryImpl } from '../exit/preferences.repository.impl'

const repo = new PreferencesRepositoryImpl()

export const preferencesController = {
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.user!.sub)
      const prefs = await repo.get(userId)
      res.json(prefs)
    } catch (err) { next(err) }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.user!.sub)
      const prefs = await repo.update(userId, req.body)
      res.json(prefs)
    } catch (err) { next(err) }
  },
}
