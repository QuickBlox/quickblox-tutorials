import React from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './styles/App.css'

const container = document.getElementById('root')
if (!container) throw new Error('#root element missing in index.html')

createRoot(container).render(<App />)
