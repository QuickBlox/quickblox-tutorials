// Chat service — thin Promise wrappers over callback-based QB.chat.*.
// 1:1 only: a private dialog (type 3) with one opponent.

import QB from 'quickblox'

import { QB_CONFIG, DIALOG_TYPE } from '../config'
import type { QBDialog, QBListResult, QBMessage } from '../types/quickblox'

// Find an existing private dialog with the opponent, or create one.
// A private dialog (type 3) auto-creates on the server the first time
// you address the opponent, but creating it explicitly lets us load
// history and show the conversation immediately on sign-in.
export function getOrCreatePrivateDialog(opponentId: number): Promise<QBDialog> {
  return new Promise((resolve, reject) => {
    console.log(
      '[Dialog] QB.chat.dialog.create — sending type: 3, occupants_ids: [' + opponentId + ']',
    )
    QB.chat.dialog.create(
      { type: DIALOG_TYPE.PRIVATE, occupants_ids: [opponentId] },
      (err: unknown, dialog: QBDialog) => {
        if (err) {
          console.error('[Dialog] QB.chat.dialog.create — failed:', err)
          return reject(err)
        }

        console.log('[Dialog] QB.chat.dialog.create — received dialog, _id:', dialog._id)
        resolve(dialog)
      },
    )
  })
}

export function listMessages(
  dialogId: string,
  { limit, skip }: { limit?: number; skip?: number } = {},
): Promise<QBListResult<QBMessage>> {
  return new Promise((resolve, reject) => {
    const params = {
      chat_dialog_id: dialogId,
      limit: limit ?? QB_CONFIG.messagesPerPage,
      skip: skip ?? 0,
      sort_desc: 'date_sent',
      mark_as_read: 0,
    }
    console.log('[History] QB.chat.message.list — sending params:', JSON.stringify(params))

    QB.chat.message.list(params, (err: unknown, result: QBListResult<QBMessage>) => {
      if (err) {
        console.error('[History] QB.chat.message.list — failed:', err)
        return reject(err)
      }

      console.log('[History] QB.chat.message.list — received', result.items?.length ?? 0, 'messages')
      resolve(result)
    })
  })
}

export function sendMessage({
  opponentId,
  dialogId,
  body,
}: {
  opponentId: number
  dialogId: string
  body: string
}): string {
  const message = {
    type: 'chat' as const,
    body,
    extension: {
      save_to_history: 1,
      dialog_id: dialogId,
    },
  }
  console.log(
    '[Realtime] QB.chat.send — sending to user ' + opponentId + ': ' + JSON.stringify(message),
  )
  const id = QB.chat.send(opponentId, message)
  console.log('[Realtime] QB.chat.send — sent (QuickBlox does not echo it back)')

  return id
}
