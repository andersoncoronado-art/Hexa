export interface NavItem {
  id: string
  label: string
  path: string
  icon: string
}

export interface NavGroup {
  id: string
  label: string
  icon: string
  allowedRoles: string[]
  items: NavItem[]
}

export interface UserPreferences {
  userId: number
  themeColor: string
  darkMode: boolean
  fontSize: 'sm' | 'md' | 'lg'
  navConfig: NavGroup[]
  updatedAt: Date
}

export type UpdatePreferencesDto = Partial<Omit<UserPreferences, 'userId' | 'updatedAt'>>
