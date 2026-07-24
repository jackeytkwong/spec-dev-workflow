import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'

describe('switching between login and signup forms', () => {
  it('navigates from login to signup via the switch link', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Sign Up' }))

    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument()
  })

  it('navigates from signup to login via the switch link', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/signup']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Login' }))

    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
  })
})
