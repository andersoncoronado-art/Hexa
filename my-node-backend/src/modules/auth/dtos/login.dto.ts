import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
})

export const googleAuthSchema = z.object({
  credential: z.string(),
})

export type LoginDto = z.infer<typeof loginSchema>
export type RegisterDto = z.infer<typeof registerSchema>
export type GoogleAuthDto = z.infer<typeof googleAuthSchema>
