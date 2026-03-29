import { myiamInit } from '@myiam.io/web-sdk/client'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

myiamInit({
  serviceUid: import.meta.env.VITE_SERVICE_UID,
  oauth2ClientId: import.meta.env.VITE_OAUTH2_CLIENT_ID,
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
