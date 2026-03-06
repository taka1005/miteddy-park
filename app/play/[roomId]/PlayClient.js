'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { colorForName } from '@/lib/parkColors'

const GOAL_JUMPS = 20
const JUMP_THRESHOLD_RATIO = 0.06
const JUMP_DEBOUNCE_MS = 400
// CPU jumps on average every ~4 seconds (random 2.5–6s)
const CPU_JUMP_MIN_MS = 2500
const CPU_JUMP_MAX_MS = 6000
const CPU_NAME = 'CPU 🤖'
const CPU_COLOR = '#a855f7'   // purple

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
    slide: { emoji: '🛝', label: 'Slide Zone', msg: 'Breathing exercises coming in v2!' },
    sandbox: { emoji: '🏖️', label: 'Sandbox', msg: 'Drawing & creativity coming in v2!' },
    bench: { emoji: '🪑', label: 'Parent Bench', msg: 'Parent monitoring coming in v2!' },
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

// ─── Race Track ───────────────────────────────────────────────────────────────
function RaceTrack({ entries }) {
  // entries: [{name, score, color}]
  return (
    <div className="px-4 py-2 bg-gray-900 border-b border-gray-800 space-y-1.5">
      <div className="text-white font-bold text-xs mb-1">🏁 Race to {GOAL_JUMPS} jumps!</div>
      {entries.map((p) => {
        const pct = Math.min((p.score / GOAL_JUMPS) * 100, 100)
        return (
          <div key={p.name} className="flex items-center gap-2">
            <span className="text-xs font-bold w-16 truncate" style={{ color: p.color }}>
              {p.name}
            </span>
            <div className="flex-1 relative h-6 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, background: p.color, opacity: 0.3 }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 text-base leading-none transition-all duration-300 ease-out"
                style={{ left: `calc(${pct}% - 12px)` }}
              >
                🦘
              </div>
            </div>
            <span className="text-base">🏁</span>
            <span className="text-xs font-mono w-10 text-right" style={{ color: p.color }}>
              {p.score}/{GOAL_JUMPS}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ─── CPU Panel ────────────────────────────────────────────────────────────────
function CpuPanel({ score }) {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-gray-900 flex flex-col items-center justify-center gap-3">
      <div className="text-6xl animate-bounce">🤖</div>
      <div className="text-white font-bold text-lg">{CPU_NAME}</div>
      <div className="text-purple-300 text-sm">Calculating…</div>
      <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
        <span className="w-3 h-3 rounded-full inline-block" style={{ background: CPU_COLOR }} />
        {CPU_NAME} · {score} 🦘
      </div>
    </div>
  )
}

// ─── Dark Empty Panel ─────────────────────────────────────────────────────────
function EmptyPanel() {
  return (
    <div className="rounded-2xl bg-gray-950 border border-white/5 flex flex-col items-center justify-center gap-2">
      <div className="text-4xl opacity-20">👤</div>
      <div className="text-gray-700 text-xs">Empty slot</div>
    </div>
  )
}

// ─── Quit Confirm Modal ───────────────────────────────────────────────────────
function QuitModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-6">
      <div className="bg-gray-900 rounded-3xl p-8 text-center space-y-5 max-w-sm w-full border border-gray-700">
        <div className="text-5xl">🚪</div>
        <h2 className="text-white text-2xl font-extrabold">Quit the game?</h2>
        <p className="text-gray-400">Your progress will be lost.</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-2xl bg-gray-700 hover:bg-gray-600 text-white font-bold transition-all"
          >
            Keep playing
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-400 text-white font-bold transition-all"
          >
            Quit 🚪
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PlayClient({ roomId }) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const myName = searchParams.get('me') || 'Me'
  const myColor = colorForName(myName)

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
  const winSentRef = useRef(false)
  const cpuTimerRef = useRef(null)

  const videoEls = useRef({})
  const remoteStreamsRef = useRef(new Map())
  const peerConnsRef = useRef(new Map())
  const dataConnsRef = useRef(new Map())
  const peerIdToName = useRef({})

  // ─── State ─────────────────────────────────────────────────────────────────
  const [myScore, setMyScore] = useState(0)
  const [remotePeers, setRemotePeers] = useState([])
  const [remoteScores, setRemoteScores] = useState({})
  const [cpuScore, setCpuScore] = useState(0)
  const [phase, setPhase] = useState('loading')
  const [winner, setWinner] = useState(null)
  const [statusMsg, setStatusMsg] = useState('Starting camera…')
  const [wordIdx, setWordIdx] = useState(0)
  const [jumpFlash, setJumpFlash] = useState(false)
  const [showQuit, setShowQuit] = useState(false)

  // ─── Early return for coming soon spots ───────────────────────────────────
  if (COMING_SOON_SPOTS.includes(spot)) {
    return <ComingSoonScreen spot={spot} onBack={() => router.push('/lobby')} />
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const handleQuit = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    streamRef.current?.getTracks().forEach(t => t.stop())
    peerRef.current?.destroy()
    if (channelRef.current) supabase.removeChannel(channelRef.current)
    if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current)
    router.push('/lobby')
  }

  const setVideoRef = (name) => (el) => {
    if (el) {
      videoEls.current[name] = el
      const stream = remoteStreamsRef.current.get(name)
      if (stream) { el.srcObject = stream; el.play().catch(() => { }) }
    } else {
      delete videoEls.current[name]
    }
  }

  const handleRemoteStream = (name, stream) => {
    remoteStreamsRef.current.set(name, stream)
    const el = videoEls.current[name]
    if (el) { el.srcObject = stream; el.play().catch(() => { }) }
  }

  const handlePeerDisconnect = (name) => {
    peerConnsRef.current.delete(name)
    dataConnsRef.current.delete(name)
    remoteStreamsRef.current.delete(name)
    setRemotePeers(prev => prev.filter(p => p.name !== name))
    setRemoteScores(prev => { const n = { ...prev }; delete n[name]; return n })
  }

  // ─── Pose detection ───────────────────────────────────────────────────────
  const drawPose = (pose, ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    if (!pose?.keypoints) return
    ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 3
    for (const [a, b] of SKELETON) {
      const kpA = pose.keypoints[a], kpB = pose.keypoints[b]
      if (kpA.score > 0.3 && kpB.score > 0.3) {
        ctx.beginPath(); ctx.moveTo(kpA.x, kpA.y); ctx.lineTo(kpB.x, kpB.y); ctx.stroke()
      }
    }
    ctx.fillStyle = '#ff6b6b'
    for (const kp of pose.keypoints) {
      if (kp.score > 0.3) { ctx.beginPath(); ctx.arc(kp.x, kp.y, 5, 0, Math.PI * 2); ctx.fill() }
    }
  }

  const detectJump = (pose, videoHeight) => {
    if (!pose?.keypoints) return false
    const lh = pose.keypoints[11], rh = pose.keypoints[12]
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

  const broadcast = (msg) => {
    for (const conn of dataConnsRef.current.values()) {
      if (conn.open) conn.send(msg)
    }
  }

  const runDetection = async () => {
    const video = videoRef.current, canvas = canvasRef.current, detector = detectorRef.current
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
          broadcast({ type: 'score', name: myName, score: newScore })
          if (newScore >= GOAL_JUMPS && !winSentRef.current) {
            winSentRef.current = true
            broadcast({ type: 'win', name: myName })
            setWinner(myName)
            setPhase('done')
            return
          }
        }
      }
    } catch (_) { }
    rafRef.current = requestAnimationFrame(runDetection)
  }

  // ─── CPU auto-jump logic ───────────────────────────────────────────────────
  // Runs only in solo mode (no remote peers). Schedules itself recursively.
  const cpuScoreRef = useRef(0)
  const scheduleCpuJump = useCallback(() => {
    const delay = Math.random() * (CPU_JUMP_MAX_MS - CPU_JUMP_MIN_MS) + CPU_JUMP_MIN_MS
    cpuTimerRef.current = setTimeout(() => {
      cpuScoreRef.current += 1
      const newCpuScore = cpuScoreRef.current
      setCpuScore(newCpuScore)
      if (newCpuScore >= GOAL_JUMPS) {
        setWinner(CPU_NAME)
        setPhase('done')
        return
      }
      scheduleCpuJump() // schedule next jump
    }, delay)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Camera & PeerJS setup ─────────────────────────────────────────────────
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' }, audio: true,
    })
    streamRef.current = stream
    return stream
  }

  const callPeer = (peerPresence, stream) => {
    const peer = peerRef.current
    if (!peer || peer.destroyed) return
    const theirPeerId = `mitpark-${roomId}-${peerPresence.name.replace(/\s+/g, '').toLowerCase()}`
    peerIdToName.current[theirPeerId] = peerPresence.name
    const call = peer.call(theirPeerId, stream)
    if (call) {
      call.on('stream', (s) => { handleRemoteStream(peerPresence.name, s); peerConnsRef.current.set(peerPresence.name, call) })
      call.on('close', () => handlePeerDisconnect(peerPresence.name))
    }
    const conn = peer.connect(theirPeerId)
    if (conn) {
      conn.on('open', () => dataConnsRef.current.set(peerPresence.name, conn))
      conn.on('data', (data) => {
        if (data.type === 'score') setRemoteScores(prev => ({ ...prev, [data.name || peerPresence.name]: data.score }))
        if (data.type === 'win') { setWinner(data.name || peerPresence.name); setPhase('done') }
      })
    }
  }

  const setupPeer = async (stream) => {
    const { Peer } = await import('peerjs')
    const myPeerId = `mitpark-${roomId}-${myName.replace(/\s+/g, '').toLowerCase()}`
    return new Promise((resolve) => {
      const peer = new Peer(myPeerId)
      peerRef.current = peer
      peer.on('open', () => resolve(myPeerId))
      peer.on('call', (call) => {
        call.answer(stream)
        const callerName = peerIdToName.current[call.peer] || call.peer
        call.on('stream', (s) => { handleRemoteStream(callerName, s); peerConnsRef.current.set(callerName, call) })
        call.on('close', () => handlePeerDisconnect(callerName))
      })
      peer.on('connection', (conn) => {
        conn.on('data', (data) => {
          if (data.type === 'score') {
            const name = peerIdToName.current[conn.peer] || data.name || conn.peer
            setRemoteScores(prev => ({ ...prev, [name]: data.score }))
          }
          if (data.type === 'win') { setWinner(data.name); setPhase('done') }
        })
        dataConnsRef.current.set(conn.peer, conn)
      })
      peer.on('error', (err) => { if (err.type !== 'peer-unavailable') console.error('PeerJS:', err) })
    })
  }

  const setupRoomPresence = async (myPeerId, stream) => {
    const channel = supabase.channel(`park-room-${roomId}`, {
      config: { presence: { key: myName } },
    })
    const handlePeers = () => {
      const state = channel.presenceState()
      const others = Object.entries(state).filter(([k]) => k !== myName).map(([, a]) => a[0])
      setRemotePeers(others.map(u => ({ name: u.name, color: u.color })))
      for (const o of others) { if (o.peerId) peerIdToName.current[o.peerId] = o.name }
      for (const o of others) { if (!peerConnsRef.current.has(o.name)) callPeer(o, stream) }
    }
    channel
      .on('presence', { event: 'sync' }, handlePeers)
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        for (const p of newPresences) {
          if (p.name === myName) continue
          if (p.peerId) peerIdToName.current[p.peerId] = p.name
          if (!peerConnsRef.current.has(p.name)) callPeer(p, stream)
          setRemotePeers(prev => prev.find(x => x.name === p.name) ? prev : [...prev, { name: p.name, color: p.color }])
        }
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        for (const p of leftPresences) handlePeerDisconnect(p.name)
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ name: myName, color: myColor, peerId: myPeerId, joinedAt: Date.now() })
        }
      })
    channelRef.current = channel
  }

  // ─── Effects ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase === 'play' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch(() => { })
    }
  }, [phase])

  // Start CPU when playing solo
  useEffect(() => {
    if (phase !== 'play') return
    if (remotePeers.length === 0) {
      // Solo mode: start CPU after 3 seconds (give time for someone to join)
      const warmup = setTimeout(() => {
        if (remotePeers.length === 0) scheduleCpuJump()
      }, 3000)
      return () => {
        clearTimeout(warmup)
        if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current)
      }
    } else {
      // Someone joined — stop CPU
      if (cpuTimerRef.current) { clearTimeout(cpuTimerRef.current); cpuTimerRef.current = null }
    }
  }, [phase, remotePeers.length, scheduleCpuJump])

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
      if (cpuTimerRef.current) clearTimeout(cpuTimerRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Layout helpers ────────────────────────────────────────────────────────
  const isSolo = remotePeers.length === 0
  // Total visible panels including CPU or empty slots
  const totalPlayers = isSolo ? 2 : 1 + remotePeers.length  // me + others (or me + CPU)
  const use2Panel = totalPlayers <= 2
  const use4Panel = !use2Panel

  // Race track entries
  const raceEntries = [
    { name: myName, score: myScore, color: myColor },
    ...(isSolo ? [{ name: CPU_NAME, score: cpuScore, color: CPU_COLOR }] : []),
    ...(!isSolo ? remotePeers.map(p => ({ name: p.name, score: remoteScores[p.name] ?? 0, color: p.color })) : []),
  ]

  const word = BILINGUAL_WORDS[wordIdx]

  // ─── Done screen ──────────────────────────────────────────────────────────
  if (phase === 'done') {
    const allScores = [
      { name: myName, score: myScore, color: myColor, isMe: true },
      ...(isSolo ? [{ name: CPU_NAME, score: cpuScore, color: CPU_COLOR, isMe: false }] : []),
      ...(!isSolo ? remotePeers.map(p => ({ name: p.name, score: remoteScores[p.name] ?? 0, color: p.color, isMe: false })) : []),
    ].sort((a, b) => b.score - a.score)

    const calories = Math.round(myScore * 0.5)
    const words = Math.min(BILINGUAL_WORDS.length, Math.floor(myScore / 3) + 1)
    const iWon = winner === myName

    return (
      <main className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-900 flex items-center justify-center px-4">
        <div className="text-center space-y-6 w-full max-w-md">
          <div className="text-8xl animate-bounce">{iWon ? '🏆' : '😢'}</div>
          <h1 className="text-5xl font-extrabold text-white">
            {iWon ? 'You Win! 🎉' : isSolo ? 'CPU Wins!' : 'You Lose…'}
          </h1>
          {!isSolo && (
            <p className="text-xl text-gray-300">
              {iWon ? 'You reached the goal first!' : `${winner} reached the goal first!`}
            </p>
          )}
          <div className="bg-white/10 rounded-3xl p-6 space-y-3 text-left">
            {allScores.map((entry, i) => {
              const medals = ['🥇', '🥈', '🥉', '4️⃣']
              return (
                <div key={entry.name} className={`flex justify-between text-xl items-center ${entry.isMe ? 'bg-white/10 rounded-xl px-3 py-1' : 'px-3 py-1'}`}>
                  <span className="font-semibold" style={{ color: entry.color }}>
                    {medals[i] ?? '·'} {entry.name}{entry.isMe ? ' (You)' : ''}
                  </span>
                  <span className="text-yellow-300 font-bold">{entry.score} / {GOAL_JUMPS} 🦘</span>
                </div>
              )
            })}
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

  // ─── Play screen ──────────────────────────────────────────────────────────
  return (
    <main className="h-screen bg-gray-950 flex flex-col select-none overflow-hidden">

      {/* Quit modal */}
      {showQuit && <QuitModal onConfirm={handleQuit} onCancel={() => setShowQuit(false)} />}

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-3">
          {/* Quit button */}
          <button
            onClick={() => setShowQuit(true)}
            className="bg-gray-700 hover:bg-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1"
          >
            🚪 Quit
          </button>
          <div className="text-white font-bold hidden sm:block">🌳 MIT Virtual Park · {spot}</div>
        </div>
        <div className="text-yellow-300 font-bold text-sm">Jump to Win! 🦘</div>
      </div>

      {/* Race track */}
      <RaceTrack entries={raceEntries} />

      {/* Video grid — 2-panel or 4-panel */}
      {use2Panel ? (
        // ── 2-panel layout ──
        <div className="flex-1 flex gap-2 p-2 min-h-0">
          {/* My camera */}
          <div className={`flex-1 relative rounded-2xl overflow-hidden bg-gray-900 ${jumpFlash ? 'ring-4 ring-yellow-400' : ''}`}>
            <video ref={videoRef} className="w-full h-full object-cover" style={{ transform: 'scaleX(-1)' }} autoPlay muted playsInline />
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'scaleX(-1)' }} />
            <div className="absolute top-3 inset-x-0 text-center pointer-events-none">
              <div className="text-yellow-300 text-2xl font-extrabold drop-shadow-lg">{word.en}</div>
              <div className="text-cyan-200 text-lg drop-shadow-lg">{word.ja}</div>
            </div>
            <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
              <span className="w-3 h-3 rounded-full inline-block" style={{ background: myColor }} />
              {myName} · {myScore} 🦘
            </div>
          </div>

          {/* CPU or 1 remote peer */}
          {isSolo ? (
            <div className="flex-1">
              <CpuPanel score={cpuScore} />
            </div>
          ) : (
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-900">
              <video ref={setVideoRef(remotePeers[0]?.name)} autoPlay playsInline className="w-full h-full object-cover" />
              {!remoteStreamsRef.current.has(remotePeers[0]?.name) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="text-5xl animate-pulse">📡</div>
                  <div className="text-white font-bold text-sm">Connecting to {remotePeers[0]?.name}…</div>
                </div>
              )}
              <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: remotePeers[0]?.color }} />
                {remotePeers[0]?.name} · {remoteScores[remotePeers[0]?.name] ?? 0} 🦘
              </div>
            </div>
          )}
        </div>
      ) : (
        // ── 4-panel layout ──
        <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-2 p-2 min-h-0">
          {/* My camera */}
          <div className={`relative rounded-2xl overflow-hidden bg-gray-900 ${jumpFlash ? 'ring-4 ring-yellow-400' : ''}`}>
            <video ref={videoRef} className="w-full h-full object-cover" style={{ transform: 'scaleX(-1)' }} autoPlay muted playsInline />
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'scaleX(-1)' }} />
            <div className="absolute top-3 inset-x-0 text-center pointer-events-none">
              <div className="text-yellow-300 text-2xl font-extrabold drop-shadow-lg">{word.en}</div>
              <div className="text-cyan-200 text-lg drop-shadow-lg">{word.ja}</div>
            </div>
            <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
              <span className="w-3 h-3 rounded-full inline-block" style={{ background: myColor }} />
              {myName} · {myScore} 🦘
            </div>
          </div>

          {/* Remote slots 0,1,2 — or dark empty panel */}
          {[0, 1, 2].map((i) => {
            const peer = remotePeers[i]
            if (!peer) return <EmptyPanel key={`empty-${i}`} />
            return (
              <div key={peer.name} className="relative rounded-2xl overflow-hidden bg-gray-900">
                <video ref={setVideoRef(peer.name)} autoPlay playsInline className="w-full h-full object-cover" />
                {!remoteStreamsRef.current.has(peer.name) && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="text-5xl animate-pulse">📡</div>
                    <div className="text-white font-bold text-sm">Connecting to {peer.name}…</div>
                  </div>
                )}
                <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-xl font-bold text-sm flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full inline-block" style={{ background: peer.color }} />
                  {peer.name} · {remoteScores[peer.name] ?? 0} 🦘
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Bottom score bar */}
      <div className="flex items-center justify-around px-4 py-2 bg-gray-900 border-t border-gray-800 gap-3">
        <div className="text-center">
          <div className="text-2xl font-extrabold text-yellow-300">{myScore}</div>
          <div className="text-gray-400 text-xs truncate max-w-[70px]">{myName}</div>
        </div>
        <div className="text-gray-400 text-sm font-bold">→ {GOAL_JUMPS} to Win!</div>
        {isSolo && (
          <div className="text-center">
            <div className="text-2xl font-extrabold" style={{ color: CPU_COLOR }}>{cpuScore}</div>
            <div className="text-gray-400 text-xs">CPU</div>
          </div>
        )}
        {!isSolo && remotePeers.map(peer => (
          <div key={peer.name} className="text-center">
            <div className="text-2xl font-extrabold" style={{ color: peer.color }}>{remoteScores[peer.name] ?? 0}</div>
            <div className="text-gray-400 text-xs truncate max-w-[70px]">{peer.name}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
