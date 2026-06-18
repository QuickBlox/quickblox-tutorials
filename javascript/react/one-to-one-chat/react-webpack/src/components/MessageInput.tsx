import React, { useState, type FormEvent } from 'react'

interface Props {
  onSend: (body: string) => void
}

export function MessageInput({ onSend }: Props) {
  const [value, setValue] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const body = value.trim()
    if (!body) return
    onSend(body)
    setValue('')
  }

  return (
    <form className="message-form" onSubmit={handleSubmit} data-testid="message-form">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type a message…"
        autoComplete="off"
        data-testid="message-input"
      />
      <button type="submit" className="btn-primary" data-testid="message-send">
        Send
      </button>
    </form>
  )
}
