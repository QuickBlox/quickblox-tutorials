import React, {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react'

import { chatReducer } from './reducer'
import { initialChatState, type ChatAction, type ChatState } from './types'

interface QuickBloxContextValue {
  state: ChatState
  dispatch: Dispatch<ChatAction>
}

const QuickBloxContext = createContext<QuickBloxContextValue | null>(null)

export function QuickBloxProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialChatState)
  const value = useMemo(() => ({ state, dispatch }), [state])

  return (
    <QuickBloxContext.Provider value={value}>
      {children}
    </QuickBloxContext.Provider>
  )
}

export function useQuickBloxContext(): QuickBloxContextValue {
  const ctx = useContext(QuickBloxContext)
  if (!ctx) {
    throw new Error('useQuickBloxContext must be used inside <QuickBloxProvider>')
  }

  return ctx
}
