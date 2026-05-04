import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore } from '../auth.store'

beforeEach(() => {
  useAuthStore.setState({
    user: null, accessToken: null, refreshToken: null, isAuthenticated: false, isLoading: false,
  })
})

describe('auth.store', () => {
  it('starts unauthenticated', () => {
    expect(useAuthStore.getState().isAuthenticated).toBe(false)
  })

  it('sets authenticated on login', () => {
    useAuthStore.getState().login(
      { id: 1, name: 'Test', email: 't@t.com', role: 'admin' },
      { accessToken: 'abc', refreshToken: 'def' }
    )
    expect(useAuthStore.getState().isAuthenticated).toBe(true)
    expect(useAuthStore.getState().user?.name).toBe('Test')
  })

  it('clears state on logout', () => {
    useAuthStore.getState().login(
      { id: 1, name: 'Test', email: 't@t.com', role: 'admin' },
      { accessToken: 'abc', refreshToken: 'def' }
    )
    useAuthStore.getState().logout()
    expect(useAuthStore.getState().isAuthenticated).toBe(false)
    expect(useAuthStore.getState().user).toBeNull()
  })
})
