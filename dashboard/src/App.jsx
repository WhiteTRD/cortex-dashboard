import { useState, useCallback } from 'react'
import AuthScreen from './pages/AuthScreen'
import Overview from './pages/Overview'
import ChannelPage from './pages/ChannelPage'

const PASSWORD = 'cortex2026'

export default function App() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('cortex_auth') === '1'
  )
  const [selectedChannel, setSelectedChannel] = useState(null)

  const handleAuth = useCallback((password) => {
    if (password === PASSWORD) {
      sessionStorage.setItem('cortex_auth', '1')
      setAuthed(true)
      return true
    }
    return false
  }, [])

  if (!authed) {
    return <AuthScreen onAuth={handleAuth} />
  }

  if (selectedChannel) {
    return (
      <ChannelPage
        channelId={selectedChannel}
        onBack={() => setSelectedChannel(null)}
      />
    )
  }

  return <Overview onSelectChannel={setSelectedChannel} />
}
