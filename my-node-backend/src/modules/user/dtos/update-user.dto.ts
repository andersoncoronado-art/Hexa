import { z } from 'zod'

export const updateUserSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  role: z.enum(['admin', 'user']).optional(),
  status: z.enum(['active', 'inactive', 'suspended']).optional(),
})

export type UpdateUserDto = z.infer<typeof updateUserSchema>
