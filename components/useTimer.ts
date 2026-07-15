'use client'

import { useEffect, useState, useRef, useCallback } from 'react'

interface UseTimerProps {
  teamId: string
}

const STORAGE_KEY = 'fanatik_timer'
const SYNC_INTERVAL = 5

export default function useTimer({ teamId }: UseTimerProps) {
  const [score, setScore] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const syncCounterRef = useRef(0)

  const syncToServer = useCallback(async (increment: number) => {
    if (increment <= 0) return
    try {
      await fetch('/api/score/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamId, scoreIncrement: increment })
      })
    } catch (err) {
      console.error('Score sync failed:', err)
    }
  }, [teamId])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && stored !== 'undefined') {
      try {
        const data = JSON.parse(stored)
        if (data && data.teamId === teamId && data.lastTimestamp) {
          const elapsed = Math.floor((Date.now() - data.lastTimestamp) / 1000)
          if (elapsed > 0 && elapsed < 86400) {
            setScore(elapsed)
            syncToServer(elapsed)
          }
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setIsActive(true)
  }, [teamId, syncToServer])

  useEffect(() => {
    if (!isActive) return

    intervalRef.current = setInterval(() => {
      setScore(prev => {
        const newScore = prev + 1
        syncCounterRef.current += 1

        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          teamId,
          score: newScore,
          lastTimestamp: Date.now()
        }))

        if (syncCounterRef.current >= SYNC_INTERVAL) {
          syncToServer(SYNC_INTERVAL)
          syncCounterRef.current = 0
        }

        return newScore
      })
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isActive, syncToServer])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsActive(false)
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        if (syncCounterRef.current > 0) {
          syncToServer(syncCounterRef.current)
          syncCounterRef.current = 0
        }
      } else {
        setIsActive(true)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [syncToServer])

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (syncCounterRef.current > 0) {
        navigator.sendBeacon('/api/score/update', JSON.stringify({
          teamId,
          scoreIncrement: syncCounterRef.current
        }))
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [teamId])

  return { score, isActive }
}
