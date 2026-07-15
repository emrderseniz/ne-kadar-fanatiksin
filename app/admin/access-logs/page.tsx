'use client'

import { useState, useEffect, useCallback } from 'react'

export default function AccessLogsPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [ipFilter, setIpFilter] = useState('')
  const [page, setPage] = useState(0)
  const limit = 50

  const fetchLogs = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: String(limit), offset: String(page * limit) })
      if (ipFilter) params.set('ip', ipFilter)
      const res = await fetch(`/api/admin/access-logs?${params}`)
      if (res.ok) {
        const data = await res.json()
        setLogs(data.logs)
        setTotal(data.total || 0)
      }
    } catch (err) {
      console.error('Access logs error:', err)
    } finally {
      setLoading(false)
    }
  }, [page, ipFilter])

  useEffect(() => {
    fetchLogs()
  }, [fetchLogs])

  const totalPages = Math.ceil(total / limit)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Erisim Loglari (5651)</h2>
          <p className="text-gray-400 text-sm mt-1">5651 sayili kanun geregi tutulan erisim kayitlari. 2 yil saklanir.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={ipFilter}
            onChange={(e) => { setIpFilter(e.target.value); setPage(0) }}
            placeholder="IP adresi filtrele..."
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={fetchLogs} className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors">
            Yenile
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400 text-sm">
                <th className="text-left py-3 px-4">Zaman</th>
                <th className="text-left py-3 px-4">IP Adresi</th>
                <th className="text-left py-3 px-4">Metod</th>
                <th className="text-left py-3 px-4">Yol</th>
                <th className="text-left py-3 px-4">Durum</th>
                <th className="text-left py-3 px-4">User Agent</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">Yukleniyor...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">Log bulunamadi</td></tr>
              ) : (
                logs.map((log: any) => (
                  <tr key={log.id} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                    <td className="py-3 px-4 text-gray-300 text-sm whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString('tr-TR')}
                    </td>
                    <td className="py-3 px-4 text-white font-mono text-xs">
                      {log.ip_address}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        log.request_method === 'GET' ? 'bg-blue-900/50 text-blue-300' :
                        log.request_method === 'POST' ? 'bg-green-900/50 text-green-300' :
                        'bg-gray-700 text-gray-300'
                      }`}>
                        {log.request_method || '-'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm font-mono text-xs max-w-xs truncate">
                      {log.request_path || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        log.status_code && log.status_code < 400 ? 'bg-green-900/50 text-green-300' :
                        log.status_code && log.status_code < 500 ? 'bg-yellow-900/50 text-yellow-300' :
                        'bg-red-900/50 text-red-300'
                      }`}>
                        {log.status_code || '-'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-xs max-w-xs truncate">
                      {log.user_agent || '-'}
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
              Toplam {total} kayit, sayfa {page + 1}/{totalPages}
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
