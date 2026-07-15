'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ProfileData {
  user: {
    id: string
    nickname: string
    is_guest: boolean
    is_admin: boolean
    team: { id: string; name: string; key: string; logo_url?: string; color?: string } | null
  }
  stats: {
    totalPoints: number
    totalActiveSeconds: number
    currentStreak: number
    longestStreak: number
    lastLoginDate: string | null
  }
  dailyStats: { date: string; points_earned: number; active_seconds: number; login_count: number }[]
  recentSessions: { started_at: string; ended_at: string | null; duration_seconds: number; points_earned: number }[]
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}s ${m}dk`
  if (m > 0) return `${m}dk`
  return `${seconds}sn`
}

function getMotivation(stats: ProfileData['stats']): { title: string; message: string; icon: string } {
  if (stats.currentStreak >= 7) {
    return { title: 'Istikrar Abidesi!', message: `${stats.currentStreak} gun ust uste geldin! Efsane taraftarsin!`, icon: '🔥' }
  }
  if (stats.totalPoints >= 10000) {
    return { title: 'Efsane Taraftar!', message: `${stats.totalPoints.toLocaleString('tr-TR')} puan topladin!`, icon: '🏆' }
  }
  if (stats.totalPoints >= 1000) {
    return { title: 'Gercek Fanatik!', message: `1000 puan barajini astin! Devam et!`, icon: '⭐' }
  }
  if (stats.currentStreak >= 3) {
    return { title: 'Harika Gidiyorsun!', message: `${stats.currentStreak} gun ust uste geldin!`, icon: '💪' }
  }
  if (stats.totalActiveSeconds > 0) {
    return { title: 'Hos Geldin!', message: `Toplam ${formatDuration(stats.totalActiveSeconds)} destek oldun!`, icon: '👋' }
  }
  return { title: 'Baslayalim!', message: 'Takimina destek ol, puan topla!', icon: '🚀' }
}

export default function ProfilePage() {
  const [data, setData] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile')
        if (res.ok) {
          setData(await res.json())
        }
      } catch (err) {
        console.error('Profile error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
        <p className="text-gray-400">Yukleniyor...</p>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
        <p className="text-red-400">Profil yuklenemedi</p>
      </main>
    )
  }

  const motivation = getMotivation(data.stats)

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-white">Profilim</h1>
          <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm">&larr; Ana Sayfa</Link>
        </div>

        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-6 border border-gray-700 mb-6">
          <div className="flex items-center gap-4">
            {data.user.team?.logo_url ? (
              <img src={data.user.team.logo_url} alt={data.user.team.name} className="w-16 h-16 object-contain" />
            ) : (
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                style={{ backgroundColor: data.user.team?.color || '#666' }}
              >
                {data.user.team?.name?.charAt(0) || '?'}
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-white">{data.user.nickname}</h2>
              <p className="text-gray-300">{data.user.team?.name || 'Takim secilmedi'}</p>
              <div className="flex items-center gap-2 mt-1">
                {data.user.is_admin && (
                  <span className="px-2 py-0.5 bg-purple-600 text-white text-xs rounded">Admin</span>
                )}
                {data.user.is_guest ? (
                  <span className="px-2 py-0.5 bg-gray-600 text-gray-300 text-xs rounded">Guest</span>
                ) : (
                  <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded">Kayitli</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/80 rounded-xl p-6 border border-gray-700 mb-6 text-center">
          <p className="text-4xl mb-2">{motivation.icon}</p>
          <h3 className="text-xl font-bold text-white mb-1">{motivation.title}</h3>
          <p className="text-gray-400">{motivation.message}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-wider">Toplam Puan</p>
            <p className="text-2xl font-bold text-white">{data.stats.totalPoints.toLocaleString('tr-TR')}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-wider">Aktif Sure</p>
            <p className="text-2xl font-bold text-white">{formatDuration(data.stats.totalActiveSeconds)}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-wider">Mevcut Streak</p>
            <p className="text-2xl font-bold text-white">{data.stats.currentStreak} gun</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 text-center">
            <p className="text-gray-400 text-xs uppercase tracking-wider">En Uzun Streak</p>
            <p className="text-2xl font-bold text-white">{data.stats.longestStreak} gun</p>
          </div>
        </div>

        {data.dailyStats.length > 0 && (
          <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden mb-6">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Son 7 Gun</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700 text-gray-400 text-sm">
                    <th className="text-left py-3 px-4">Tarih</th>
                    <th className="text-right py-3 px-4">Puan</th>
                    <th className="text-right py-3 px-4">Sure</th>
                    <th className="text-right py-3 px-4">Giris</th>
                  </tr>
                </thead>
                <tbody>
                  {data.dailyStats.map((day) => (
                    <tr key={day.date} className="border-b border-gray-700/50">
                      <td className="py-3 px-4 text-gray-300 text-sm">
                        {new Date(day.date).toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </td>
                      <td className="py-3 px-4 text-right text-white font-medium">
                        {day.points_earned.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-300 text-sm">
                        {formatDuration(day.active_seconds)}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-400 text-sm">
                        {day.login_count}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {data.recentSessions.length > 0 && (
          <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Son Oturumlar</h3>
            </div>
            <div className="divide-y divide-gray-700">
              {data.recentSessions.map((session, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm">
                      {new Date(session.started_at).toLocaleString('tr-TR')}
                    </p>
                    <p className="text-gray-400 text-xs">
                      Sure: {formatDuration(session.duration_seconds)}
                    </p>
                  </div>
                  <p className="text-blue-400 font-medium">
                    +{session.points_earned} puan
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
            Battle&apos;a Geri Don
          </Link>
        </div>
      </div>
    </main>
  )
}
