import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'
import Alert from '../components/Alert'
import { api } from '../api'

export default function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api('/register', { method: 'POST', body: { name, email, password } })
      navigate('/login', {
        state: { message: 'Registration successful. Check your e-mail to confirm your address.' },
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <p className="mb-1 text-sm text-gray-500">Start your journey</p>
      <h1 className="mb-6 text-xl font-semibold">Create an account</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <Field id="name" label="Name" icon="bi-person" type="text" required
          value={name} onChange={(e) => setName(e.target.value)} />
        <Field id="email" label="E-mail" icon="bi-envelope" type="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field id="password" label="Password" icon="bi-lock" type="password" required
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" disabled={loading}
          className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>

      <div className="mt-6 text-sm">
        Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
      </div>
    </AuthLayout>
  )
}
