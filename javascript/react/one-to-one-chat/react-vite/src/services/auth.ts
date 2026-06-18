// Auth service — wraps QB.init / QB.createSession / QB.chat.connect.
// Direct mode: the browser knows appId + authKey + authSecret + accountKey
// and runs the full login flow itself.

import QB from 'quickblox'

import { QB_CONFIG } from '../config'
import type { QBSession, QBUser } from '../types/quickblox'

export interface LoginResult {
  user: QBUser
  session: QBSession
}

export function login({
  login: username,
  password,
}: {
  login: string
  password: string
}): Promise<LoginResult> {
  return new Promise((resolve, reject) => {
    console.log('[Init] QB.init — sending App Credentials, appId:', QB_CONFIG.appId)
    QB.init(
      QB_CONFIG.appId,
      QB_CONFIG.authKey,
      QB_CONFIG.authSecret,
      QB_CONFIG.accountKey,
      { debug: false },
    )
    console.log('[Init] QB.init — done, global QB object is ready')

    console.log('[Auth] QB.createSession — sending login:', username)
    QB.createSession(
      { login: username, password },
      (err: unknown, session: QBSession) => {
        if (err) {
          console.error('[Auth] QB.createSession — failed:', err)
          return reject(err)
        }

        console.log('[Auth] QB.createSession — received session, user_id:', session.user_id)
        const user: QBUser = { id: session.user_id, login: username }

        console.log('[Chat] QB.chat.connect — sending userId:', user.id)
        QB.chat.connect({ userId: user.id, password }, (connectErr: unknown) => {
          if (connectErr) {
            console.error('[Chat] QB.chat.connect — failed:', connectErr)
            return reject(connectErr)
          }

          console.log('[Chat] QB.chat.connect — connected, ready to send and receive')
          resolve({ user, session })
        })
      },
    )
  })
}

export function logout(): Promise<void> {
  return new Promise((resolve) => {
    try {
      QB.chat.disconnect()
    } catch {
      // disconnect can throw if already disconnected — safe to ignore
    }
    if (QB.service) {
      QB.destroySession(() => resolve())
    } else {
      resolve()
    }
  })
}
