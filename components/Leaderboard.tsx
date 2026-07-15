'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'

interface LeaderboardEntry {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
  total_score: number
  active_fans: number
}

export default function Leaderboard() {
  const [data, setData] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = useMemo(() => createClient(), [])

  const fetchLeaderboard = useCallback(async () => {
    try {
      const res = await fetch('/api/leaderboard')
      if (res.ok) {
        const json = await res.json()
        setData(json)
      }
    } catch (err) {
      console.error('Leaderboard fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLeaderboard()

    const channel = supabase
      .channel('leaderboard-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'team_scores' },
        () => {
          fetchLeaderboard()
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'users' },
        () => {
          fetchLeaderboard()
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, fetchLeaderboard])

  if (loading) {
    return (
      <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 border border-gray-700">
        <p className="text-gray-400 text-center">Yukleniyor...</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800/80 backdrop-blur rounded-xl border border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold text-white">Siralama Tablosu</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 text-sm">
              <th className="text-left py-3 px-4 w-12">#</th>
              <th className="text-left py-3 px-4">Takim</th>
              <th className="text-right py-3 px-4">Puan</th>
              <th className="text-right py-3 px-4 w-20">Aktif</th>
            </tr>
          </thead>
          <tbody>
            {data.map((team, index) => (
              <tr
                key={team.id}
                className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className={`font-bold ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-orange-400' : 'text-gray-500'}`}>
                    {index + 1}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    {team.logo_url ? (
                      <img src={team.logo_url} alt={team.name} className="w-8 h-8 object-contain" />
                    ) : (
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: team.color || '#666' }}
                      >
                        {team.name.charAt(0)}
                      </div>
                    )}
                    <span className="text-white font-medium text-sm">{team.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-white font-bold tabular-nums">{team.total_score.toLocaleString('tr-TR')}</span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-gray-400 text-sm">{team.active_fans}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
