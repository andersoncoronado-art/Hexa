import { http } from '@/shared/utils/http'
import type { AuthUser } from '@/shared/store/auth.store'

interface AuthResponse {
  user: AuthUser
  tokens: { accessToken: string; refreshToken: string }
}

export const authApi = {
  login: (email: string, password: string) =>
    http.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),

  register: (name: string, email: string, password: string) =>
    http.post<AuthResponse>('/auth/register', { name, email, password }).then((r) => r.data),

  google: (idToken: string) =>
    http.post<AuthResponse>('/auth/google', { credential: idToken }).then((r) => r.data),

  me: () =>
    http.get<AuthUser>('/auth/me').then((r) => r.data),

  logout: (refreshToken: string) =>
    http.post('/auth/logout', { refreshToken }),
}
