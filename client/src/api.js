export async function api(url, options = {}) {
  const res = await fetch(`/api${url}`, {
    method: options.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const data = await res.json().catch(() => ({}))

  if (res.status === 401) {
    window.location.href = '/login'
  }

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}
