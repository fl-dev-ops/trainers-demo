"use client"

import {
  RoomAudioRenderer,
  SessionProvider,
  useAgent,
  useSession,
  useSessionMessages,
} from '@livekit/components-react'
import { RoomEvent, TokenSource, Track } from 'livekit-client'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Chat, ChevronLeft, HangUp, Mic } from '@/components/Icons.jsx'

/*
 * A TrainerTwin Studio role play, run inside the demo site (Surya's handoff, Dec 2026).
 * POST /api/roleplay/start mints a new Studio call; we join its LiveKit room voice-only.
 * Hanging up, the agent's own "session-ended" message, a dropped room or a closed tab all
 * call /api/roleplay/end, so the Studio saves the transcript and writes the report.
 * Credentials are never cached: every start is a new call.
 */

type Persona = { slug?: string; name?: string; photoUrl?: string } | null
type Started = {
  sessionId: string
  persona: Persona
  secondsLeft: number | null
  serverUrl: string
  roomName: string
  participantName: string
  participantToken: string
}

function endCall(sessionId: string, beacon = false) {
  const body = JSON.stringify({ sessionId })
  if (beacon && typeof navigator !== 'undefined' && navigator.sendBeacon) {
    navigator.sendBeacon('/api/roleplay/end', body)
    return Promise.resolve()
  }
  return fetch('/api/roleplay/end', { method: 'POST', body, keepalive: true }).then(() => undefined).catch(() => undefined)
}

const FRIENDLY: Record<string, string> = {
  org_credits_out: 'Demo unavailable right now.',
  minutes: 'Demo unavailable right now.',
  not_configured: 'Role plays are not set up on this site yet.',
  rate_limited: 'Too many calls right now. Try again in a minute.',
  not_found: 'This role play is not available.',
}

export default function RoleplayRoom({ roleplayKey, home, coachName }: { roleplayKey: string; home: string; coachName: string | null }) {
  const [phase, setPhase] = useState<'idle' | 'starting' | 'live' | 'ended' | 'error'>('idle')
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [call, setCall] = useState<Started | null>(null)

  async function start() {
    setPhase('starting')
    setError(null)
    try {
      const res = await fetch('/api/roleplay/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: roleplayKey, name: name.trim() || 'Guest' }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(FRIENDLY[data?.code] ?? data?.error ?? 'Could not start the role play.')
      setCall(data as Started)
      setPhase('live')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start the role play.')
      setPhase('error')
    }
  }

  if (phase === 'live' && call) {
    return <LiveCall call={call} home={home} onEnded={() => setPhase('ended')} />
  }

  return (
    <section>
      <div className="room">
        <div className="room-bar">
          <Link href={home} className="back"><ChevronLeft />Back</Link>
          <span className="rl idle"><i />{phase === 'ended' ? 'Call ended' : phase === 'starting' ? 'Starting…' : 'Ready'}</span>
        </div>
        <div className="rp-start">
          {phase === 'ended' ? (
            <>
              <h1>Role play ended</h1>
              <p>Thanks for practising. The full report is saved in TrainerTwin Studio.</p>
              <div className="row">
                <button type="button" className="btn btn--strong" onClick={() => { setCall(null); setPhase('idle') }}>Start again</button>
                <Link href={home} className="btn">Back{coachName ? ` to ${coachName}` : ''}</Link>
              </div>
            </>
          ) : (
            <>
              <h1>Voice role play</h1>
              <p>You talk, the AI persona answers in character. Allow your microphone when the browser asks. Hang up any time.</p>
              <form
                className="rp-form"
                onSubmit={(e) => { e.preventDefault(); if (phase !== 'starting') void start() }}
              >
                <label htmlFor="rp-name">Your first name (optional)</label>
                <input id="rp-name" type="text" maxLength={80} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Guest" />
                <button type="submit" className="btn btn--strong" disabled={phase === 'starting'}>{phase === 'starting' ? 'Starting…' : 'Start the role play'}</button>
              </form>
              {error && <p className="rp-err" role="alert">{error}</p>}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function LiveCall({ call, home, onEnded }: { call: Started; home: string; onEnded: () => void }) {
  const tokenSource = useMemo(
    () => TokenSource.literal({ serverUrl: call.serverUrl, participantToken: call.participantToken }),
    [call.serverUrl, call.participantToken],
  )
  const session = useSession(tokenSource)
  const { messages } = useSessionMessages(session)
  const agent = useAgent(session)
  const [micOn, setMicOn] = useState(false)
  const [chat, setChat] = useState(true)
  const [left, setLeft] = useState<number | null>(call.secondsLeft)
  const startedRef = useRef(false)
  const endedRef = useRef(false)
  const personaName = call.persona?.name || 'AI persona'

  // One place that closes the call, whoever ended it; safe to reach more than once.
  const finish = useCallback(async (how: 'hangup' | 'agent' | 'dropped') => {
    if (endedRef.current) return
    endedRef.current = true
    await endCall(call.sessionId)
    if (how !== 'dropped') await session.end().catch(() => undefined)
    onEnded()
  }, [call.sessionId, onEnded, session])

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true
    session.start({ tracks: { microphone: { enabled: true }, camera: { enabled: false } } }).catch((e) => {
      console.error('Failed to join the role play:', e)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The agent says {"type":"session-ended"} when the role play reaches its ending; a dropped room ends it too.
  useEffect(() => {
    const room = session.room
    const decoder = new TextDecoder()
    const onData = (payload: Uint8Array) => {
      try {
        if (JSON.parse(decoder.decode(payload))?.type === 'session-ended') void finish('agent')
      } catch { /* not ours */ }
    }
    const onGone = () => { void finish('dropped') }
    room.on(RoomEvent.DataReceived, onData)
    room.on(RoomEvent.Disconnected, onGone)
    return () => {
      room.off(RoomEvent.DataReceived, onData)
      room.off(RoomEvent.Disconnected, onGone)
    }
  }, [finish, session.room])

  // Closing the tab: the beacon still reaches our server so the Studio writes the report.
  useEffect(() => {
    const onHide = () => { if (!endedRef.current) { endedRef.current = true; void endCall(call.sessionId, true) } }
    window.addEventListener('pagehide', onHide)
    return () => window.removeEventListener('pagehide', onHide)
  }, [call.sessionId])

  useEffect(() => {
    const room = session.room
    const sync = () => {
      const mic = room.localParticipant.getTrackPublication(Track.Source.Microphone)
      setMicOn(!!mic && !mic.isMuted)
    }
    sync()
    room.on(RoomEvent.LocalTrackPublished, sync)
    room.on(RoomEvent.TrackMuted, sync)
    room.on(RoomEvent.TrackUnmuted, sync)
    return () => {
      room.off(RoomEvent.LocalTrackPublished, sync)
      room.off(RoomEvent.TrackMuted, sync)
      room.off(RoomEvent.TrackUnmuted, sync)
    }
  }, [session.room])

  // Counts down the Studio's call limit once the room connects.
  useEffect(() => {
    if (!session.isConnected || call.secondsLeft == null) return
    const until = Date.now() + call.secondsLeft * 1000
    const t = window.setInterval(() => setLeft(Math.max(0, Math.round((until - Date.now()) / 1000))), 1000)
    return () => window.clearInterval(t)
  }, [session.isConnected, call.secondsLeft])

  const lines = messages.map((m) => ({ id: m.id, who: m.from?.isLocal ? 'You' : personaName, text: m.message }))
  const feedRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight }, [lines.length])

  const speaking = agent.state === 'speaking'
  const status = session.isConnected ? (agent.state === 'connecting' || agent.state === 'initializing' ? 'Waiting for the persona…' : 'Live') : 'Connecting…'
  const clock = left == null ? '' : `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')} left`

  return (
    <SessionProvider session={session}>
      <RoomAudioRenderer room={session.room} />
      <section>
        <div className="room">
          <div className="room-bar">
            <Link href={home} className="back" onClick={() => { void endCall(call.sessionId); endedRef.current = true }}><ChevronLeft />Back</Link>
            <span className={session.isConnected ? 'rl' : 'rl idle'}><i />{status}</span>
            <span className="rclock">{clock}</span>
          </div>
          <div className={'room-grid rp-grid' + (chat ? '' : ' chat-off')}>
            <div className="rtiles">
              <div className={'rtile rp-persona' + (speaking ? ' rp-speaking' : '')} aria-label={personaName}>
                <div className="rtile-slot">
                  {call.persona?.photoUrl
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={call.persona.photoUrl} alt={personaName} />
                    : <span className="cav">{personaName[0]}</span>}
                </div>
                <span className="rname">{personaName} <i /></span>
              </div>
            </div>
            <aside className="rpanel chatp" aria-label="Transcript">
              <div className="chat-h"><span>Transcript</span><span className="cnt">{lines.length}</span></div>
              <div className="feed" aria-live="polite" ref={feedRef}>
                {lines.map((l) => <p key={l.id}><b>{l.who}: </b>{l.text}</p>)}
              </div>
            </aside>
          </div>
          <div className="ctrl" role="toolbar" aria-label="Role play controls">
            <button type="button" className="cb" aria-pressed={micOn} aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'} onClick={() => { session.room.localParticipant.setMicrophoneEnabled(!micOn).catch(() => undefined) }}><Mic /></button>
            <button type="button" className="cb chat" aria-pressed={chat} aria-label={chat ? 'Hide transcript' : 'Show transcript'} onClick={() => setChat(!chat)}><Chat width={1.8} /></button>
            <button type="button" className="cb end" aria-label="End role play" onClick={() => { void finish('hangup') }}><HangUp /></button>
          </div>
        </div>
      </section>
    </SessionProvider>
  )
}
