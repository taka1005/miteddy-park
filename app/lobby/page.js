'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { colorForName } from '@/lib/parkColors'

// ─── Spot definitions ─────────────────────────────────────────────────────────
const SPOTS = [
  { id: 'swings',  emoji: '🪀', label: 'Swings',  svgX: 170, svgY: 155, available: true,  desc: 'Jump game!' },
  { id: 'slide',   emoji: '🛝', label: 'Slide',   svgX: 630, svgY: 155, available: false, desc: 'Coming soon' },
  { id: 'sandbox', emoji: '🏖️', label: 'Sandbox', svgX: 630, svgY: 310, available: false, desc: 'Coming soon' },
  { id: 'bench',   emoji: '🪑', label: 'Bench',   svgX: 170, svgY: 310, available: false, desc: 'Coming soon' },
]

const MAX_PER_ROOM = 4

function avatarOffsets(count) {
  return Array.from({ length: count }, (_, i) => ({
    dx: (i - (count - 1) / 2) * 26,
    dy: 0,
  }))
}

export default function LobbyPage() {
  const router = useRouter()
  const [myName, setMyName] = useState('')
  const [myColor, setMyColor] = useState('#60a5fa')
  const [presenceState, setPresenceState] = useState({})
  const channelRef = useRef(null)
  const myJoinedAt = useRef(Date.now())

  // ─── Join "park" presence channel ─────────────────────────────────────────
  useEffect(() => {
    const name = localStorage.getItem('playerName') || 'Friend'
    const color = colorForName(name)
    setMyName(name)
    setMyColor(color)

    const channel = supabase.channel('park', {
      config: { presence: { key: name } },
    })

    const sync = () => setPresenceState({ ...channel.presenceState() })
    channel
      .on('presence', { event: 'sync' }, sync)
      .on('presence', { event: 'join' }, sync)
      .on('presence', { event: 'leave' }, sync)
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          myJoinedAt.current = Date.now()
          await channel.track({
            name,
            spot: null,
            roomNum: 0,
            color,
            joinedAt: myJoinedAt.current,
          })
        }
      })

    channelRef.current = channel
    return () => { supabase.removeChannel(channel) }
  }, [])

  const allUsers = Object.values(presenceState).flat()

  // ─── Compute room assignment for a spot ──────────────────────────────────
  function assignRoom(spotId) {
    const others = allUsers.filter(u => u.spot === spotId && u.name !== myName)
    const buckets = {}
    for (const u of others) {
      const r = u.roomNum || 1
      if (!buckets[r]) buckets[r] = []
      buckets[r].push(u)
    }
    for (let r = 1; r <= 99; r++) {
      if ((buckets[r]?.length ?? 0) < MAX_PER_ROOM - 1) return r
    }
    return 1
  }

  // ─── Click a spot → assign room → navigate ───────────────────────────────
  const handleSpotClick = async (spot) => {
    if (!spot.available) return
    const assignedRoom = assignRoom(spot.id)

    await channelRef.current.track({
      name: myName,
      spot: spot.id,
      roomNum: assignedRoom,
      color: myColor,
      joinedAt: myJoinedAt.current,
    })

    const roomId = `${spot.id}-${assignedRoom}`
    router.push(
      `/play/${roomId}?me=${encodeURIComponent(myName)}&spot=${spot.id}&roomNum=${assignedRoom}`
    )
  }

  // ─── Spot info helpers ────────────────────────────────────────────────────
  function getSpotRooms(spotId) {
    const rooms = {}
    for (const u of allUsers.filter(u => u.spot === spotId)) {
      const r = u.roomNum || 1
      if (!rooms[r]) rooms[r] = []
      rooms[r].push(u)
    }
    return rooms
  }

  function usersAtSpot(spotId) {
    return spotId === null
      ? allUsers.filter(u => !u.spot)
      : allUsers.filter(u => u.spot === spotId)
  }

  const lobbyUsers = usersAtSpot(null)

  return (
    <main className="min-h-screen p-4" style={{ background: 'linear-gradient(to bottom, #38bdf8, #86efac)' }}>
      <div className="max-w-3xl mx-auto space-y-4">

        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-green-900">🌳 MIT Virtual Park</h1>
            <p className="text-green-800 font-semibold">Hey {myName}! Pick a spot to play.</p>
          </div>
          <div
            className="w-11 h-11 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-extrabold text-sm"
            style={{ background: myColor }}
          >
            {myName.slice(0, 2).toUpperCase()}
          </div>
        </div>

        {/* ── SVG Park Map ─────────────────────────────────────────────────── */}
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-green-700/30">
          <svg viewBox="0 0 800 470" style={{ display: 'block', width: '100%' }}>
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
            </defs>

            {/* Sky */}
            <rect width="800" height="470" fill="url(#skyGrad)" />

            {/* Sun */}
            <circle cx="730" cy="58" r="52" fill="#fde047" opacity="0.25" />
            <circle cx="730" cy="58" r="36" fill="#fde047" />

            {/* Clouds */}
            <ellipse cx="180" cy="65" rx="60" ry="24" fill="white" opacity="0.9" />
            <ellipse cx="220" cy="52" rx="44" ry="20" fill="white" opacity="0.9" />
            <ellipse cx="460" cy="78" rx="52" ry="20" fill="white" opacity="0.85" />
            <ellipse cx="503" cy="65" rx="40" ry="18" fill="white" opacity="0.85" />

            {/* Grass */}
            <rect x="0" y="375" width="800" height="95" fill="url(#grassGrad)" />
            <ellipse cx="400" cy="376" rx="430" ry="22" fill="#4ade80" />

            {/* Dirt path */}
            <ellipse cx="400" cy="400" rx="130" ry="36" fill="#d4a373" opacity="0.5" />
            <ellipse cx="400" cy="405" rx="80" ry="20" fill="#c8996a" opacity="0.35" />

            {/* Trees */}
            {[[62,368],[738,368],[62,205],[738,205],[380,380],[420,380]].map(([cx,cy],i) => (
              <g key={i} transform={`translate(${cx},${cy})`}>
                <rect x="-5" y="-28" width="10" height="28" fill="#92400e" rx="2" />
                <circle r="26" cy="-48" fill="#22c55e" />
                <circle r="20" cx="11" cy="-41" fill="#16a34a" />
                <circle r="19" cx="-10" cy="-42" fill="#15803d" />
              </g>
            ))}

            {/* Fence at bottom edge of map area */}
            {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
              <g key={x}>
                <rect x={x - 3} y="360" width="6" height="22" fill="#92400e" rx="1" />
                <rect x={x - 10} y="364" width="20" height="4" fill="#b45309" rx="1" />
              </g>
            ))}
            <rect x="37" y="362" width="726" height="3" fill="#b45309" rx="1" />

            {/* ── Spot icons & clickable areas ── */}
            {SPOTS.map((spot) => {
              const atSpot = usersAtSpot(spot.id)
              const offs = avatarOffsets(atSpot.length)
              return (
                <g key={spot.id}>
                  {/* Glow ring for available spots */}
                  {spot.available && (
                    <circle
                      cx={spot.svgX}
                      cy={spot.svgY}
                      r="60"
                      fill="white"
                      opacity="0"
                      className="cursor-pointer"
                      onMouseEnter={e => e.currentTarget.setAttribute('opacity', '0.18')}
                      onMouseLeave={e => e.currentTarget.setAttribute('opacity', '0')}
                      onClick={() => handleSpotClick(spot)}
                    />
                  )}

                  {/* Spot ground shadow */}
                  <ellipse cx={spot.svgX} cy={spot.svgY + 38} rx="36" ry="8" fill="black" opacity="0.12" />

                  {/* Emoji */}
                  <text
                    x={spot.svgX}
                    y={spot.svgY + 8}
                    textAnchor="middle"
                    fontSize="54"
                    style={{ cursor: spot.available ? 'pointer' : 'default', opacity: spot.available ? 1 : 0.45 }}
                    onClick={() => handleSpotClick(spot)}
                  >
                    {spot.emoji}
                  </text>

                  {/* Label */}
                  <text x={spot.svgX} y={spot.svgY + 50} textAnchor="middle" fontSize="14" fontWeight="bold" fill={spot.available ? '#14532d' : '#6b7280'}>
                    {spot.label}
                  </text>

                  {/* Coming soon */}
                  {!spot.available && (
                    <text x={spot.svgX} y={spot.svgY + 65} textAnchor="middle" fontSize="11" fill="#d97706">
                      Coming soon
                    </text>
                  )}

                  {/* User count bubble */}
                  {spot.available && atSpot.length > 0 && (
                    <g transform={`translate(${spot.svgX + 28}, ${spot.svgY - 32})`}>
                      <circle r="12" fill="#22c55e" />
                      <text textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="bold" fill="white">
                        {atSpot.length}
                      </text>
                    </g>
                  )}

                  {/* User avatars near this spot */}
                  {atSpot.map((user, idx) => {
                    const off = offs[idx]
                    return (
                      <g key={user.name} transform={`translate(${spot.svgX + off.dx}, ${spot.svgY - 52})`}>
                        <circle r="13" fill={user.color} stroke="white" strokeWidth="2.5" />
                        <text textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="bold" fill="white">
                          {user.name.slice(0, 3)}
                        </text>
                      </g>
                    )
                  })}
                </g>
              )
            })}

            {/* Lobby users (not at a spot) — on the center path */}
            {lobbyUsers.map((user, idx) => {
              const offs = avatarOffsets(lobbyUsers.length)
              const off = offs[idx]
              return (
                <g key={user.name} transform={`translate(${400 + off.dx}, 400)`}>
                  <circle r="13" fill={user.color} stroke="white" strokeWidth="2.5" />
                  <text textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="bold" fill="white">
                    {user.name.slice(0, 3)}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* ── Spot info cards ── */}
        <div className="grid grid-cols-2 gap-3">
          {SPOTS.map((spot) => {
            const rooms = getSpotRooms(spot.id)
            const totalHere = Object.values(rooms).flat().length
            return (
              <div
                key={spot.id}
                onClick={() => handleSpotClick(spot)}
                className="rounded-2xl p-4 space-y-2 border-2 transition-all"
                style={{
                  background: 'rgba(255,255,255,0.72)',
                  backdropFilter: 'blur(8px)',
                  borderColor: spot.available ? '#4ade80' : '#d1d5db',
                  opacity: spot.available ? 1 : 0.6,
                  cursor: spot.available ? 'pointer' : 'default',
                  transform: 'scale(1)',
                  transition: 'transform 0.15s',
                }}
                onMouseEnter={e => { if (spot.available) e.currentTarget.style.transform = 'scale(1.02)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{spot.emoji}</span>
                  <div>
                    <div className="font-extrabold text-gray-800 text-sm">{spot.label}</div>
                    <div className="text-xs text-gray-500">{spot.desc}</div>
                  </div>
                  {spot.available && (
                    <span className="ml-auto text-xs font-bold px-2 py-1 rounded-full" style={{ background: '#dcfce7', color: '#15803d' }}>
                      {totalHere > 0 ? `${totalHere} here` : 'Empty'}
                    </span>
                  )}
                </div>

                {spot.available && Object.entries(rooms).map(([roomNum, players]) => (
                  <div key={roomNum} className="flex items-center gap-2 text-xs">
                    <span className="text-gray-500 font-semibold whitespace-nowrap">Room {roomNum}</span>
                    <div className="flex gap-1 flex-wrap min-w-0">
                      {players.map(p => (
                        <span key={p.name} className="px-2 py-0.5 rounded-full text-white font-bold text-xs" style={{ background: p.color }}>
                          {p.name}
                        </span>
                      ))}
                    </div>
                    <span className="ml-auto text-gray-400 whitespace-nowrap">{players.length}/{MAX_PER_ROOM}</span>
                  </div>
                ))}

                {spot.available && Object.keys(rooms).length === 0 && (
                  <div className="text-xs text-gray-400">Be the first!</div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center text-green-900/50 text-sm pb-2">
          🔒 Closed network — Sloan community only
        </div>
      </div>
    </main>
  )
}
