'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

const FRIENDS = [
  { name: 'Emma', avatar: '👧', status: 'ready', age: 4 },
  { name: 'Yuki', avatar: '🧒', status: 'ready', age: 5 },
  { name: 'Liam', avatar: '👦', status: 'playing', age: 6 },
  { name: 'Sakura', avatar: '👧', status: 'ready', age: 4 },
  { name: 'Noah', avatar: '🧒', status: 'away', age: 5 },
]

export default function LobbyPage() {
  const [playerName, setPlayerName] = useState('')
  const [time, setTime] = useState('')
  const [friendInput, setFriendInput] = useState('')
  const router = useRouter()

  useEffect(() => {
    const name = localStorage.getItem('playerName') || 'Friend'
    setPlayerName(name)
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  const joinFriend = (friendName) => {
    const names = [playerName, friendName].sort()
    const roomId = names.join('-').toLowerCase().replace(/\s/g, '')
    router.push(`/play/${roomId}?friend=${encodeURIComponent(friendName)}&me=${encodeURIComponent(playerName)}`)
  }

  const handleDirectJoin = () => {
    if (!friendInput.trim()) return
    joinFriend(friendInput.trim())
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-950 via-blue-900 to-cyan-900 p-6">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold text-white">🌳 Virtual Park</h1>
            <p className="text-cyan-200 text-lg mt-1">Hey {playerName}! 👋</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-mono font-bold text-white">{time}</div>
            <div className="text-cyan-300 text-sm">Park Roster · Live</div>
          </div>
        </div>

        {/* Your status card */}
        <div className="bg-yellow-400/20 border border-yellow-400/40 rounded-2xl p-4 flex items-center gap-4">
          <span className="text-5xl">⭐</span>
          <div>
            <div className="text-white font-bold text-xl">{playerName} (You)</div>
            <div className="text-yellow-200 text-sm">Ready to play!</div>
          </div>
          <span className="ml-auto bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full">
            🟢 Online
          </span>
        </div>

        {/* ── Direct join by name ── */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 space-y-3">
          <h2 className="text-white font-bold text-lg">🎮 Play with a friend</h2>
          <p className="text-cyan-300 text-sm">Enter your friend&apos;s name to start a room together</p>
          <div className="flex gap-3">
            <input
              type="text"
              value={friendInput}
              onChange={(e) => setFriendInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDirectJoin()}
              placeholder="Friend's name…"
              className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-800 font-bold text-lg outline-none focus:ring-4 focus:ring-yellow-400"
            />
            <button
              onClick={handleDirectJoin}
              disabled={!friendInput.trim()}
              className="bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 text-gray-900 font-bold px-6 py-3 rounded-xl transition-all transform hover:scale-105 disabled:transform-none"
            >
              Play! 🚀
            </button>
          </div>
        </div>

        {/* Friends list */}
        <div className="space-y-3">
          <h2 className="text-cyan-200 text-sm font-semibold uppercase tracking-wider px-1">
            Friends at the Park
          </h2>
          {FRIENDS.map((friend) => (
            <div
              key={friend.name}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl">{friend.avatar}</span>
                <div>
                  <div className="text-white font-bold text-lg">{friend.name}</div>
                  <div className="text-cyan-300 text-sm">Age {friend.age}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    friend.status === 'ready'
                      ? 'bg-green-500 text-white'
                      : friend.status === 'playing'
                      ? 'bg-amber-500 text-gray-900'
                      : 'bg-gray-600 text-gray-300'
                  }`}
                >
                  {friend.status === 'ready'
                    ? '🟢 Ready'
                    : friend.status === 'playing'
                    ? '🎮 Playing'
                    : '💤 Away'}
                </span>
                {friend.status === 'ready' && (
                  <button
                    onClick={() => joinFriend(friend.name)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-5 py-2 rounded-xl transition-all transform hover:scale-105 active:scale-95"
                  >
                    Join! 🚀
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-white/5 rounded-2xl p-4 text-center text-cyan-300 text-sm">
          🔒 Closed network — Sloan community friends only
        </div>
      </div>
    </main>
  )
}
