import {
  myiamLoginUrl,
  myiamSignupUrl,
} from '@myiam.io/web-sdk/client'

const CALLBACK_URL = `${window.location.origin}/callback`

export default function HomePage() {
  async function handleLogin() {
    window.location.href = await myiamLoginUrl(CALLBACK_URL)
  }

  async function handleSignup() {
    window.location.href = await myiamSignupUrl(CALLBACK_URL)
  }

  return (
    <div>
      <h1>MyIAM React</h1>
      <button onClick={handleLogin}>Log In</button>
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  )
}
