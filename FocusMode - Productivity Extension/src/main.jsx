import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserProvider } from './context/browser-context.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserProvider>
      <App/>
    </BrowserProvider>
  </StrictMode>,
)
