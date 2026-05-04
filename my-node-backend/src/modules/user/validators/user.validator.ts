import { createUserSchema } from '../dtos/create-user.dto'
import { updateUserSchema } from '../dtos/update-user.dto'

export const validateCreateUser = (data: unknown) => createUserSchema.parse(data)
export const validateUpdateUser = (data: unknown) => updateUserSchema.parse(data)
