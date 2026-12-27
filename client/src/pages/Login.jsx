import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'
import Alert from '../components/Alert'
import { api } from '../api'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const verified = searchParams.get('verified')
  let message = location.state?.message
  if (verified === '1') message = 'Your e-mail has been confirmed.'
  if (verified === '0') message = 'This confirmation link is invalid or has already been used.'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api('/login', { method: 'POST', body: { email, password, remember } })
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <p className="mb-1 text-sm text-gray-500">Start your journey</p>
      <h1 className="mb-6 text-xl font-semibold">Sign In</h1>

      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <Field id="email" label="E-mail" icon="bi-envelope" type="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field id="password" label="Password" icon="bi-lock" type="password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <label className="mb-4 flex items-center gap-2 text-sm">
          <input type="checkbox" id="remember" className="h-4 w-4 accent-blue-600"
            checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Remember me
        </label>

        <button type="submit" disabled={loading}
          className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-sm">
        Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Sign up</Link>
      </div>
    </AuthLayout>
  )
}
