'use client'

import { useState, useEffect } from 'react'

interface Stats {
  users: { total: number; guests: number; registered: number; admins: number; activeNow: number }
  logs: { audit: number; access: number }
  recentUsers: any[]
  topTeams: { team_id: string; name: string; score: number }[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/admin/stats')
        if (res.ok) {
          setStats(await res.json())
        }
      } catch (err) {
        console.error('Stats error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return <p className="text-gray-400">Yukleniyor...</p>
  }

  if (!stats) {
    return <p className="text-red-400">Veri yuklenemedi</p>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-sm">Toplam Kullanici</p>
          <p className="text-3xl font-bold text-white">{stats.users.total}</p>
          <p className="text-gray-500 text-xs mt-1">{stats.users.activeNow} aktif</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-sm">Guest / Kayitli</p>
          <p className="text-3xl font-bold text-white">{stats.users.guests} / {stats.users.registered}</p>
          <p className="text-gray-500 text-xs mt-1">{stats.users.admins} admin</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-sm">Audit Loglar</p>
          <p className="text-3xl font-bold text-white">{stats.logs.audit}</p>
          <p className="text-gray-500 text-xs mt-1">Toplam kayit</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-gray-400 text-sm">Erisim Loglari</p>
          <p className="text-3xl font-bold text-white">{stats.logs.access}</p>
          <p className="text-gray-500 text-xs mt-1">Toplam kayit (5651)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Son Kayitli Kullanicilar</h3>
          </div>
          <div className="divide-y divide-gray-700">
            {stats.recentUsers.map((u: any) => (
              <div key={u.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{u.nickname}</p>
                  <p className="text-gray-400 text-xs">{u.is_guest ? 'Guest' : 'Kayitli'} {u.is_admin ? '- Admin' : ''}</p>
                </div>
                <p className="text-gray-500 text-xs">
                  {new Date(u.created_at).toLocaleDateString('tr-TR')}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">En Yuksek Puanli Takimlar</h3>
          </div>
          <div className="divide-y divide-gray-700">
            {stats.topTeams.map((t: any, i: number) => (
              <div key={t.team_id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${i === 0 ? 'text-yellow-400' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-gray-500'}`}>
                    {i + 1}
                  </span>
                  <span className="text-white">{t.name}</span>
                </div>
                <span className="text-white font-bold">{t.score.toLocaleString('tr-TR')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
