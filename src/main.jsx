import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/graduate/latin-400.css'
import '@fontsource/zilla-slab/latin-500-italic.css'
import '@fontsource/zilla-slab/latin-600.css'
import '@fontsource/zilla-slab/latin-700.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
