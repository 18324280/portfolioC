import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return (
      <div className="app">
        <LoginForm onLogin={handleLogin} />
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <span>Welcome, {user.name}</span>
        <button className="secondary" onClick={handleLogout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}

export default App