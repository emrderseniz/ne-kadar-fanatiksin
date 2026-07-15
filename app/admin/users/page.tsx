'use client'

import { useState, useEffect, useCallback } from 'react'

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const limit = 50

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: String(limit), offset: String(page * limit) })
      if (search) params.set('search', search)
      const res = await fetch(`/api/admin/users?${params}`)
      if (res.ok) {
        const data = await res.json()
        setUsers(data.users)
        setTotal(data.total || 0)
      }
    } catch (err) {
      console.error('Users error:', err)
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const toggleAdmin = async (userId: string, currentAdmin: boolean) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, isAdmin: !currentAdmin }),
      })
      if (res.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, is_admin: !currentAdmin } : u))
      }
    } catch (err) {
      console.error('Toggle admin error:', err)
    }
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Kullanicilar</h2>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0) }}
            placeholder="Nickname ara..."
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={fetchUsers} className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors">
            Yenile
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400 text-sm">
                <th className="text-left py-3 px-4">Nickname</th>
                <th className="text-left py-3 px-4">Tip</th>
                <th className="text-left py-3 px-4">Email/Telefon</th>
                <th className="text-left py-3 px-4">Son Aktif</th>
                <th className="text-left py-3 px-4">Kayit</th>
                <th className="text-left py-3 px-4">KVKK</th>
                <th className="text-center py-3 px-4">Admin</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="py-8 text-center text-gray-400">Yukleniyor...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={7} className="py-8 text-center text-gray-400">Kullanici bulunamadi</td></tr>
              ) : (
                users.map((u: any) => (
                  <tr key={u.id} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{u.nickname}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${u.is_guest ? 'bg-gray-700 text-gray-300' : 'bg-blue-900/50 text-blue-300'}`}>
                        {u.is_guest ? 'Guest' : 'Kayitli'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {u.email || u.phone || '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {u.last_active_at ? new Date(u.last_active_at).toLocaleString('tr-TR') : '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {new Date(u.created_at).toLocaleDateString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {u.kvkk_accepted_at ? (
                        <span className="text-green-400 text-xs">Onaylandi</span>
                      ) : (
                        <span className="text-gray-500 text-xs">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleAdmin(u.id, u.is_admin)}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          u.is_admin
                            ? 'bg-red-900/50 text-red-300 hover:bg-red-800/50'
                            : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                        }`}
                      >
                        {u.is_admin ? 'Yetkiyi Kaldir' : 'Admin Yap'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-4 border-t border-gray-700 flex items-center justify-between">
            <p className="text-gray-400 text-sm">
              Toplam {total} kullanici, sayfa {page + 1}/{totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white rounded text-sm"
              >
                Onceki
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white rounded text-sm"
              >
                Sonraki
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
