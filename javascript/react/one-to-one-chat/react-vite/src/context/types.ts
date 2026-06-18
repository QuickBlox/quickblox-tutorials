import type { AppMessage, QBDialog, QBSession, QBUser } from '../types/quickblox'

export interface ChatState {
  user: QBUser | null
  session: QBSession | null
  // The single private dialog with the opponent (1:1 only).
  dialog: QBDialog | null
  // Messages for the open dialog, chronological (oldest first).
  messages: AppMessage[]
}

export type ChatAction =
  | { type: 'auth/logged-in'; user: QBUser; session: QBSession }
  | { type: 'auth/logged-out' }
  | { type: 'dialog/set'; dialog: QBDialog | null }
  | { type: 'messages/set'; messages: AppMessage[] }
  | { type: 'messages/append'; message: AppMessage }

export const initialChatState: ChatState = {
  user: null,
  session: null,
  dialog: null,
  messages: [],
}
