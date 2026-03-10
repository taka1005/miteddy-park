import { Suspense } from 'react'
import PlayClient from './PlayClient'

export async function generateStaticParams() {
  // Pre-render common room IDs to avoid 404s on static hosting.
  return [
    { roomId: 'default' },
    { roomId: 'swings-1' },
    { roomId: 'swings-2' },
    { roomId: 'swings-3' },
    { roomId: 'swings-4' }
  ]
}

export const dynamic = 'force-static'

export default async function PlayPage({ params }) {
  const { roomId } = await params
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-950 flex items-center justify-center">
          <div className="text-white text-2xl animate-pulse">🌳 Loading park...</div>
        </div>
      }
    >
      <PlayClient roomId={roomId} />
    </Suspense>
  )
}
