import { formatDistanceToNow } from 'date-fns'

export default function UsersTable({ users, selected, onToggleOne, onToggleAll }) {
  const allSelected = users.length > 0 && selected.length === users.length
  const someSelected = selected.length > 0 && !allSelected

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 text-gray-700">
          <tr>
            <th className="w-10 px-3 py-2">
              <input
                type="checkbox"
                className="h-4 w-4 accent-blue-600"
                title={allSelected ? 'Deselect all' : 'Select all'}
                checked={allSelected}
                ref={(el) => { if (el) el.indeterminate = someSelected }}
                onChange={onToggleAll}
              />
            </th>
            <th className="px-3 py-2 font-semibold">Name</th>
            <th className="px-3 py-2 font-semibold">Email</th>
            <th className="px-3 py-2 font-semibold">Status</th>
            <th className="px-3 py-2 font-semibold">Last seen</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const isSelected = selected.includes(u.id)
            const isBlocked = u.status === 'blocked'
            return (
              <tr key={u.id} className={`border-b border-gray-100 ${isSelected ? 'bg-blue-50' : ''}`}>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-blue-600"
                    checked={isSelected}
                    onChange={() => onToggleOne(u.id)}
                  />
                </td>
                <td className={`px-3 py-2 ${isBlocked ? 'text-gray-400 line-through' : ''}`}>{u.name}</td>
                <td className={`px-3 py-2 ${isBlocked ? 'text-gray-400' : 'text-gray-600'}`}>{u.email}</td>
                <td className="px-3 py-2 capitalize">{u.status}</td>
                <td className="whitespace-nowrap px-3 py-2"
                  title={u.last_login ? new Date(u.last_login).toLocaleString() : ''}>
                  {u.last_login
                    ? formatDistanceToNow(new Date(u.last_login), { addSuffix: true })
                    : 'Never'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
