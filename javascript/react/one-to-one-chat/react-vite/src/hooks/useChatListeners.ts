import { useEffect } from 'react'

import QB from 'quickblox'

import { useQuickBloxContext } from '../context/QuickBloxContext'
import type { AppMessage } from '../types/quickblox'

interface IncomingMessage {
  id: string
  dialog_id?: string
  extension?: { dialog_id?: string; [k: string]: unknown }
  body?: string
  type?: string
}

// Attach the 1:1 chat callback once the user is logged in. Must run
// AFTER chat.connect succeeded — listeners assigned earlier would be
// overwritten by the SDK's internal init sequence.
export function useChatListeners(): void {
  const { state, dispatch } = useQuickBloxContext()

  useEffect(() => {
    if (!state.user) return

    const myId = state.user.id

    QB.chat.onMessageListener = (userId: number, message: IncomingMessage) => {
      const dialogId =
        message.dialog_id ?? (message.extension && message.extension.dialog_id) ?? ''
      if (!dialogId) return

      console.log(
        '[Realtime] onMessageListener — received from user',
        userId,
        ':',
        message.body,
      )

      const appMessage: AppMessage = {
        id: message.id,
        dialogId,
        senderId: userId,
        body: message.body ?? '',
        dateSent: Math.floor(Date.now() / 1000),
        isOwn: userId === myId,
      }
      dispatch({ type: 'messages/append', message: appMessage })
    }

    console.log('[Realtime] onMessageListener registered — waiting for incoming messages')

    return () => {
      if (!QB.chat) return
      QB.chat.onMessageListener = null
    }
  }, [state.user, dispatch])
}
