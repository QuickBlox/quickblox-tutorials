import { initialChatState, type ChatAction, type ChatState } from './types'

export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'auth/logged-in':
      return { ...state, user: action.user, session: action.session }

    case 'auth/logged-out':
      return initialChatState

    case 'dialog/set':
      return { ...state, dialog: action.dialog }

    case 'messages/set':
      return { ...state, messages: action.messages }

    case 'messages/append':
      // Dedupe by id — guards against double-render if a message arrives
      // both via the listener and a local echo.
      if (state.messages.some((m) => m.id === action.message.id)) return state

      return { ...state, messages: [...state.messages, action.message] }

    default:
      return state
  }
}
