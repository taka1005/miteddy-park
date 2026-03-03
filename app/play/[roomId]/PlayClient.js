'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { colorForName } from '@/lib/parkColors'

const PLAY_DURATION = 180
const COOLDOWN_DURATION = 30
const JUMP_THRESHOLD_RATIO = 0.09
const JUMP_DEBOUNCE_MS = 600

const BILINGUAL_WORDS = [
  { en: 'Jump!', ja: 'ジャンプ！' },
  { en: 'Higher!', ja: 'もっと高く！' },
  { en: 'Fly!', ja: '飛んで！' },
  { en: 'Amazing!', ja: 'すごい！' },
  { en: 'Great job!', ja: 'よくできた！' },
  { en: 'Keep going!', ja: '続けて！' },
]

const SKELETON = [
  [5, 6], [5, 7], [7, 9], [6, 8], [8, 10],
  [5, 11], [6, 12], [11, 12],
  [11, 13], [13, 15], [12, 14], [14, 16],
]

const COMING_SOON_SPOTS = ['slide', 'sandbox', 'bench']

// ─── Coming Soon screen ───────────────────────────────────────────────────────
function ComingSoonScreen({ spot, onBack }) {
  const INFO = {
    slide:   { emoji: '🛝', label: 'Slide Zone',  msg: 'Breathing exercises coming in v2!' },
    sandbox: { emoji: '🏖️', label: 'Sandbox',     msg: 'Drawing & creativity coming in v2!' },
    bench:   { emoji: '🪑', label: 'Parent Bench', msg: 'Parent monitoring coming in v2!' },
  }
  const { emoji, label, msg } = INFO[spot] || { emoji: '🚧', label: spot, msg: 'Coming soon!' }
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-900 flex items-center justify-center px-4">
      <div className="text-center space-y-8">
        <div className="text-9xl">{emoji}</div>
        <h1 className="text-4xl font-extrabold text-white">{label}</h1>
        <p className="text-yellow-300 text-2xl font-bold">{msg}</p>
        <p className="text-cyan-300 text-sm">The MIT Virtual Park team is building it now.</p>
        <button onClick={onBack} className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-xl px-8 py-4 rounded-2xl transition-all transform hover:scale-105">
          Back to Park 🌳
        </button>
      </div>
    </main>
  )
}

export default function PlayClient({ roomId }) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const myName = searchParams.get('me') || 'Me'
  const myColor = colorForName(myName)

  // Parse spot from roomId (format: "swings-1")
  const dashIdx = roomId.lastIndexOf('-')
  const spot = dashIdx > 0 ? roomId.slice(0, dashIdx) : roomId

  // ─── Refs ──────────────────────────────────────────────────────────────────
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const detectorRef = useRef(null)
  const peerRef = useRef(null)
  const streamRef = useRef(null)
  const rafRef = useRef(null)
  const jumpState = useRef({ baselineY: null, isAirborne: false, lastJumpTime: 0 })
  const myScoreRef = useRef(0)
  const channelRef = useRef(null)

  // Multi-peer refs
  const videoEls = useRef({})           // { peerName: HTMLVideoElement }
  const remoteStreamsRef = useRef(new Map())  // peerName → MediaStream
  const peerConnsRef = useRef(new Map())      // peerName → MediaConnection
  const dataConnsRef = useRef(new Map())      // peerName → DataConnection
  const peerIdToName = useRef({})            // peerId string → display name

  // ─── State ─────────────────────────────────────────────────────────────────
  const [myScore, setMyScore] = useState(0)
  const [remotePeers, setRemotePeers] = useState([])    // [{name, color}]
  const [remoteScores, setRemoteScores] = useState({})  // { name: number }
  const [phase, setPhase] = useState('loading')
  const [timeLeft, setTimeLeft] = useState(PLAY_DURATION)
  const [statusMsg, setStatusMsg] = useState('Starting camera…')
  const [wordIdx, setWordIdx] = useState(0)
  const [jumpFlash, setJumpFlash] = useState(false)

  // ─── Early return for coming soon spots ───────────────────────────────────
  if (COMING_SOON_SPOTS.includes(spot)) {
    return <ComingSoonScreen spot={spot} onBack={() => router.push('/lobby')} />
  }

  // ─── Callback ref factory for remote video elements ───────────────────────
  const setVideoRef = (name) => (el) => {
    if (el) {
      videoEls.current[name] = el
      const stream = remoteStreamsRef.current.get(name)
      if (stream) { el.srcObject = stream; el.play().catch(() => {}) }
    } else {
      delete videoEls.current[name]
    }
  }

  // ─── Handle arriving remote stream ────────────────────────────────────────
  const handleRemoteStream = (name, stream) => {
    remoteStreamsRef.current.set(name, stream)
    const el = videoEls.current[name]
    if (el) { el.srcObject = stream; el.play().catch(() => {}) }
  }

  // ─── Peer disconnected ────────────────────────────────────────────────────
  const handlePeerDisconnect = (name) => {
    peerConnsRef.current.delete(name)
    dataConnsRef.current.delete(name)
    remoteStreamsRef.current.delete(name)
    setRemotePeers(prev => prev.filter(p => p.name !== name))
    setRemoteScores(prev => { const n = { ...prev }; delete n[name]; return n })
  }

  // ─── Draw pose skeleton ───────────────────────────────────────────────────
  const drawPose = (pose, ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    if (!pose?.keypoints) return
    ctx.strokeStyle = '#00ff88'
    ctx.lineWidth = 3
    for (const [a, b] of SKELETON) {
      const kpA = pose.keypoints[a]
      const kpB = pose.keypoints[b]
      if (kpA.score > 0.3 && kpB.score > 0.3) {
        ctx.beginPath(); ctx.moveTo(kpA.x, kpA.y); ctx.lineTo(kpB.x, kpB.y); ctx.stroke()
      }
    }
    ctx.fillStyle = '#ff6b6b'
    for (const kp of pose.keypoints) {
      if (kp.score > 0.3) {
        ctx.beginPath(); ctx.arc(kp.x, kp.y, 5, 0, Math.PI * 2); ctx.fill()
      }
    }
  }

  // ─── Jump detection ───────────────────────────────────────────────────────
  const detectJump = (pose, videoHeight) => {
    if (!pose?.keypoints) return false
    const lh = pose.keypoints[11]
    const rh = pose.keypoints[12]
    if (lh.score < 0.3 || rh.score < 0.3) return false
    const hipY = (lh.y + rh.y) / 2
    const state = jumpState.current
    const threshold = videoHeight * JUMP_THRESHOLD_RATIO
    if (state.baselineY === null) { state.baselineY = hipY; return false }
    if (!state.isAirborne && hipY < state.baselineY - threshold) {
      state.isAirborne = true
    } else if (state.isAirborne && hipY > state.baselineY - threshold * 0.4) {
      state.isAirborne = false
      const now = Date.now()
      if (now - state.lastJumpTime > JUMP_DEBOUNCE_MS) { state.lastJumpTime = now; return true }
    }
    if (!state.isAirborne) state.baselineY = state.baselineY * 0.96 + hipY * 0.04
    return false
  }

  // ─── Broadcast score to all data connections ──────────────────────────────
  const broadcastScore = (score) => {
    for (const conn of dataConnsRef.current.values()) {
      if (conn.open) conn.send({ type: 'score', name: myName, score })
    }
  }

  // ─── Detection loop ───────────────────────────────────────────────────────
  const runDetection = async () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    const detector = detectorRef.current
    if (!video || !canvas || !detector || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(runDetection); return
    }
    canvas.width = video.videoWidth; canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    try {
      const poses = await detector.estimatePoses(video)
      if (poses.length > 0) {
        drawPose(poses[0], ctx, canvas.width, canvas.height)
        if (detectJump(poses[0], canvas.height)) {
          const newScore = myScoreRef.current + 1
          myScoreRef.current = newScore
          setMyScore(newScore)
          setJumpFlash(true)
          setTimeout(() => setJumpFlash(false), 300)
          setWordIdx(Math.floor(Math.random() * BILINGUAL_WORDS.length))
          broadcastScore(newScore)
        }
      }
    } catch (_) { /* ignore frame errors */ }
    rafRef.current = requestAnimationFrame(runDetection)
  }

  // ─── Camera ───────────────────────────────────────────────────────────────
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' },
      audio: true,
    })
    streamRef.current = stream
    return stream
  }

  // ─── Call a specific peer ─────────────────────────────────────────────────
  const callPeer = (peerPresence, stream) => {
    const peer = peerRef.current
    if (!peer || peer.destroyed) return
    const theirPeerId = `mitpark-${roomId}-${peerPresence.name.replace(/\s+/g, '').toLowerCase()}`
    peerIdToName.current[theirPeerId] = peerPresence.name

    const call = peer.call(theirPeerId, stream)
    if (call) {
      call.on('stream', (s) => {
        handleRemoteStream(peerPresence.name, s)
        peerConnsRef.current.set(peerPresence.name, call)
      })
      call.on('close', () => handlePeerDisconnect(peerPresence.name))
    }

    const conn = peer.connect(theirPeerId)
    if (conn) {
      conn.on('open', () => dataConnsRef.current.set(peerPresence.name, conn))
      conn.on('data', (data) => {
        if (data.type === 'score') {
          setRemoteScores(prev => ({ ...prev, [data.name || peerPresence.name]: data.score }))
        }
      })
    }
  }

  // ─── Setup PeerJS (returns myPeerId) ──────────────────────────────────────
  const setupPeer = async (stream) => {
    const { Peer } = await import('peerjs')
    const myPeerId = `mitpark-${roomId}-${myName.replace(/\s+/g, '').toLowerCase()}`

    return new Promise((resolve) => {
      const peer = new Peer(myPeerId)
      peerRef.current = peer

      peer.on('open', () => resolve(myPeerId))

      // Answer incoming video calls
      peer.on('call', (call) => {
        call.answer(stream)
        const callerName = peerIdToName.current[call.peer] || call.peer
        call.on('stream', (s) => {
          handleRemoteStream(callerName, s)
          peerConnsRef.current.set(callerName, call)
        })
        call.on('close', () => handlePeerDisconnect(callerName))
      })

      // Accept data connections for score sync
      peer.on('connection', (conn) => {
        conn.on('data', (data) => {
          if (data.type === 'score') {
            const senderName = peerIdToName.current[conn.peer] || data.name || conn.peer
            setRemoteScores(prev => ({ ...prev, [senderName]: data.score }))
          }
        })
        dataConnsRef.current.set(conn.peer, conn)
      })

      peer.on('error', (err) => {
        if (err.type !== 'peer-unavailable') console.error('PeerJS:', err)
      })
    })
  }

  // ─── Setup Supabase room presence (peer discovery) ────────────────────────
  const setupRoomPresence = async (myPeerId, stream) => {
    const channelName = `park-room-${roomId}`
    const channel = supabase.channel(channelName, {
      config: { presence: { key: myName } },
    })

    const handlePeers = () => {
      const state = channel.presenceState()
      const others = Object.entries(state)
        .filter(([key]) => key !== myName)
        .map(([, arr]) => arr[0])

      // Update peer list for UI
      setRemotePeers(others.map(u => ({ name: u.name, color: u.color })))

      // Register peerIds we know about
      for (const other of others) {
        if (other.peerId) peerIdToName.current[other.peerId] = other.name
      }

      // Connect to new peers
      for (const other of others) {
        if (!peerConnsRef.current.has(other.name)) {
          callPeer(other, stream)
        }
      }
    }

    channel
      .on('presence', { event: 'sync' }, handlePeers)
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        for (const p of newPresences) {
          if (p.name !== myName) {
            if (p.peerId) peerIdToName.current[p.peerId] = p.name
            if (!peerConnsRef.current.has(p.name)) {
              callPeer(p, stream)
            }
            setRemotePeers(prev =>
              prev.find(x => x.name === p.name) ? prev : [...prev, { name: p.name, color: p.color }]
            )
          }
        }
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        for (const p of leftPresences) handlePeerDisconnect(p.name)
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            name: myName,
            color: myColor,
            peerId: myPeerId,
            joinedAt: Date.now(),
          })
        }
      })

    channelRef.current = channel
  }

  // ─── Connect local camera stream once video element mounts ────────────────
  useEffect(() => {
    if (phase === 'play' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch(() => {})
    }
  }, [phase])

  // ─── Timer ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'play' && phase !== 'cooldown') return
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (phase === 'play') { setPhase('cooldown'); return COOLDOWN_DURATION }
          else { setPhase('done'); return 0 }
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [phase])

  // ─── Init on mount ────────────────────────────────────────────────────────
  useEffect(() => {
    let alive = true

    const init = async () => {
      try {
        const stream = await startCamera()
        if (!alive) return

        setStatusMsg('Loading pose detection model…')
        const tf = await import('@tensorflow/tfjs')
        await tf.ready()
        const pd = await import('@tensorflow-models/pose-detection')
        const detector = await pd.createDetector(
          pd.SupportedModels.MoveNet,
          { modelType: pd.movenet.modelType.SINGLEPOSE_LIGHTNING }
        )
        detectorRef.current = detector
        if (!alive) return

        setStatusMsg('Connecting to room…')
        const myPeerId = await setupPeer(stream)
        if (!alive) return

        await setupRoomPresence(myPeerId, stream)
        if (!alive) return

        setPhase('play')
        runDetection()
      } catch (e) {
        console.error('Init failed:', e)
        setStatusMsg('Error: ' + e.message)
      }
    }

    init()

    return () => {
      alive = false
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      streamRef.current?.getTracks().forEach(t => t.stop())
      peerRef.current?.destroy()
      if (channelRef.current) supabase.removeChannel(channelRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  // ─── Done screen ──────────────────────────────────────────────────────────
  if (phase === 'done') {
    const allScores = [
      { name: myName, score: myScore, isMe: true },
      ...remotePeers.map(p => ({ name: p.name, score: remoteScores[p.name] ?? 0, isMe: false })),
    ].sort((a, b) => b.score - a.score)

    const medals = ['🥇', '🥈', '🥉', '4️⃣']
    const myEntry = allScores.find(s => s.isMe)
    const calories = Math.round((myEntry?.score ?? 0) * 0.5)
    const words = Math.min(BILINGUAL_WORDS.length, Math.floor((myEntry?.score ?? 0) / 3) + 1)

    return (
      <main className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-900 flex items-center justify-center px-4">
        <div className="text-center space-y-6 w-full max-w-md">
          <div className="text-8xl animate-bounce">🎉</div>
          <h1 className="text-5xl font-extrabold text-white">Recess Complete!</h1>
          <div className="bg-white/10 rounded-3xl p-6 space-y-3 text-left">
            {allScores.map((entry, i) => (
              <div key={entry.name} className={`flex justify-between text-xl items-center ${entry.isMe ? 'bg-white/10 rounded-xl px-3 py-1' : 'px-3 py-1'}`}>
                <span className="text-white font-semibold">
                  {medals[i] ?? '·'} {entry.name}{entry.isMe ? ' (You)' : ''}
                </span>
                <span className="text-yellow-300 font-bold">{entry.score} 🦘</span>
              </div>
            ))}
            <hr className="border-white/20 my-2" />
            <div className="flex justify-between text-lg px-3">
              <span className="text-cyan-200">Calories burned</span>
              <span className="text-white font-bold">{calories} kcal 🔥</span>
            </div>
            <div className="flex justify-between text-lg px-3">
              <span className="text-cyan-200">Words learned</span>
              <span className="text-white font-bold">{words} words 📚</span>
            </div>
          </div>
          <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 text-green-300 text-lg">
            ✅ Parent notified — great session!
          </div>
          <button
            onClick={() => router.push('/lobby')}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-xl py-4 rounded-2xl transition-all transform hover:scale-105"
          >
            Back to Park 🌳
          </button>
        </div>
      </main>
    )
  }

  // ─── Loading screen ───────────────────────────────────────────────────────
  if (phase === 'loading') {
    return (
      <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-6">
        <div className="text-6xl animate-spin">🌀</div>
        <div className="text-white text-2xl font-semibold animate-pulse">{statusMsg}</div>
        <div className="text-gray-400 text-sm">Room: {roomId}</div>
      </main>
    )
  }

  // ─── Play / Cooldown screen ───────────────────────────────────────────────
  const isCooldown = phase === 'cooldown'
  const word = BILINGUAL_WORDS[wordIdx]

  return (
    <main className="h-screen bg-gray-950 flex flex-col select-none overflow-hidden">

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
        <div className="text-white font-bold">🌳 MIT Virtual Park · {spot}</div>
        <div className={`text-3xl font-mono font-bold ${isCooldown ? 'text-blue-400' : 'text-white'}`}>
          {isCooldown ? '😮 ' : '⏱ '}{fmt(timeLeft)}
        </div>
        <div className={`font-bold text-sm ${isCooldown ? 'text-blue-300' : 'text-yellow-300'}`}>
          {isCooldown ? 'Cool Down 🌬️' : 'Jump! 🦘'}
        </div>
      </div>

      {/* 2×2 Video grid */}
      <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-2 p-2 min-h-0">

        {/* My video — top-left */}
        <div className={`relative rounded-2xl overflow-hidden bg-gray-900 ${jumpFlash ? 'ring-4 ring-yellow-400' : ''}`}>
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            style={{ transform: 'scaleX(-1)' }}
            autoPlay muted playsInline
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: 'scaleX(-1)' }}
          />
          {!isCooldown && (
            <div className="absolute top-3 inset-x-0 text-center pointer-events-none">
              <div className="text-yellow-300 text-2xl font-extrabold drop-shadow-lg">{word.en}</div>
              <div className="text-cyan-200 text-lg drop-shadow-lg">{word.ja}</div>
            </div>
          )}
          <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
            <span className="w-3 h-3 rounded-full inline-block" style={{ background: myColor }} />
            {myName} · {myScore} 🦘
          </div>
          {isCooldown && (
            <div className="absolute inset-0 bg-blue-950/70 flex flex-col items-center justify-center gap-3">
              <div className="text-6xl">😮‍💨</div>
              <div className="text-white text-3xl font-bold">Breathe In…</div>
              <div className="text-blue-200">Slow down ☁️</div>
            </div>
          )}
        </div>

        {/* Remote peer slots (up to 3) */}
        {[0, 1, 2].map((slotIdx) => {
          const peer = remotePeers[slotIdx]
          if (!peer) {
            return (
              <div key={`empty-${slotIdx}`} className="rounded-2xl bg-gray-900/40 border border-white/5 flex flex-col items-center justify-center gap-2">
                <div className="text-4xl opacity-30">👤</div>
                <div className="text-gray-600 text-sm">Waiting for players…</div>
              </div>
            )
          }
          const hasStream = remoteStreamsRef.current.has(peer.name)
          return (
            <div key={peer.name} className="relative rounded-2xl overflow-hidden bg-gray-900">
              <video
                ref={setVideoRef(peer.name)}
                autoPlay playsInline
                className="w-full h-full object-cover"
              />
              {!hasStream && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="text-5xl animate-pulse">📡</div>
                  <div className="text-white font-bold text-sm">Connecting to {peer.name}…</div>
                </div>
              )}
              <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: peer.color }} />
                {peer.name} · {remoteScores[peer.name] ?? 0} 🦘
              </div>
              {isCooldown && (
                <div className="absolute inset-0 bg-blue-950/70 flex flex-col items-center justify-center gap-3">
                  <div className="text-6xl">😮‍💨</div>
                  <div className="text-white text-3xl font-bold">Breathe In…</div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Score bar */}
      <div className="flex items-center justify-around px-4 py-2 bg-gray-900 border-t border-gray-800 gap-3">
        <div className="text-center">
          <div className="text-2xl font-extrabold text-yellow-300">{myScore}</div>
          <div className="text-gray-400 text-xs truncate max-w-[70px]">{myName}</div>
        </div>
        {remotePeers.map(peer => (
          <div key={peer.name} className="text-center">
            <div className="text-2xl font-extrabold" style={{ color: peer.color }}>
              {remoteScores[peer.name] ?? 0}
            </div>
            <div className="text-gray-400 text-xs truncate max-w-[70px]">{peer.name}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
