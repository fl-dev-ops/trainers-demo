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
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Chat, Check, ChevronLeft, HangUp, Mic, VideoCam } from '@/components/Icons.jsx'
import { OLGA_AMA, SCENARIOS } from '@/data.js'
import { getConnectionStorageKey, parseConnectionDetails, type ConnectionDetails } from '@/lib/connection'
import AvatarStage from '@/live/AvatarStage.jsx'
import TranscriptPanel from '@/live/TranscriptPanel.jsx'

type Scenario = (typeof SCENARIOS)[number]
type TrainerRoom = { kind: string; title: string; scenario: string }
type Trainer = { id: string; firstName: string; face: string; portrait?: string; portraitClass?: string; room?: TrainerRoom; starterInRoom?: boolean; participantName?: string }

// Stand-in identity until the app has a signed-in profile to read a real name from.
const PARTICIPANT_NAME = 'User' // default learner label (Lalith, 26 Nov 2026); the mock-interview twins set 'Candidate' in data.js

export default function LiveRoom({ trainer }: { trainer: Trainer }) {
  // useSearchParams needs a boundary so the page can still be prerendered.
  return (
    <Suspense fallback={null}>
      <LiveEntry key={trainer.id} trainer={trainer} />
    </Suspense>
  )
}

/**
 * Mints LiveKit credentials on arrival (sessionStorage cache, else POST
 * /api/connection-details) and mounts the room as soon as they are ready.
 */
function LiveEntry({ trainer }: { trainer: Trainer }) {
  const trainerHome = `/${trainer.id}`
  const storageKey = getConnectionStorageKey(trainer.id)
  const searchParams = useSearchParams()
  const SCENARIO = [...SCENARIOS, OLGA_AMA].find((s) => s.id === searchParams.get('s')) ?? SCENARIOS[0]
  // A conversation starter picked on the welcome page (?q=...), asked once the twin has greeted the user.
  const starter = searchParams.get('q')?.trim() || null
  const [error, setError] = useState<string | null>(null)
  const [connection, setConnection] = useState<ConnectionDetails | null>(null)
  const hasStartedRef = useRef(false)
  // When the trainer's agent takes the starter as its first message, it travels with the room
  // instead of being typed into the chat after the greeting.
  const starterInRoom = Boolean(trainer.starterInRoom && starter)
  // "Ask me anything" on the welcome page (?mode=ama) asks the agent for its AMA opening.
  const ama = Boolean(trainer.starterInRoom && !starter && searchParams.get('mode') === 'ama')
  // "Role play review" (?mode=review) asks the agent for its review opening (the profile needs review_reply in agents.json).
  const review = Boolean(trainer.starterInRoom && !starter && searchParams.get('mode') === 'review')
  const roomScoped = starterInRoom || ama || review
  // How the user talks to the twin: text (chat only), voice (mic, no avatar) or video (the default). Read once.
  const [talk] = useState<'text' | 'voice' | 'video'>(() => {
    const m = searchParams.get('mode')
    return m === 'text' || m === 'voice' ? m : 'video'
  })

  // Connects on mount; the agent addresses the user by this name.
  // The ref guard survives StrictMode's double invoke, so we never mint two rooms.
  useEffect(() => {
    if (hasStartedRef.current) return
    hasStartedRef.current = true

    const cached = roomScoped || talk !== 'video' ? null : parseConnectionDetails(sessionStorage.getItem(storageKey))
    if (cached) {
      setConnection(cached)
      return
    }

    const startedAt = Date.now()
    console.info(`[EXT-API:connection-details] event=start agent_id=${trainer.id}`)
    fetch('/api/connection-details', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: trainer.participantName ?? PARTICIPANT_NAME, profile: trainer.id, ...(starterInRoom ? { starter } : {}), ...(ama ? { opener: 'ama' } : {}), ...(review ? { opener: 'review' } : {}), ...(talk !== 'video' ? { mode: talk } : {}) }),
    })
      .then(async (response) => {
        const payload = await response.json().catch(() => null)
        if (!response.ok) {
          throw new Error(
            typeof payload?.error === 'string'
              ? payload.error
              : `Request failed with status ${response.status}`,
          )
        }
        return payload as ConnectionDetails
      })
      .then((details) => {
        sessionStorage.setItem(storageKey, JSON.stringify(details))
        console.info(`[EXT-API:connection-details] event=end elapsed_ms=${Date.now() - startedAt}`)
        setConnection(details)
      })
      .catch((caught) => {
        console.error(`[EXT-API:connection-details] event=failure elapsed_ms=${Date.now() - startedAt}`, caught)
        setError(caught instanceof Error ? caught.message : 'Could not start the role play.')
      })
  }, [storageKey, trainer.id, starter, starterInRoom, ama, review, roomScoped, talk])

  if (connection) return <RolePlay connection={connection} scenario={SCENARIO} trainer={trainer} starter={starterInRoom ? null : starter} starterInRoom={roomScoped} talk={talk} />

  return (
    <section>
      <div className="room">
        <div className="room-bar">
          <Link href={trainerHome} className="back"><ChevronLeft />Back</Link>
          <span className="rl idle"><i />{error ?? 'Connecting…'}</span>
        </div>
      </div>
    </section>
  )
}

/** The live room: owns the LiveKit session and renders the role play UI. */
function RolePlay({ connection, scenario: SCENARIO, trainer, starter = null, starterInRoom = false, talk = 'video' }: { connection: ConnectionDetails; scenario: Scenario; trainer: Trainer; starter?: string | null; starterInRoom?: boolean; talk?: 'text' | 'voice' | 'video' }) {
  const trainerHome = `/${trainer.id}`
  // Trainers with a fixed room (e.g. Jameel, Prathosh) skip the role-play scenario and cues.
  const fixedRoom = trainer.room
  const storageKey = getConnectionStorageKey(trainer.id)
  const router = useRouter()
  const [chat, setChat] = useState(true)
  // Index of the cue in progress; earlier cues render as done. Advance it from agent events once LiveKit is wired.
  const [activeCue] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [camOn, setCamOn] = useState(false)
  const [micOn, setMicOn] = useState(false)

  const tokenSource = useMemo(
    () =>
      TokenSource.literal({
        serverUrl: connection.serverUrl,
        participantToken: connection.participantToken,
      }),
    [connection.serverUrl, connection.participantToken],
  )
  const session = useSession(tokenSource)
  const { messages, send } = useSessionMessages(session)
  const agent = useAgent(session)
  const hasStartedRef = useRef(false)

  // Join the room exactly once with mic and camera on; the ref survives StrictMode's double invoke.
  useEffect(() => {
    if (hasStartedRef.current) return
    hasStartedRef.current = true
    session
      .start({
        tracks: {
          microphone: { enabled: talk !== 'text' },
          camera: { enabled: talk === 'video' },
        },
      })
      .catch((error) => {
        console.error('Failed to start session:', error)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Dropping out of the room (hang up, agent leaving or a network drop) sends the user back to the welcome screen.
  useEffect(() => {
    const room = session.room
    const handleDisconnected = () => {
      sessionStorage.removeItem(storageKey)
      router.replace(trainerHome)
    }
    room.on(RoomEvent.Disconnected, handleDisconnected)
    return () => {
      room.off(RoomEvent.Disconnected, handleDisconnected)
    }
  }, [router, session.room, storageKey, trainerHome])

  // Formulas the twin wrote ({ id, latex, words }) arrive on their own data topic; the chat typesets them in place
  // of the spoken words (see MathText). Only twins with formulas_to_chat on the agent send them.
  const [formulas, setFormulas] = useState<{ id: string; latex: string; words: string }[]>([])
  useEffect(() => {
    const room = session.room
    const decoder = new TextDecoder()
    const onData = (payload: Uint8Array, _p?: unknown, _k?: unknown, topic?: string) => {
      if (topic !== 'twin-formula') return
      try {
        const f = JSON.parse(decoder.decode(payload))
        if (f?.id && f?.latex && f?.words) setFormulas((all) => (all.some((x) => x.id === f.id) ? all : [...all, f]))
      } catch {
        // not a formula message
      }
    }
    room.on(RoomEvent.DataReceived, onData)
    return () => {
      room.off(RoomEvent.DataReceived, onData)
    }
  }, [session.room])

  // The local track publications are the source of truth for the camera and mic buttons.
  useEffect(() => {
    const room = session.room
    const syncTracks = () => {
      const local = room.localParticipant
      const camera = local.getTrackPublication(Track.Source.Camera)
      const microphone = local.getTrackPublication(Track.Source.Microphone)
      setCamOn(!!camera && !camera.isMuted)
      setMicOn(!!microphone && !microphone.isMuted)
    }
    syncTracks()
    room.on(RoomEvent.LocalTrackPublished, syncTracks)
    room.on(RoomEvent.LocalTrackUnpublished, syncTracks)
    room.on(RoomEvent.TrackMuted, syncTracks)
    room.on(RoomEvent.TrackUnmuted, syncTracks)
    return () => {
      room.off(RoomEvent.LocalTrackPublished, syncTracks)
      room.off(RoomEvent.LocalTrackUnpublished, syncTracks)
      room.off(RoomEvent.TrackMuted, syncTracks)
      room.off(RoomEvent.TrackUnmuted, syncTracks)
    }
  }, [session.room])

  // A starter that went with the room is already the twin's first message: just drop it from
  // the URL so a refresh doesn't ask it again.
  useEffect(() => {
    if (starterInRoom) router.replace(`${trainerHome}/live`)
  }, [router, starterInRoom, trainerHome])

  // Sends the conversation starter once, after the twin's greeting has finished, then drops it
  // from the URL so a refresh doesn't ask it again.
  const starterSentRef = useRef(false)
  useEffect(() => {
    if (!starter || starterSentRef.current) return
    const greeted = messages.some((message) => !message.from?.isLocal)
    if (!greeted || agent.state !== 'listening') return
    starterSentRef.current = true
    send(starter).catch((error) => {
      console.error('Failed to send conversation starter:', error)
    })
    router.replace(`${trainerHome}/live`)
  }, [agent.state, messages, router, send, starter, trainerHome])

  // Counts up from the moment the room connects, formatted mm:ss in the top bar.
  useEffect(() => {
    if (!session.isConnected) return
    const startedAt = Date.now()
    setElapsed(0)
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [session.isConnected])

  // Every transcript and chat message the room delivers renders as one feed line.
  const lines = useMemo(
    () =>
      messages.map((message) => ({
        id: message.id,
        who: message.from?.isLocal ? 'You' : trainer.firstName,
        twin: !message.from?.isLocal,
        text: message.message,
      })),
    [messages, trainer.firstName],
  )

  const status =
    session.isConnected
      ? { className: 'rl', label: 'Live' }
      : agent.state === 'disconnected' || agent.state === 'failed'
        ? { className: 'rl idle', label: 'Not connected' }
        : { className: 'rl idle', label: 'Connecting…' }
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`

  const toggleCamera = useCallback(() => {
    session.room.localParticipant.setCameraEnabled(!camOn).catch((error) => {
      console.error('Failed to toggle camera:', error)
    })
  }, [camOn, session.room])

  const toggleMic = useCallback(() => {
    session.room.localParticipant.setMicrophoneEnabled(!micOn).catch((error) => {
      console.error('Failed to toggle microphone:', error)
    })
  }, [micOn, session.room])

  // Hanging up leaves the room, drops the cached connection and returns to the welcome screen.
  async function leaveToHome() {
    sessionStorage.removeItem(storageKey)
    await session.end()
    router.push(trainerHome)
  }

  return (
    <SessionProvider session={session}>
      {talk !== 'text' && <RoomAudioRenderer room={session.room} />}
      <section>
        <div className="room">
          <div className="room-bar">
            <Link href={trainerHome} className="back"><ChevronLeft />Back</Link>
            <span className={status.className}><i />{status.label}</span>
            <span className="rclock">{clock}</span>
          </div>

          <div className={'room-grid' + (chat ? '' : ' chat-off')}>
            <section className="rpanel scen" aria-labelledby="rpTitle">
              <span className="kind"><Chat />{fixedRoom ? fixedRoom.kind : 'Live role play'}</span>
              <h1 id="rpTitle">{fixedRoom ? fixedRoom.title : SCENARIO.title}</h1>
              {!fixedRoom && <span className="rchip">{SCENARIO.tag}</span>}
              <p className="sc">{fixedRoom ? fixedRoom.scenario : SCENARIO.scenario}</p>
              {!fixedRoom && <div className="cues">
                <p className="rk">Cues</p>
                <ol>
                  {SCENARIO.cues.map((c, i) => (
                    <li key={c} className={i < activeCue ? 'ok' : i === activeCue ? 'now' : undefined}>
                      <span className="d">{i < activeCue ? <Check /> : i + 1}</span><span>{c}</span>
                    </li>
                  ))}
                </ol>
              </div>}
              {!fixedRoom && <button type="button" className="rbtn">Customise my twin</button>}
            </section>

            <div className="rtiles">
              <AvatarStage name={`${trainer.firstName}'s twin`} image={trainer.portrait ?? trainer.face} imageClassName={trainer.portraitClass ?? ''} />
              <div className="rtile" aria-label={(fixedRoom ? (trainer.participantName ?? PARTICIPANT_NAME) : SCENARIO.participant) + ' video'}>
                <div className="rtile-slot" id="participant-video">
                  {session.local.cameraTrack && <VideoTrack trackRef={session.local.cameraTrack} />}
                </div>
                <span className="cav">{fixedRoom ? (trainer.participantName ?? PARTICIPANT_NAME)[0] : SCENARIO.initials}</span>
                <span className="rname">{fixedRoom ? (trainer.participantName ?? PARTICIPANT_NAME) : SCENARIO.participant}</span>
              </div>
            </div>

            <TranscriptPanel lines={lines} formulas={formulas} connected={session.isConnected} onSend={send} />
          </div>

          <div className="ctrl" role="toolbar" aria-label="Role play controls">
            {talk === 'video' && <button type="button" className="cb" aria-pressed={camOn} aria-label={camOn ? 'Turn camera off' : 'Turn camera on'} onClick={toggleCamera}><VideoCam width={1.8} /></button>}
            {talk !== 'text' && <button type="button" className="cb" aria-pressed={micOn} aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'} onClick={toggleMic}><Mic /></button>}
            <button type="button" className="cb chat" aria-pressed={chat} aria-label={chat ? 'Hide chat' : 'Show chat'} onClick={() => setChat(!chat)}><Chat width={1.8} /></button>
            <button type="button" className="cb end" aria-label="End role play" onClick={() => { void leaveToHome() }}><HangUp /></button>
          </div>
        </div>
      </section>
    </SessionProvider>
  )
}
