import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = (event) => {
    event.preventDefault()

    setError('')

    // Get saved account
    const savedUser =
      localStorage.getItem('careerMatchUser')

    // Account does not exist
    if (!savedUser) {
      setError(
        'No account found. Please create an account first.'
      )
      return
    }

    let user

    try {
      user = JSON.parse(savedUser)
    } catch (error) {
      setError(
        'Account data is corrupted. Please create your account again.'
      )
      return
    }

    // Check email
    if (
      email.trim().toLowerCase() !==
      user.email.trim().toLowerCase()
    ) {
      setError('Email does not match your account.')
      return
    }

    // Check password
    if (password !== user.password) {
      setError('Incorrect password.')
      return
    }

    // Login successful
    localStorage.setItem(
      'careerMatchLoggedIn',
      'true'
    )

    localStorage.setItem(
      'careerMatchCurrentUser',
      JSON.stringify({
        fullName: user.fullName,
        email: user.email
      })
    )

    setLoading(true)

    // Navigate to dashboard
    setTimeout(() => {
      navigate('/dashboard')
    }, 500)
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Welcome Back</h1>

        <p>
          Login to continue your CareerMatch AI journey.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
            }}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
          />

          {error && (
            <p className="error-message">
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Opening Dashboard...'
              : 'Login'}
          </button>

        </form>

        <p>
          Don't have an account?
        </p>

        <button
          type="button"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </button>

      </div>

    </div>
  )
}

export default Login