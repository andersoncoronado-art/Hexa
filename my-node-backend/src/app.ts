import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { authRouter } from './modules/auth/adapters/entry/auth.routes'
import { userRouter } from './modules/user/adapters/entry/user.routes'
import { preferencesRouter } from './modules/preferences/adapters/entry/preferences.routes'
import { errorHandler } from './shared/errors/error.handler'

export const app = express()

app.use(helmet())
app.use(cors({ origin: process.env['CORS_ORIGIN'] ?? 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/auth', authRouter)
app.use('/api/users', userRouter)
app.use('/api/preferences', preferencesRouter)

app.use(errorHandler)
