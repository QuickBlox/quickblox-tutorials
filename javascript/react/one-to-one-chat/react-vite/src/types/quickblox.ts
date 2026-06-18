// Thin app-level types mirroring what QB.* returns at runtime.

export interface QBUser {
  id: number
  login: string
}

export interface QBSession {
  id: number
  token: string
  user_id: number
  created_at: string
  updated_at: string
}

export interface QBDialog {
  _id: string
  type: 1 | 2 | 3
  name: string
  user_id: number
  occupants_ids: number[]
  last_message?: string
  last_message_date_sent?: number
  updated_at: string
}

export interface QBMessage {
  _id?: string
  id?: string
  chat_dialog_id: string
  dialog_id?: string
  message: string
  body?: string
  sender_id: number
  recipient_id?: number | null
  date_sent: number
  extension?: Record<string, unknown>
}

export interface QBListResult<T> {
  items: T[]
  total_entries?: number
  limit?: number
  skip?: number
}

// Message as carried through React state.
export interface AppMessage {
  id: string
  dialogId: string
  senderId: number
  body: string
  dateSent: number
  isOwn: boolean
}
