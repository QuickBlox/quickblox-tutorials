import { useCallback, useEffect } from 'react'

import { useQuickBloxContext } from '../context/QuickBloxContext'
import * as chatService from '../services/chat'
import type { AppMessage, QBMessage } from '../types/quickblox'

function toAppMessage(raw: QBMessage, myUserId: number, dialogId: string): AppMessage {
  const id = raw._id ?? raw.id ?? String(raw.date_sent)

  return {
    id,
    dialogId,
    senderId: raw.sender_id,
    body: raw.message ?? raw.body ?? '',
    dateSent: raw.date_sent,
    isOwn: raw.sender_id === myUserId,
  }
}

// Opens (or creates) the private 1:1 dialog with the given opponent and
// loads its history. Runs once after sign-in.
export function useDialog(opponentId: number | null): void {
  const { state, dispatch } = useQuickBloxContext()

  const open = useCallback(async () => {
    if (!state.user || opponentId == null) return

    const dialog = await chatService.getOrCreatePrivateDialog(opponentId)
    dispatch({ type: 'dialog/set', dialog })

    const result = await chatService.listMessages(dialog._id)
    const items = result.items ?? []
    // API returns newest first; flip to chronological (oldest first).
    const chrono = items.slice().reverse()
    const messages = chrono.map((raw) => toAppMessage(raw, state.user!.id, dialog._id))
    dispatch({ type: 'messages/set', messages })
  }, [dispatch, state.user, opponentId])

  useEffect(() => {
    if (state.user && !state.dialog && opponentId != null) {
      open().catch((err) =>
        console.error('[Dialog] open failed:', err),
      )
    }
  }, [state.user, state.dialog, opponentId, open])
}
