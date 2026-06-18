import { useCallback, useState } from 'react'

import { useQuickBloxContext } from '../context/QuickBloxContext'
import * as authService from '../services/auth'

interface UseAuthResult {
  isAuthenticating: boolean
  error: string | null
  login: (args: { login: string; password: string }) => Promise<void>
  logout: () => Promise<void>
}

function extractFromErrors(errors: unknown): string | null {
  if (!errors) return null
  if (typeof errors === 'string') return errors
  if (Array.isArray(errors)) {
    const parts = errors.filter((x) => typeof x === 'string')
    return parts.length ? parts.join('; ') : null
  }
  if (typeof errors === 'object') {
    const parts: string[] = []
    for (const [key, value] of Object.entries(errors as Record<string, unknown>)) {
      if (typeof value === 'string') {
        parts.push(key === 'base' ? value : `${key}: ${value}`)
      } else if (Array.isArray(value)) {
        const strs = value.filter((v) => typeof v === 'string') as string[]
        if (strs.length) {
          parts.push(key === 'base' ? strs.join('; ') : `${key}: ${strs.join('; ')}`)
        }
      }
    }
    return parts.length ? parts.join('; ') : null
  }
  return null
}

function formatError(err: unknown): string {
  if (!err) return 'Unknown error'
  if (typeof err === 'string') return err

  const anyErr = err as { message?: string; detail?: string; errors?: unknown }
  const fromErrors = extractFromErrors(anyErr.errors)
  if (fromErrors) return fromErrors
  if (anyErr.detail) return anyErr.detail
  if (anyErr.message) return anyErr.message

  try {
    return JSON.stringify(err)
  } catch {
    return 'Unknown error'
  }
}

export function useAuth(): UseAuthResult {
  const { dispatch } = useQuickBloxContext()
  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(
    async (args: { login: string; password: string }) => {
      setIsAuthenticating(true)
      setError(null)

      try {
        const { user, session } = await authService.login(args)
        dispatch({ type: 'auth/logged-in', user, session })
      } catch (err) {
        setError(formatError(err))
        throw err
      } finally {
        setIsAuthenticating(false)
      }
    },
    [dispatch],
  )

  const logout = useCallback(async () => {
    await authService.logout()
    dispatch({ type: 'auth/logged-out' })
  }, [dispatch])

  return { isAuthenticating, error, login, logout }
}
