import React from 'react'

import { ChatScreen } from './components/ChatScreen'
import { LoginScreen } from './components/LoginScreen'
import { QuickBloxProvider, useQuickBloxContext } from './context/QuickBloxContext'

function Shell() {
  const { state } = useQuickBloxContext()
  return state.user ? <ChatScreen /> : <LoginScreen />
}

export function App() {
  return (
    <QuickBloxProvider>
      <Shell />
    </QuickBloxProvider>
  )
}
