import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Alert } from '../Alert'

describe('Alert', () => {
  it('renders message', () => {
    render(<Alert>Something happened</Alert>)
    expect(screen.getByText('Something happened')).toBeInTheDocument()
  })

  it('renders title when provided', () => {
    render(<Alert title="Heads up!">Check this.</Alert>)
    expect(screen.getByText('Heads up!')).toBeInTheDocument()
  })

  it('calls onDismiss when dismiss button clicked', () => {
    const fn = vi.fn()
    render(<Alert dismissible onDismiss={fn}>msg</Alert>)
    fireEvent.click(screen.getByRole('button'))
    expect(fn).toHaveBeenCalledOnce()
  })
})
