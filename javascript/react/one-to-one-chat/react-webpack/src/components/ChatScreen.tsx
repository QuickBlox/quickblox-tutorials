import React from 'react'

import { QB_CONFIG } from '../config'
import { useQuickBloxContext } from '../context/QuickBloxContext'
import { useAuth } from '../hooks/useAuth'
import { useChatListeners } from '../hooks/useChatListeners'
import { useDialog } from '../hooks/useDialog'

import { Conversation } from './Conversation'

function opponentFromUrl(): number | null {
  const key = (new URLSearchParams(window.location.search).get('user') || '').toUpperCase()
  const profile = QB_CONFIG.users[key]
  return profile ? profile.opponentId : null
}

export function ChatScreen() {
  const { state } = useQuickBloxContext()
  const { logout } = useAuth()
  const opponentId = opponentFromUrl()

  // The opponent's login is the test profile whose own id matches the
  // opponentId we are chatting with.
  const opponentLogin =
    Object.values(QB_CONFIG.users).find((u) => u.opponentId !== opponentId)?.login ?? null

  useChatListeners()
  useDialog(opponentId)

  return (
    <section className="screen screen--chat" data-testid="chat-screen">
      <header className="topbar">
        <div className="topbar__brand">
          <span className="topbar__title">Web Chat</span>
        </div>
        <div className="topbar__user">
          <span data-testid="topbar-user">{state.user?.login}</span>
          <button
            type="button"
            className="btn-link"
            onClick={() => logout()}
            data-testid="logout-btn"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="layout layout--single">
        <Conversation opponentId={opponentId} opponentLogin={opponentLogin} />
      </main>
    </section>
  )
}
