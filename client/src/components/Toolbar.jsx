const base = 'inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-50'
const blue = `${base} border-blue-600 text-blue-600 hover:bg-blue-50`
const red = `${base} border-red-600 text-red-600 hover:bg-red-50`

export default function Toolbar({ selectedCount, busy, onBlock, onUnblock, onDelete, onDeleteUnverified }) {
  const noSelection = selectedCount === 0 || busy

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <button className={blue} onClick={onBlock} disabled={noSelection}
        title="Block selected users">
        <i className="bi bi-lock-fill" /> Block
      </button>
      <button className={blue} onClick={onUnblock} disabled={noSelection}
        title="Unblock selected users" aria-label="Unblock">
        <i className="bi bi-unlock-fill" />
      </button>
      <button className={red} onClick={onDelete} disabled={noSelection}
        title="Delete selected users" aria-label="Delete">
        <i className="bi bi-trash-fill" />
      </button>
      <button className={red} onClick={onDeleteUnverified} disabled={busy}
        title="Delete all unverified users" aria-label="Delete unverified">
        <i className="bi bi-person-x-fill" />
      </button>
    </div>
  )
}
