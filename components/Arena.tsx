'use client'

import { useEffect, useState, useRef, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Team {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
}

interface TeamScore {
  id: string
  total_score: number
  active_fans: number
}

interface Particle {
  id: string
  teamKey: string
  logoUrl: string
  color: string
  x: number
  y: number
  targetX: number
  targetY: number
  progress: number
  size: number
}

interface Bubble {
  teamKey: string
  x: number
  y: number
  vx: number
  vy: number
}

type ArenaMode = 'grid' | 'physics' | 'bubble'

export default function Arena({ teams }: { teams: Team[] }) {
  const [mode, setMode] = useState<ArenaMode>('bubble')
  const [scores, setScores] = useState<Record<string, number>>({})
  const [particles, setParticles] = useState<Particle[]>([])
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const arenaRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const prevScoresRef = useRef<Record<string, number>>({})
  const scoresRef = useRef<Record<string, number>>({})
  const supabase = useMemo(() => createClient(), [])

  useEffect(() => {
    scoresRef.current = scores
  }, [scores])

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const res = await fetch('/api/leaderboard')
        if (res.ok) {
          const data: (Team & TeamScore)[] = await res.json()
          const scoreMap: Record<string, number> = {}
          data.forEach(t => { scoreMap[t.key] = t.total_score })
          setScores(scoreMap)
        }
      } catch (err) {
        console.error('Arena fetch error:', err)
      }
    }

    fetchScores()

    const channel = supabase
      .channel('arena-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'team_scores' }, () => {
        fetchScores()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [supabase])

  useEffect(() => {
    const prev = prevScoresRef.current
    const newParticles: Particle[] = []

    teams.forEach(team => {
      const oldScore = prev[team.key] || 0
      const newScore = scores[team.key] || 0
      if (newScore > oldScore && arenaRef.current) {
        const rect = arenaRef.current.getBoundingClientRect()
        const count = Math.min(Math.ceil((newScore - oldScore) / 10), 5)
        for (let i = 0; i < count; i++) {
          newParticles.push({
            id: `${team.key}-${Date.now()}-${i}`,
            teamKey: team.key,
            logoUrl: team.logo_url || '',
            color: team.color || '#666',
            x: Math.random() * rect.width,
            y: rect.height,
            targetX: rect.width / 2,
            targetY: rect.height / 2,
            progress: 0,
            size: 20 + Math.random() * 10,
          })
        }
      }
    })

    if (newParticles.length > 0) {
      setParticles(prev => [...prev, ...newParticles])
    }
    prevScoresRef.current = { ...scores }
  }, [scores, teams])

  useEffect(() => {
    if (particles.length === 0) return

    const interval = setInterval(() => {
      setParticles(prev => {
        const updated = prev.map(p => ({
          ...p,
          progress: p.progress + 0.05,
          x: p.x + (p.targetX - p.x) * 0.08,
          y: p.y + (p.targetY - p.y) * 0.08,
        })).filter(p => p.progress < 1)
        return updated
      })
    }, 30)

    return () => clearInterval(interval)
  }, [particles.length])

  useEffect(() => {
    if (mode !== 'bubble' || !arenaRef.current) return

    const rect = arenaRef.current.getBoundingClientRect()
    const initialBubbles: Bubble[] = teams.map((team) => ({
      teamKey: team.key,
      x: Math.random() * (rect.width - 100),
      y: Math.random() * (rect.height - 100),
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
    }))
    setBubbles(initialBubbles)

    intervalRef.current = setInterval(() => {
      setBubbles(prev => {
        const currentScores = scoresRef.current
        return prev.map(b => {
          let { x, y, vx, vy } = b
          const size = getLogoSize(b.teamKey, currentScores, 'bubble')

          x += vx
          y += vy

          if (x < 0) {
            x = 0
            vx = Math.abs(vx) * 0.8
          }
          if (x > rect.width - size) {
            x = rect.width - size
            vx = -Math.abs(vx) * 0.8
          }
          if (y < 0) {
            y = 0
            vy = Math.abs(vy) * 0.8
          }
          if (y > rect.height - size) {
            y = rect.height - size
            vy = -Math.abs(vy) * 0.8
          }

          prev.forEach(other => {
            if (other.teamKey === b.teamKey) return
            const dx = other.x - x
            const dy = other.y - y
            const dist = Math.sqrt(dx * dx + dy * dy)
            const otherSize = getLogoSize(other.teamKey, currentScores, 'bubble')
            const minDist = (size + otherSize) / 2
            if (dist < minDist && dist > 0) {
              const overlap = minDist - dist
              x -= (dx / dist) * overlap * 0.5
              y -= (dy / dist) * overlap * 0.5
              vx -= (dx / dist) * 1.5
              vy -= (dy / dist) * 1.5
            }
          })

          const speed = Math.sqrt(vx * vx + vy * vy)
          if (speed > 1) {
            vx = (vx / speed) * 1
            vy = (vy / speed) * 1
          }

          return { ...b, x, y, vx, vy }
        })
      })
    }, 33)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [mode, teams])

  const getLogoSize = (teamKey: string, scoresMap: Record<string, number>, currentMode: ArenaMode): number => {
    const score = scoresMap[teamKey] || 0
    const minSize = currentMode === 'grid' ? 30 : 25
    const maxSize = currentMode === 'grid' ? 120 : 150

    if (score === 0) return minSize

    const maxScore = Math.max(...Object.values(scoresMap), 1)
    if (maxScore === 0) return minSize

    const ratio = Math.sqrt(score / maxScore)
    return minSize + ratio * (maxSize - minSize)
  }

  const sortedTeams = useMemo(() => {
    return [...teams].sort((a, b) => (scores[b.key] || 0) - (scores[a.key] || 0))
  }, [teams, scores])

  const renderGrid = () => (
    <div className="flex flex-wrap items-end justify-center gap-4 p-4">
      {sortedTeams.map((team, index) => {
        const size = getLogoSize(team.key, scores, 'grid')
        return (
          <div
            key={team.id}
            className="flex flex-col items-center transition-all duration-700 ease-out"
            style={{ order: index }}
          >
            <div
              className="relative transition-all duration-700 ease-out"
              style={{ width: size, height: size }}
            >
              {team.logo_url ? (
                <img
                  src={team.logo_url}
                  alt={team.name}
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              ) : (
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                  style={{ backgroundColor: team.color || '#666', fontSize: size * 0.3 }}
                >
                  {team.name.charAt(0)}
                </div>
              )}
            </div>
            <p className="text-gray-400 text-xs mt-1 text-center truncate max-w-[80px]">
              {team.name}
            </p>
            <p className="text-white text-xs font-bold tabular-nums">
              {(scores[team.key] || 0).toLocaleString('tr-TR')}
            </p>
          </div>
        )
      })}
    </div>
  )

  const renderPhysics = () => {
    const maxScore = Math.max(...Object.values(scores), 1)
    const topTeam = sortedTeams[0]

    return (
      <div className="relative w-full h-full">
        {teams.map((team) => {
          const size = getLogoSize(team.key, scores, 'physics')
          const score = scores[team.key] || 0
          const isTop = team.key === topTeam?.key
          const angle = sortedTeams.findIndex(t => t.key === team.key) * (2 * Math.PI / teams.length)
          const radius = isTop ? 0 : 120 + (1 - score / maxScore) * 80
          const centerX = 50
          const centerY = 50
          const x = centerX + Math.cos(angle) * (radius / 5)
          const y = centerY + Math.sin(angle) * (radius / 5)

          return (
            <div
              key={team.id}
              className="absolute transition-all duration-1000 ease-out"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                transform: 'translate(-50%, -50%)',
                zIndex: isTop ? 10 : Math.floor(size),
              }}
            >
              {team.logo_url ? (
                <img
                  src={team.logo_url}
                  alt={team.name}
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              ) : (
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                  style={{ backgroundColor: team.color || '#666', fontSize: size * 0.25 }}
                >
                  {team.name.charAt(0)}
                </div>
              )}
            </div>
          )
        })}

        {particles.map(p => (
          <div
            key={p.id}
            className="absolute pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              opacity: 1 - p.progress,
              transform: `scale(${1 - p.progress * 0.5})`,
              zIndex: 100,
            }}
          >
            {p.logoUrl ? (
              <img src={p.logoUrl} alt="" className="w-full h-full object-contain" />
            ) : (
              <div
                className="w-full h-full rounded-full"
                style={{ backgroundColor: p.color }}
              />
            )}
          </div>
        ))}
      </div>
    )
  }

  const renderBubble = () => (
    <div className="relative w-full h-full overflow-hidden">
      {bubbles.map((bubble) => {
        const team = teams.find(t => t.key === bubble.teamKey)
        if (!team) return null
        const size = getLogoSize(team.key, scores, 'bubble')

        return (
          <div
            key={team.id}
            className="absolute transition-[width,height] duration-700"
            style={{
              left: bubble.x,
              top: bubble.y,
              width: size,
              height: size,
            }}
          >
            {team.logo_url ? (
              <img
                src={team.logo_url}
                alt={team.name}
                className="w-full h-full object-contain drop-shadow-lg"
              />
            ) : (
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                style={{ backgroundColor: team.color || '#666', fontSize: size * 0.25 }}
              >
                {team.name.charAt(0)}
              </div>
            )}
          </div>
        )
      })}

      {particles.map(p => (
        <div
          key={p.id}
          className="absolute pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            opacity: 1 - p.progress,
            transform: `scale(${1 - p.progress * 0.5})`,
            zIndex: 100,
          }}
        >
          {p.logoUrl ? (
            <img src={p.logoUrl} alt="" className="w-full h-full object-contain" />
          ) : (
            <div className="w-full h-full rounded-full" style={{ backgroundColor: p.color }} />
          )}
        </div>
      ))}
    </div>
  )

  return (
    <div className="bg-gray-800/80 backdrop-blur rounded-xl border border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-xl font-bold text-white">Fanatik Arena</h2>
        <div className="flex gap-1 bg-gray-900/50 rounded-lg p-1">
          {(['bubble', 'physics', 'grid'] as ArenaMode[]).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                mode === m
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              {m === 'bubble' ? 'Bubble' : m === 'physics' ? 'Fizik' : 'Grid'}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={arenaRef}
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
        style={{ height: mode === 'grid' ? 'auto' : '500px', minHeight: mode === 'grid' ? '300px' : '500px' }}
      >
        {mode === 'grid' && renderGrid()}
        {mode === 'physics' && renderPhysics()}
        {mode === 'bubble' && renderBubble()}
      </div>
    </div>
  )
}
