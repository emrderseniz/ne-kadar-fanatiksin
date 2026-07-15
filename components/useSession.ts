'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface SessionData {
  id: string
  started_at: string
  ended_at: string | null
  duration_seconds: number
  points_earned: number
}

export default function useSession() {
  const [session, setSession] = useState<SessionData | null>(null)
  const [duration, setDuration] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const syncCounterRef = useRef(0)

  const startSession = useCallback(async () => {
    try {
      const res = await fetch('/api/sessions', { method: 'POST' })
      if (res.ok) {
        const data = await res.json()
        setSession(data.session)
      }
    } catch (err) {
      console.error('Session start failed:', err)
    }
  }, [])

  const updateSession = useCallback(async (durationSeconds: number, pointsEarned: number, ended = false) => {
    if (!session) return

    try {
      await fetch('/api/sessions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          durationSeconds,
          pointsEarned,
          ended,
        }),
      })
    } catch (err) {
      console.error('Session update failed:', err)
    }
  }, [session])

  const updateDailyStats = useCallback(async (pointsEarned: number, activeSeconds: number) => {
    try {
      await fetch('/api/stats/daily', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pointsEarned, activeSeconds }),
      })
    } catch (err) {
      console.error('Daily stats update failed:', err)
    }
  }, [])

  useEffect(() => {
    startSession()

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [startSession])

  useEffect(() => {
    if (!session) return

    intervalRef.current = setInterval(() => {
      setDuration(prev => {
        const newDuration = prev + 1
        syncCounterRef.current += 1

        if (syncCounterRef.current >= 5) {
          updateSession(newDuration, 0)
          updateDailyStats(0, 5)
          syncCounterRef.current = 0
        }

        return newDuration
      })
    }, 1000)

    const handleBeforeUnload = () => {
      updateSession(duration, 0, true)
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [session, duration, updateSession, updateDailyStats])

  const addPoints = useCallback((points: number) => {
    if (session) {
      updateSession(duration, points)
      updateDailyStats(points, 0)
    }
  }, [session, duration, updateSession, updateDailyStats])

  return { session, duration, addPoints }
}
