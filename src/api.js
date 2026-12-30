export default async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (body) headers['Content-Type'] = 'application/json'

  const response = await fetch(`/api/v1${path}`, {
    method,
    headers,
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw Object.assign(new Error(response.statusText), { status: response.status })
  }
  return response.json()
}
