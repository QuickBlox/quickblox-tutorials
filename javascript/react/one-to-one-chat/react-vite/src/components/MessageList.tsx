import React, { useEffect, useRef } from 'react'

import type { AppMessage } from '../types/quickblox'

function formatTime(dateSent: number): string {
  const d = new Date(dateSent * 1000)
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

interface Props {
  messages: AppMessage[]
}

export function MessageList({ messages }: Props) {
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages.length])

  return (
    <div className="message-list" data-testid="message-list">
      {messages.map((m) => (
        <div
          key={m.id}
          className={'message ' + (m.isOwn ? 'message--own' : 'message--other')}
          data-message-id={m.id}
          data-testid="message-item"
        >
          <div className="message__body">{m.body}</div>
          <div className="message__meta">
            <span className="message__time">{formatTime(m.dateSent)}</span>
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
