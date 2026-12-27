import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Toolbar from '../components/Toolbar'
import UsersTable from '../components/UsersTable'
import Alert from '../components/Alert'
import { api } from '../api'

export default function Users() {
  const navigate = useNavigate()
  const [me, setMe] = useState(null)
  const [users, setUsers] = useState([])
  const [selected, setSelected] = useState([])
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)

  async function loadUsers() {
    const data = await api('/users')
    setUsers(data)
    setSelected((prev) => prev.filter((id) => data.some((u) => u.id === id)))
  }

  useEffect(() => {
    api('/me').then(setMe).catch(() => {})
    loadUsers().catch(() => {})
  }, [])

  function toggleOne(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function toggleAll() {
    setSelected(selected.length === users.length ? [] : users.map((u) => u.id))
  }

  async function runAction(url, body) {
    setBusy(true)
    setStatus(null)
    try {
      const data = await api(url, { method: 'POST', body })
      setStatus({ type: 'success', text: data.message })
      await loadUsers()
    } catch (err) {
      setStatus({ type: 'danger', text: err.message })
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    await api('/logout', { method: 'POST' })
    navigate('/login')
  }

  if (!me) return null

  return (
    <div className="min-h-screen">
      <nav className="flex items-center justify-between border-b border-gray-200 px-6 py-3">
        <span className="font-semibold">User Management</span>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-gray-600">{me.email}</span>
          <button onClick={logout}
            className="rounded-md border border-gray-300 px-3 py-1 hover:bg-gray-50">
            Logout
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl p-4 md:p-6">
        <Toolbar
          selectedCount={selected.length}
          busy={busy}
          onBlock={() => runAction('/users/block', { ids: selected })}
          onUnblock={() => runAction('/users/unblock', { ids: selected })}
          onDelete={() => runAction('/users/delete', { ids: selected })}
          onDeleteUnverified={() => runAction('/users/delete-unverified')}
        />

        {status && <Alert variant={status.type}>{status.text}</Alert>}

        <UsersTable
          users={users}
          selected={selected}
          onToggleOne={toggleOne}
          onToggleAll={toggleAll}
        />
      </main>
    </div>
  )
}
