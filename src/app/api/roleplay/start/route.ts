import { ROLEPLAYS } from '@/lib/roleplays'

// Starts a TrainerTwin Studio role-play call (Surya's handoff, Dec 2026). The API key stays on the server;
// the browser only gets the LiveKit token for its own call.
const API = 'https://dash.trainertwin.com/api/v1'

export const revalidate = 0

export async function POST(request: Request) {
  const key = process.env.TRAINERTWIN_API_KEY
  if (!key) return Response.json({ error: 'Role plays are not set up on this site yet.', code: 'not_configured' }, { status: 503 })
  const body = await request.json().catch(() => null)
  // Visitors send our own slug; only role plays listed in ROLEPLAYS with a Studio slug can start.
  const studio = typeof body?.key === 'string' ? ROLEPLAYS[body.key]?.studio : null
  if (!studio) return Response.json({ error: 'Unknown role play.', code: 'not_found' }, { status: 404 })
  const name = (typeof body?.name === 'string' && body.name.trim() ? body.name.trim() : 'Guest').slice(0, 80)

  const started = Date.now()
  const res = await fetch(`${API}/sessions`, {
    method: 'POST',
    headers: { 'x-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ scenario: studio, name }),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => null)
  console.info(`[EXT-API:studio-sessions] event=start scenario=${studio} status=${res.status} elapsed_ms=${Date.now() - started}`)
  if (!res.ok || !data?.session) {
    return Response.json({ error: data?.error ?? 'Could not start the role play.', code: data?.code ?? 'upstream' }, { status: res.ok ? 502 : res.status })
  }
  return Response.json(
    {
      sessionId: data.session.id,
      persona: data.session.persona ?? null,
      secondsLeft: data.session.secondsLeft ?? null,
      serverUrl: data.serverUrl,
      roomName: data.roomName,
      participantName: data.participantName,
      participantToken: data.participantToken,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
