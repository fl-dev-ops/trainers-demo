// Ends a Studio role-play call so the transcript, charge and report are saved. Safe to call twice.
const API = 'https://dash.trainertwin.com/api/v1'

export async function POST(request: Request) {
  const key = process.env.TRAINERTWIN_API_KEY
  if (!key) return Response.json({ error: 'not configured' }, { status: 503 })
  // sendBeacon posts text/plain, so read the body as text and parse it ourselves.
  const raw = await request.text().catch(() => '')
  let sessionId: unknown = null
  try { sessionId = JSON.parse(raw)?.sessionId } catch { /* bad body */ }
  if (typeof sessionId !== 'string' || !/^[A-Za-z0-9_-]{8,64}$/.test(sessionId)) {
    return Response.json({ error: 'Bad session id.' }, { status: 400 })
  }
  const res = await fetch(`${API}/sessions/${encodeURIComponent(sessionId)}/end`, {
    method: 'POST',
    headers: { 'x-api-key': key },
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  console.info(`[EXT-API:studio-sessions] event=end status=${res.status}`)
  return Response.json(data, { status: res.status })
}
