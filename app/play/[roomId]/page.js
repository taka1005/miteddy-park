import { Suspense } from 'react'
import PlayClient from './PlayClient'

export async function generateStaticParams() {
  // For static export, we need to define at least one valid roomId.
  // In a real app, you might fetch this from a database, or use a placeholder.
  return [{ roomId: 'default' }]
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
