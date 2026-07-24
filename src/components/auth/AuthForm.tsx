import { useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'

type AuthMode = 'login' | 'signup'

const COPY: Record<AuthMode, { heading: string; submitLabel: string; switchPrompt: string; switchLinkLabel: string; switchTo: string }> = {
  login: {
    heading: 'Login',
    submitLabel: 'Login',
    switchPrompt: "Don't have an account?",
    switchLinkLabel: 'Sign Up',
    switchTo: '/signup',
  },
  signup: {
    heading: 'Sign Up',
    submitLabel: 'Sign Up',
    switchPrompt: 'Already have an account?',
    switchLinkLabel: 'Login',
    switchTo: '/login',
  },
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const copy = COPY[mode]

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log({ email, password })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-lg bg-white p-8 shadow-md"
      >
        <h1 className="text-2xl font-semibold text-slate-900">{copy.heading}</h1>

        <div className="space-y-1">
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 pr-10 text-slate-900 focus:border-slate-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800"
        >
          {copy.submitLabel}
        </button>

        <p className="text-center text-sm text-slate-600">
          {copy.switchPrompt}{' '}
          <Link to={copy.switchTo} className="font-medium text-slate-900 underline">
            {copy.switchLinkLabel}
          </Link>
        </p>
      </form>
    </div>
  )
}
