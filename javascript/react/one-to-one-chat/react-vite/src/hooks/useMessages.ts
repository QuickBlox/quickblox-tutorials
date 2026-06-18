import { useCallback } from 'react'

import { useQuickBloxContext } from '../context/QuickBloxContext'
import * as chatService from '../services/chat'
import type { AppMessage } from '../types/quickblox'

interface UseMessagesResult {
  messages: AppMessage[]
  send: (body: string) => void
}

export function useMessages(opponentId: number | null): UseMessagesResult {
  const { state, dispatch } = useQuickBloxContext()

  const send = useCallback(
    (body: string) => {
      if (!state.dialog || !state.user || opponentId == null) return

      const trimmed = body.trim()
      if (!trimmed) return

      const messageId = chatService.sendMessage({
        opponentId,
        dialogId: state.dialog._id,
        body: trimmed,
      })

      // The server does not echo our own 1:1 messages back, so draw it
      // locally. The reducer dedupes by id if it ever does arrive.
      const message: AppMessage = {
        id: messageId,
        dialogId: state.dialog._id,
        senderId: state.user.id,
        body: trimmed,
        dateSent: Math.floor(Date.now() / 1000),
        isOwn: true,
      }
      dispatch({ type: 'messages/append', message })
    },
    [dispatch, state.dialog, state.user, opponentId],
  )

  return { messages: state.messages, send }
}
