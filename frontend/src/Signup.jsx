import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))

    setError('')
    setSuccess('')
  }

  const handleSignup = (event) => {
    event.preventDefault()

    const fullName = formData.fullName.trim()
    const email = formData.email.trim().toLowerCase()
    const password = formData.password
    const confirmPassword = formData.confirmPassword

    // Validate fields
    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all fields.')
      return
    }

    // Validate password
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    // Create user
    const newUser = {
      fullName,
      email,
      password
    }

    // Save account
    localStorage.setItem(
      'careerMatchUser',
      JSON.stringify(newUser)
    )

    // Clear previous login session
    localStorage.removeItem('careerMatchLoggedIn')
    localStorage.removeItem('careerMatchCurrentUser')

    // Clear old resume data
    sessionStorage.removeItem('resumeSkills')
    sessionStorage.removeItem('resumeAnalysis')
    sessionStorage.removeItem('skillCoverage')

    setSuccess(
      'Account created successfully! Redirecting to login...'
    )

    // Clear form
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: ''
    })

    // Go to login
    setTimeout(() => {
      navigate('/login')
    }, 1500)
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Create Your Account</h1>

        <p>
          Join CareerMatch AI and discover
          your ideal career path.
        </p>

        <form onSubmit={handleSignup}>

          <label>Full Name</label>

          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {error && (
            <p className="error-message">
              ⚠️ {error}
            </p>
          )}

          {success && (
            <p className="success-message">
              ✅ {success}
            </p>
          )}

          <button type="submit">
            Create Account
          </button>

        </form>

        <p>
          Already have an account?
        </p>

        <button
          type="button"
          onClick={() => navigate('/login')}
        >
          Login
        </button>

      </div>

    </div>
  )
}

export default Signup