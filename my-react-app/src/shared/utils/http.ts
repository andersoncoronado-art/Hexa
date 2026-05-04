import axios from 'axios'

export const http = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: false,
})

// Attach access token to every request
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers['Authorization'] = `Bearer ${token}`
  return config
})

// On 401 try to refresh once, then logout
let refreshing = false
let queue: Array<(token: string) => void> = []

http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    if (error.response?.status !== 401 || original._retry) return Promise.reject(error)

    if (refreshing) {
      return new Promise((resolve) => {
        queue.push((token) => {
          original.headers['Authorization'] = `Bearer ${token}`
          resolve(http(original))
        })
      })
    }

    original._retry = true
    refreshing = true

    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) throw new Error('No refresh token')

      const { data } = await axios.post('http://localhost:3000/api/auth/refresh', { refreshToken })
      const { accessToken, refreshToken: newRefresh } = data

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', newRefresh)

      queue.forEach((cb) => cb(accessToken))
      queue = []

      original.headers['Authorization'] = `Bearer ${accessToken}`
      return http(original)
    } catch {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      window.location.href = '/login'
      return Promise.reject(error)
    } finally {
      refreshing = false
    }
  }
)
