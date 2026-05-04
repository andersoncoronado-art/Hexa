import axios from 'axios'
import type { AdminStats } from '../domain/admin.entity'

const http = axios.create({ baseURL: '/api' })

export const adminApi = {
  async getStats(): Promise<AdminStats> {
    const { data } = await http.get('/admin/stats')
    return data
  },
}
