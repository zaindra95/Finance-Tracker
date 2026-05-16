import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { FinanceProvider } from './context/FinanceContext.jsx' // <-- Import ini

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FinanceProvider> {/* <-- Bungkus App pake ini */}
      <App />
    </FinanceProvider>
  </StrictMode>,
)