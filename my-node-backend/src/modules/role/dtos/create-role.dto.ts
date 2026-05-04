import { z } from 'zod'

export const createRoleSchema = z.object({
  name: z.string().min(2).max(50).regex(/^[a-z_]+$/, 'Solo minúsculas y guiones bajos'),
  label: z.string().min(2).max(100),
  description: z.string().max(255).default(''),
  permissionIds: z.array(z.string().uuid()).default([]),
})

export type CreateRoleDto = z.infer<typeof createRoleSchema>
