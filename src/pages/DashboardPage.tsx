import { useState } from 'react'
import { myiamLogoutUrl, myiamRefreshToken } from '@myiam.io/web-sdk/client'

export default function DashboardPage() {
  const [accessToken, setAccessToken] = useState(() => sessionStorage.getItem('access_token'))
  const [refreshToken, setRefreshToken] = useState(() => sessionStorage.getItem('refresh_token'))

  async function handleRefresh() {
    if (!refreshToken) return
    const tokens = await myiamRefreshToken(refreshToken)
    sessionStorage.setItem('access_token', tokens.access_token)
    sessionStorage.setItem('refresh_token', tokens.refresh_token)
    setAccessToken(tokens.access_token)
    setRefreshToken(tokens.refresh_token)
  }

  function handleLogout() {
    sessionStorage.removeItem('access_token')
    sessionStorage.removeItem('refresh_token')
    window.location.href = myiamLogoutUrl(window.location.origin)
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Access Token: {accessToken?.slice(0, 20)}...</p>
      <p>Refresh Token: {refreshToken?.slice(0, 20)}...</p>
      <button onClick={handleRefresh}>Refresh Token</button>
      <button onClick={handleLogout}>Log Out</button>
    </div>
  )
}
