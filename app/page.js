'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [name, setName] = useState('')
  const router = useRouter()

  const handleStart = () => {
    if (!name.trim()) return
    localStorage.setItem('playerName', name.trim())
    router.push('/lobby')
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-950 via-blue-900 to-cyan-900 flex items-center justify-center px-4">
      <div className="text-center space-y-10 w-full max-w-md">
        {/* Logo */}
        <div className="space-y-3">
          <div className="text-9xl">🌳</div>
          <h1 className="text-5xl font-extrabold text-white tracking-tight">
            MIT Virtual Park
          </h1>
          <p className="text-cyan-200 text-xl">
            Jump, play &amp; sweat with friends!
          </p>
          <p className="text-white/30 text-xs">v1.1-fixed-paths</p>
        </div>

        {/* Name entry card */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 space-y-6 border border-white/20">
          <label className="block text-white text-2xl font-semibold">
            What&apos;s your name?
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            placeholder="Type your name..."
            autoFocus
            className="w-full text-center text-2xl px-6 py-4 rounded-2xl bg-white text-gray-800 font-bold outline-none focus:ring-4 focus:ring-yellow-400 transition-all"
          />
          <button
            onClick={handleStart}
            disabled={!name.trim()}
            className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 text-gray-900 text-2xl font-bold py-4 rounded-2xl transition-all transform hover:scale-105 disabled:cursor-not-allowed disabled:transform-none"
          >
            Enter the Park! 🚀
          </button>
        </div>

        <p className="text-cyan-300 text-sm">
          🔒 Safe & closed — Sloan community only
        </p>
      </div>
    </main>
  )
}
