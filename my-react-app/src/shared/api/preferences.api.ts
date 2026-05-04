import { http } from '@/shared/utils/http'

export interface PreferencesDto {
  themeColor: string
  darkMode: boolean
  fontSize: string
  navConfig: unknown[]
}

export interface UpdatePreferencesDto {
  themeColor?: string
  darkMode?: boolean
  fontSize?: string
  navConfig?: unknown[]
}

export const preferencesApi = {
  get: () =>
    http.get<PreferencesDto>('/preferences').then(r => r.data),

  update: (dto: UpdatePreferencesDto) =>
    http.put<PreferencesDto>('/preferences', dto).then(r => r.data),
}
