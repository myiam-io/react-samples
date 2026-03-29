import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { myiamHandleCallback } from '@myiam.io/web-sdk/client'

export default function CallbackPage() {
  const navigate = useNavigate()
  const called = useRef(false)

  useEffect(() => {
    if (called.current) return
    called.current = true

    myiamHandleCallback()
      .then((tokens) => {
        sessionStorage.setItem('access_token', tokens.access_token)
        sessionStorage.setItem('refresh_token', tokens.refresh_token)
        navigate('/dashboard')
      })
      .catch(() => navigate('/'))
  }, [navigate])

  return <p>Signing in...</p>
}
