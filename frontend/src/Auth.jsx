
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

const API_URL = 'http://127.0.0.1:8000/api/auth'

function Auth({ mode }) {
  const isLogin = mode === 'login'
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setNotice('')
    setLoading(true)

    try {
      let response

      if (isLogin) {
        const username = email.trim().toLowerCase().split('@')[0]

        response = await fetch(`${API_URL}/login/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            password,
          }),
        })
      } else {
        const username = email.trim().toLowerCase().split('@')[0]

        response = await fetch(`${API_URL}/register/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            email: email.trim(),
            password,
          }),
        })
      }

      const data = await response.json()

      if (!response.ok) {
        const errorMessage = Object.entries(data)
          .map(([key, value]) => {
            return `${key}: ${Array.isArray(value) ? value.join(', ') : value}`
          })
          .join(' | ')

        throw new Error(errorMessage || 'Something went wrong.')
      }

      if (isLogin) {
        localStorage.setItem('accessToken', data.access)
        localStorage.setItem('refreshToken', data.refresh)

        setNotice('Login successful! Welcome to SkillTrack.')

        navigate('/dashboard')
      } else {
        setNotice('Account created successfully! Please log in.')

        setTimeout(() => {
          navigate('/login')
        }, 1200)
      }
    } catch (error) {
      setNotice(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration decoration-one"></div>
      <div className="auth-decoration decoration-two"></div>

      <Link to="/" className="auth-logo">
        <span className="logo-icon">S</span>
        SkillTrack<span className="logo-dot">.</span>
      </Link>

      <div className="auth-card">
        <div className="auth-symbol">{isLogin ? '👋' : '🚀'}</div>

        <span className="section-label">
          {isLogin ? 'WELCOME BACK' : 'START YOUR JOURNEY'}
        </span>

        <h1>{isLogin ? 'Welcome back!' : 'Create your account'}</h1>

        <p className="auth-subtitle">
          {isLogin
            ? 'Continue where you left off and keep learning.'
            : 'Join SkillTrack and start building your future.'}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          {isLogin && (
            <div className="forgot-password">
              <a href="#forgot">Forgot password?</a>
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Log in to SkillTrack →'
                : 'Create account →'}
          </button>
        </form>

        {notice && <div className="auth-notice">{notice}</div>}

        <div className="auth-switch">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Sign up' : 'Log in'}
          </Link>
        </div>

        <Link to="/" className="back-home">← Back to home</Link>
      </div>

      <p className="auth-footer">
        Learn at your pace. Grow with purpose. © 2026 SkillTrack
      </p>
    </div>
  )
}

export default Auth
