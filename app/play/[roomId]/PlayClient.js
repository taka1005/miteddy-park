'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

const PLAY_DURATION = 180   // 3 minutes
const COOLDOWN_DURATION = 30 // 30 seconds
const JUMP_THRESHOLD_RATIO = 0.09 // 9% of video height
const JUMP_DEBOUNCE_MS = 600

const BILINGUAL_WORDS = [
  { en: 'Jump!', ja: 'ジャンプ！' },
  { en: 'Higher!', ja: 'もっと高く！' },
  { en: 'Fly!', ja: '飛んで！' },
  { en: 'Amazing!', ja: 'すごい！' },
  { en: 'Great job!', ja: 'よくできた！' },
  { en: 'Keep going!', ja: '続けて！' },
]

// ─── Skeleton connections (MoveNet keypoint indices) ────────────────────────
const SKELETON = [
  [5, 6], [5, 7], [7, 9], [6, 8], [8, 10],
  [5, 11], [6, 12], [11, 12],
  [11, 13], [13, 15], [12, 14], [14, 16],
]

export default function PlayClient({ roomId }) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const friendName = searchParams.get('friend') || 'Friend'
  const myName = searchParams.get('me') || 'Me'

  // Refs (don't trigger re-render)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const remoteVideoRef = useRef(null)
  const detectorRef = useRef(null)
  const peerRef = useRef(null)
  const connRef = useRef(null)   // DataConnection for score sync
  const streamRef = useRef(null)
  const rafRef = useRef(null)
  const jumpState = useRef({ baselineY: null, isAirborne: false, lastJumpTime: 0 })
  const myScoreRef = useRef(0)   // for sending via data channel

  // State (triggers re-render)
  const [myScore, setMyScore] = useState(0)
  const [friendScore, setFriendScore] = useState(0)
  const [phase, setPhase] = useState('loading')
  const [timeLeft, setTimeLeft] = useState(PLAY_DURATION)
  const [peerConnected, setPeerConnected] = useState(false)
  const [statusMsg, setStatusMsg] = useState('Starting camera…')
  const [wordIdx, setWordIdx] = useState(0)
  const [jumpFlash, setJumpFlash] = useState(false)

  // ─── Draw pose skeleton on canvas ─────────────────────────────────────────
  const drawPose = (pose, ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    if (!pose?.keypoints) return

    ctx.strokeStyle = '#00ff88'
    ctx.lineWidth = 3
    for (const [a, b] of SKELETON) {
      const kpA = pose.keypoints[a]
      const kpB = pose.keypoints[b]
      if (kpA.score > 0.3 && kpB.score > 0.3) {
        ctx.beginPath()
        ctx.moveTo(kpA.x, kpA.y)
        ctx.lineTo(kpB.x, kpB.y)
        ctx.stroke()
      }
    }
    ctx.fillStyle = '#ff6b6b'
    for (const kp of pose.keypoints) {
      if (kp.score > 0.3) {
        ctx.beginPath()
        ctx.arc(kp.x, kp.y, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  // ─── Jump detection ────────────────────────────────────────────────────────
  const detectJump = (pose, videoHeight) => {
    if (!pose?.keypoints) return false
    const lh = pose.keypoints[11]
    const rh = pose.keypoints[12]
    if (lh.score < 0.3 || rh.score < 0.3) return false

    const hipY = (lh.y + rh.y) / 2
    const state = jumpState.current
    const threshold = videoHeight * JUMP_THRESHOLD_RATIO

    if (state.baselineY === null) {
      state.baselineY = hipY
      return false
    }

    if (!state.isAirborne && hipY < state.baselineY - threshold) {
      state.isAirborne = true
    } else if (state.isAirborne && hipY > state.baselineY - threshold * 0.4) {
      state.isAirborne = false
      const now = Date.now()
      if (now - state.lastJumpTime > JUMP_DEBOUNCE_MS) {
        state.lastJumpTime = now
        return true
      }
    }

    // Update baseline only while grounded (EMA)
    if (!state.isAirborne) {
      state.baselineY = state.baselineY * 0.96 + hipY * 0.04
    }
    return false
  }

  // ─── Main detection loop ───────────────────────────────────────────────────
  const runDetection = async () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    const detector = detectorRef.current

    if (!video || !canvas || !detector || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(runDetection)
      return
    }

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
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
          // Send score to peer
          if (connRef.current?.open) {
            connRef.current.send({ type: 'score', score: newScore })
          }
        }
      }
    } catch (_) { /* ignore frame errors */ }

    rafRef.current = requestAnimationFrame(runDetection)
  }

  // ─── Setup camera ──────────────────────────────────────────────────────────
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' },
      audio: true,
    })
    streamRef.current = stream
    // NOTE: video element may not be mounted yet (loading phase), so we don't
    // set srcObject here — a separate useEffect handles it once phase='play'
    return stream
  }

  // ─── Setup PeerJS ──────────────────────────────────────────────────────────
  const setupPeer = async (stream) => {
    const { Peer } = await import('peerjs')

    const myPeerId = `mitpark-${roomId}-${myName.toLowerCase().replace(/\s/g, '')}`
    const friendPeerId = `mitpark-${roomId}-${friendName.toLowerCase().replace(/\s/g, '')}`

    const peer = new Peer(myPeerId)
    peerRef.current = peer

    const handleRemoteStream = (remoteStream) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = remoteStream
        remoteVideoRef.current.play().catch(() => {})
      }
      setPeerConnected(true)
      setStatusMsg('')
    }

    const handleConn = (conn) => {
      connRef.current = conn
      conn.on('data', (data) => {
        if (data.type === 'score') setFriendScore(data.score)
      })
    }

    peer.on('open', () => {
      setStatusMsg(`Waiting for ${friendName} to join…`)

      // Try calling friend; retry if unavailable
      const tryCall = () => {
        if (!peer.destroyed) {
          const call = peer.call(friendPeerId, stream)
          if (call) {
            call.on('stream', handleRemoteStream)
          }
        }
      }
      tryCall()
      // Retry every 8s in case friend hasn't loaded yet
      const retryInterval = setInterval(() => {
        if (peerRef.current?.destroyed || connRef.current) {
          clearInterval(retryInterval)
        } else {
          tryCall()
        }
      }, 8000)
    })

    // Answer incoming calls
    peer.on('call', (call) => {
      call.answer(stream)
      call.on('stream', handleRemoteStream)
    })

    // Accept data connections
    peer.on('connection', handleConn)

    // Open data connection to friend (for score sync)
    peer.on('open', () => {
      const conn = peer.connect(friendPeerId)
      if (conn) {
        conn.on('open', () => { connRef.current = conn })
        conn.on('data', (data) => {
          if (data.type === 'score') setFriendScore(data.score)
        })
      }
    })

    peer.on('error', (err) => {
      if (err.type !== 'peer-unavailable') console.error('PeerJS:', err)
    })
  }

  // ─── Connect camera stream once video element is mounted (phase='play') ────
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
          if (phase === 'play') {
            setPhase('cooldown')
            return COOLDOWN_DURATION
          } else {
            setPhase('done')
            return 0
          }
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
        await tf.ready()  // ensure backend (WebGL/WebGPU/CPU) is initialized
        const pd = await import('@tensorflow-models/pose-detection')
        const detector = await pd.createDetector(
          pd.SupportedModels.MoveNet,
          { modelType: pd.movenet.modelType.SINGLEPOSE_LIGHTNING }
        )
        detectorRef.current = detector
        if (!alive) return

        setStatusMsg(`Connecting to ${friendName}…`)
        await setupPeer(stream)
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
      streamRef.current?.getTracks().forEach((t) => t.stop())
      peerRef.current?.destroy()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  // ─── Done screen ──────────────────────────────────────────────────────────
  if (phase === 'done') {
    const calories = Math.round(myScore * 0.5)
    const words = Math.min(BILINGUAL_WORDS.length, Math.floor(myScore / 3) + 1)
    return (
      <main className="min-h-screen bg-gradient-to-b from-indigo-950 to-blue-900 flex items-center justify-center px-4">
        <div className="text-center space-y-6 w-full max-w-md">
          <div className="text-8xl animate-bounce">🎉</div>
          <h1 className="text-5xl font-extrabold text-white">Recess Complete!</h1>
          <div className="bg-white/10 rounded-3xl p-6 space-y-4 text-left">
            <div className="flex justify-between text-xl">
              <span className="text-white font-semibold">{myName}</span>
              <span className="text-yellow-300 font-bold">{myScore} jumps 🦘</span>
            </div>
            <div className="flex justify-between text-xl">
              <span className="text-white font-semibold">{friendName}</span>
              <span className="text-blue-300 font-bold">{friendScore} jumps 🦘</span>
            </div>
            <hr className="border-white/20" />
            <div className="flex justify-between text-lg">
              <span className="text-cyan-200">Calories burned</span>
              <span className="text-white font-bold">{calories} kcal 🔥</span>
            </div>
            <div className="flex justify-between text-lg">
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
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-800">
        <div className="text-white font-bold text-xl">🌳 MIT Virtual Park</div>
        <div className={`text-3xl font-mono font-bold ${isCooldown ? 'text-blue-400' : 'text-white'}`}>
          {isCooldown ? '😮 ' : '⏱ '}{fmt(timeLeft)}
        </div>
        <div className={`font-bold text-lg ${isCooldown ? 'text-blue-300' : 'text-yellow-300'}`}>
          {isCooldown ? 'Cool Down 🌬️' : 'Jump to Pop! 🦘'}
        </div>
      </div>

      {/* Split screen */}
      <div className="flex-1 flex gap-2 p-2 min-h-0">

        {/* LEFT — my camera */}
        <div className={`flex-1 relative rounded-2xl overflow-hidden bg-gray-900 transition-all ${jumpFlash ? 'ring-4 ring-yellow-400' : ''}`}>
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            style={{ transform: 'scaleX(-1)' }}
            autoPlay
            muted
            playsInline
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: 'scaleX(-1)' }}
          />

          {/* Jump word */}
          {!isCooldown && (
            <div className="absolute top-4 inset-x-0 text-center pointer-events-none">
              <div className="text-yellow-300 text-3xl font-extrabold drop-shadow-lg">{word.en}</div>
              <div className="text-cyan-200 text-xl drop-shadow-lg">{word.ja}</div>
            </div>
          )}

          {/* Name + score */}
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white px-4 py-2 rounded-xl font-bold text-lg">
            {myName} · {myScore} 🦘
          </div>

          {/* Cooldown overlay */}
          {isCooldown && (
            <div className="absolute inset-0 bg-blue-950/70 flex flex-col items-center justify-center gap-4">
              <div className="text-7xl">😮‍💨</div>
              <div className="text-white text-4xl font-bold">Breathe In…</div>
              <div className="text-blue-200 text-xl">Slow down ☁️</div>
            </div>
          )}
        </div>

        {/* RIGHT — friend's camera */}
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-900">
          <video
            ref={remoteVideoRef}
            className={`w-full h-full object-cover ${peerConnected ? 'block' : 'hidden'}`}
            playsInline
            autoPlay
          />
          {!peerConnected && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
              <div className="text-6xl animate-pulse">📡</div>
              <div className="text-white text-2xl font-bold">
                Waiting for {friendName}…
              </div>
              <div className="text-gray-400 text-sm">{statusMsg}</div>
              <div className="bg-gray-800 rounded-xl px-4 py-2 text-gray-300 text-sm font-mono">
                Room: {roomId}
              </div>
              <div className="text-gray-500 text-xs mt-2">
                Share this room code with {friendName}
              </div>
            </div>
          )}
          {peerConnected && (
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white px-4 py-2 rounded-xl font-bold text-lg">
              {friendName} · {friendScore} 🦘
            </div>
          )}
          {isCooldown && peerConnected && (
            <div className="absolute inset-0 bg-blue-950/70 flex flex-col items-center justify-center gap-4">
              <div className="text-7xl">😮‍💨</div>
              <div className="text-white text-4xl font-bold">Breathe In…</div>
            </div>
          )}
        </div>
      </div>

      {/* Score bar */}
      <div className="flex items-center justify-around px-6 py-3 bg-gray-900 border-t border-gray-800">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-yellow-300">{myScore}</div>
          <div className="text-gray-400 text-xs">Your jumps</div>
        </div>
        <div className="text-gray-500 text-xl font-bold">VS</div>
        <div className="text-center">
          <div className="text-3xl font-extrabold text-blue-300">{friendScore}</div>
          <div className="text-gray-400 text-xs">{friendName}&apos;s jumps</div>
        </div>
      </div>
    </main>
  )
}
