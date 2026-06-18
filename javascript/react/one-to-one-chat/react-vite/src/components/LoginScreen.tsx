import React, { useEffect, useState, type FormEvent } from 'react'

import { QB_CONFIG } from '../config'
import { useAuth } from '../hooks/useAuth'

// Which test profile (?user=A|B) prefills the login form.
function profileFromUrl(): { login: string; password: string } | null {
  const key = (new URLSearchParams(window.location.search).get('user') || '').toUpperCase()
  const profile = QB_CONFIG.users[key]
  return profile ? { login: profile.login, password: profile.password } : null
}

export function LoginScreen() {
  const { login, isAuthenticating, error } = useAuth()
  const [loginName, setLoginName] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const profile = profileFromUrl()
    if (profile) {
      setLoginName(profile.login)
      setPassword(profile.password)
      document.title = `Web Chat — ${profile.login}`
    }
  }, [])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!loginName || !password) return

    try {
      await login({ login: loginName, password })
    } catch {
      // error surfaced via useAuth().error
    }
  }

  return (
    <section className="screen screen--login" data-testid="login-screen">
      <div className="card">
        <h1>Web Chat</h1>
        <p className="muted">Private 1:1 chat</p>

        <form onSubmit={onSubmit} data-testid="login-form">
          <label>
            <span>Login</span>
            <input
              type="text"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <button
            type="submit"
            className="btn-primary"
            disabled={isAuthenticating}
            data-testid="login-submit"
          >
            {isAuthenticating ? 'Signing in…' : 'Sign in'}
          </button>

          {error ? (
            <div className="error" data-testid="login-error">
              {error}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  )
}
