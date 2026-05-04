import type { Request, Response, NextFunction } from 'express'
import { verifyAccessToken } from '@/modules/auth/domain/session.value-objects'
import type { JwtPayload } from '@/modules/auth/domain/token.entity'

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'No autorizado' })
    return
  }

  try {
    req.user = verifyAccessToken(header.slice(7))
    next()
  } catch {
    res.status(401).json({ error: 'Token inválido o expirado' })
  }
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ error: 'Sin permisos' })
      return
    }
    next()
  }
}
