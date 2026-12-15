"use client"

import {
  RoomAudioRenderer,
  SessionProvider,
  useAgent,
  useSession,
  useSessionMessages,
  VideoTrack,
} from '@livekit/components-react'
import { RoomEvent, TokenSource, Track } from 'livekit-client'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Chat, ChevronLeft, Close, HangUp, Mic, VideoCam } from '@/components/Icons.jsx'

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

export default function RoleplayRoom({ roleplayKey, home, coachName, title }: { roleplayKey: string; home: string; coachName: string | null; title: string }) {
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
    return <LiveCall call={call} home={home} title={title} onEnded={() => setPhase('ended')} />
  }

  return (
    <section className="rpx">
      <TopBar home={home} title={title} />
      <div className="rpx-stage rpx-stage--center">
        <div className="rpx-card">
          {phase === 'ended' ? (
            <>
              <h1>Role play ended</h1>
              <p>Thanks for practising. The full report is saved in TrainerTwin Studio.</p>
              <div className="row">
                <button type="button" className="rpx-btn rpx-btn--dark" onClick={() => { setCall(null); setPhase('idle') }}>Start again</button>
                <Link href={home} className="rpx-btn">Back{coachName ? ` to ${coachName}` : ''}</Link>
              </div>
            </>
          ) : (
            <>
              <h1>Voice role play</h1>
              <p>You talk, the AI persona answers in character. Allow your microphone when the browser asks. Hang up any time.</p>
              <form className="rpx-form" onSubmit={(e) => { e.preventDefault(); if (phase !== 'starting') void start() }}>
                <label htmlFor="rp-name">Your first name (optional)</label>
                <input id="rp-name" type="text" maxLength={80} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Guest" />
                <button type="submit" className="rpx-btn rpx-btn--dark" disabled={phase === 'starting'}>{phase === 'starting' ? 'Starting…' : 'Start the role play'}</button>
              </form>
              {error && <p className="rpx-err" role="alert">{error}</p>}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function TopBar({ home, title, onBack }: { home: string; title: string; onBack?: () => void }) {
  return (
    <div className="rpx-top">
      <Link href={home} className="rpx-back" onClick={onBack}><ChevronLeft />Back</Link>
      <h1 className="rpx-title">{title}</h1>
      <span />
    </div>
  )
}

const STATE_LABEL: Record<string, string> = {
  connecting: 'Connecting',
  initializing: 'Joining',
  listening: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking',
}

function hms(s: number) {
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':')
}

function LiveCall({ call, home, title, onEnded }: { call: Started; home: string; title: string; onEnded: () => void }) {
  const tokenSource = useMemo(
    () => TokenSource.literal({ serverUrl: call.serverUrl, participantToken: call.participantToken }),
    [call.serverUrl, call.participantToken],
  )
  const session = useSession(tokenSource)
  const { messages, send } = useSessionMessages(session)
  const agent = useAgent(session)
  const [micOn, setMicOn] = useState(false)
  const [camOn, setCamOn] = useState(false)
  const [chat, setChat] = useState(true)
  const [draft, setDraft] = useState('')
  const [elapsed, setElapsed] = useState(0)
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

  // The local track publications are the source of truth for the camera and mic buttons.
  useEffect(() => {
    const room = session.room
    const sync = () => {
      const mic = room.localParticipant.getTrackPublication(Track.Source.Microphone)
      const cam = room.localParticipant.getTrackPublication(Track.Source.Camera)
      setMicOn(!!mic && !mic.isMuted)
      setCamOn(!!cam && !cam.isMuted)
    }
    sync()
    room.on(RoomEvent.LocalTrackPublished, sync)
    room.on(RoomEvent.LocalTrackUnpublished, sync)
    room.on(RoomEvent.TrackMuted, sync)
    room.on(RoomEvent.TrackUnmuted, sync)
    return () => {
      room.off(RoomEvent.LocalTrackPublished, sync)
      room.off(RoomEvent.LocalTrackUnpublished, sync)
      room.off(RoomEvent.TrackMuted, sync)
      room.off(RoomEvent.TrackUnmuted, sync)
    }
  }, [session.room])

  // Call clock: time on the call since the room connected. The Studio's limit is shown beside it.
  useEffect(() => {
    if (!session.isConnected) return
    const since = Date.now()
    const t = window.setInterval(() => setElapsed(Math.round((Date.now() - since) / 1000)), 1000)
    return () => window.clearInterval(t)
  }, [session.isConnected])
  const left = call.secondsLeft == null ? null : Math.max(0, call.secondsLeft - elapsed)

  const lines = messages.map((m) => ({ id: m.id, mine: !!m.from?.isLocal, text: m.message }))
  const feedRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight }, [lines.length, agent.state])

  function submit(e: FormEvent) {
    e.preventDefault()
    const text = draft.trim()
    if (!session.isConnected || !text) return
    send(text).catch((err) => console.error('Failed to send message:', err))
    setDraft('')
  }

  const state = session.isConnected ? agent.state : 'connecting'
  const stateLabel = STATE_LABEL[state] ?? 'Connecting'
  const thinking = state === 'thinking'
  const youName = call.participantName && call.participantName !== 'Guest' ? call.participantName : 'You'

  return (
    <SessionProvider session={session}>
      <RoomAudioRenderer room={session.room} />
      <section className="rpx">
        <TopBar home={home} title={title} onBack={() => { endedRef.current = true; void endCall(call.sessionId) }} />
        <div className={'rpx-main' + (chat ? '' : ' chat-off')}>
          <div className="rpx-stage">
            <div className="rpx-tiles">
              <div className={'rpx-tile' + (state === 'speaking' ? ' is-speaking' : '')} aria-label={personaName}>
                {call.persona?.photoUrl
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={call.persona.photoUrl} alt="" />
                  : <span className="rpx-av">{personaName[0]}</span>}
                <span className={'rpx-pill rpx-state is-' + state}><i />{stateLabel}</span>
                <span className="rpx-pill rpx-name">{personaName}</span>
              </div>
              <div className="rpx-tile rpx-tile--you" aria-label="Your camera">
                {camOn && session.local.cameraTrack
                  ? <VideoTrack trackRef={session.local.cameraTrack} />
                  : <span className="rpx-av">{youName[0].toUpperCase()}</span>}
                {!micOn && <span className="rpx-pill rpx-state is-muted"><i />Muted</span>}
                <span className="rpx-pill rpx-name">You</span>
              </div>
            </div>
          </div>
          {chat && (
            <aside className="rpx-chat" aria-label="Chat">
              <div className="rpx-chat-h">
                <h2>Chat</h2>
                <button type="button" className="rpx-x" aria-label="Close chat" onClick={() => setChat(false)}><Close /></button>
              </div>
              <div className="rpx-feed" aria-live="polite" ref={feedRef}>
                {lines.length === 0 && !thinking && (
                  <div className="rpx-empty">
                    <strong>Conversation</strong>
                    <span>Spoken dialogue and messages will appear here in real time.</span>
                  </div>
                )}
                {lines.map((l) => (
                  <div key={l.id} className={'rpx-msg' + (l.mine ? ' is-mine' : '')}>
                    <span className="who">{l.mine ? 'You' : personaName}</span>
                    <p>{l.text}</p>
                  </div>
                ))}
                {thinking && <div className="rpx-thinking"><span className="dots"><i /><i /><i /></span>Thinking…</div>}
              </div>
              <form className="rpx-in" onSubmit={submit}>
                <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} disabled={!session.isConnected} placeholder={`Message ${personaName}…`} aria-label={`Message ${personaName}`} />
                <button type="submit" aria-label="Send" disabled={!session.isConnected || !draft.trim()}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                </button>
              </form>
            </aside>
          )}
        </div>
        <div className="rpx-bar" role="toolbar" aria-label="Role play controls">
          <span className="rpx-clock">
            {hms(elapsed)}
            {left != null && <small>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} left</small>}
          </span>
          <div className="rpx-ctrls">
            <button type="button" className="rpx-cb" aria-pressed={camOn} aria-label={camOn ? 'Turn camera off' : 'Turn camera on'} onClick={() => { session.room.localParticipant.setCameraEnabled(!camOn).catch(() => undefined) }}>
              <VideoCam width={1.8} />{!camOn && <span className="slash" />}
            </button>
            <button type="button" className="rpx-cb" aria-pressed={micOn} aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'} onClick={() => { session.room.localParticipant.setMicrophoneEnabled(!micOn).catch(() => undefined) }}>
              <Mic />{!micOn && <span className="slash" />}
            </button>
            <button type="button" className="rpx-cb" aria-pressed={chat} aria-label={chat ? 'Hide chat' : 'Show chat'} onClick={() => setChat(!chat)}><Chat width={1.8} /></button>
          </div>
          <button type="button" className="rpx-end" onClick={() => { void finish('hangup') }}><HangUp />End</button>
        </div>
      </section>
    </SessionProvider>
  )
}
