import type { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { AppError } from './app.error'

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message })
    return
  }

  if (err instanceof ZodError) {
    res.status(422).json({
      error: 'Datos inválidos',
      details: err.flatten().fieldErrors,
    })
    return
  }

  console.error('Error no controlado:', err)
  res.status(500).json({ error: 'Error interno del servidor' })
}
