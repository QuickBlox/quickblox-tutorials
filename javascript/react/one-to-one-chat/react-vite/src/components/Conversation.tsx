import React from 'react'

import { useQuickBloxContext } from '../context/QuickBloxContext'
import { useMessages } from '../hooks/useMessages'

import { MessageInput } from './MessageInput'
import { MessageList } from './MessageList'

interface Props {
  opponentId: number | null
  opponentLogin: string | null
}

export function Conversation({ opponentId, opponentLogin }: Props) {
  const { state } = useQuickBloxContext()
  const { messages, send } = useMessages(opponentId)

  if (!state.dialog) {
    return (
      <section className="conversation conversation--empty">
        <div className="conversation__placeholder">Opening conversation…</div>
      </section>
    )
  }

  const title = opponentLogin ? `Chat with ${opponentLogin}` : 'Private chat'

  return (
    <section className="conversation">
      <header className="conversation__header">{title}</header>
      <MessageList messages={messages} />
      <MessageInput onSend={send} />
    </section>
  )
}
