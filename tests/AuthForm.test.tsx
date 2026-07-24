import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AuthForm from '../src/components/auth/AuthForm'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('AuthForm - login mode', () => {
  it('renders email, password, and a Login submit button', () => {
    render(
      <MemoryRouter>
        <AuthForm mode="login" />
      </MemoryRouter>,
    )

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
  })
})

describe('AuthForm - signup mode', () => {
  it('renders email, password, and a Sign Up submit button', () => {
    render(
      <MemoryRouter>
        <AuthForm mode="signup" />
      </MemoryRouter>,
    )

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument()
  })
})

describe('AuthForm - password visibility toggle', () => {
  it('defaults to masked and toggles between masked and plain text', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AuthForm mode="login" />
      </MemoryRouter>,
    )

    const passwordInput = screen.getByLabelText('Password')
    expect(passwordInput).toHaveAttribute('type', 'password')

    const toggle = screen.getByRole('button', { name: /show password/i })
    await user.click(toggle)
    expect(passwordInput).toHaveAttribute('type', 'text')

    await user.click(screen.getByRole('button', { name: /hide password/i }))
    expect(passwordInput).toHaveAttribute('type', 'password')
  })
})

describe('AuthForm - submit behavior', () => {
  it('logs the entered email and password to the console on submit', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AuthForm mode="signup" />
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText('Password'), 'hunter2')
    await user.click(screen.getByRole('button', { name: 'Sign Up' }))

    expect(consoleSpy).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'hunter2',
    })
  })
})
