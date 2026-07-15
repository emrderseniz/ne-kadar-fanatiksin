'use client'

import { useState, useEffect, useCallback } from 'react'

const EVENT_LABELS: Record<string, string> = {
  'user.registered': 'Kullanici Kayit',
  'user.login': 'Giris Yapildi',
  'user.login_failed': 'Giris Basarisiz',
  'user.logout': 'Cikis Yapildi',
  'team.selected': 'Takim Secildi',
  'score.updated': 'Puan Guncellendi',
  'session.started': 'Oturum Basladi',
  'session.ended': 'Oturum Kapandi',
  'error': 'Hata',
}

const EVENT_COLORS: Record<string, string> = {
  'user.registered': 'bg-green-900/50 text-green-300',
  'user.login': 'bg-blue-900/50 text-blue-300',
  'user.login_failed': 'bg-red-900/50 text-red-300',
  'user.logout': 'bg-gray-700 text-gray-300',
  'team.selected': 'bg-purple-900/50 text-purple-300',
  'score.updated': 'bg-yellow-900/50 text-yellow-300',
  'session.started': 'bg-cyan-900/50 text-cyan-300',
  'session.ended': 'bg-gray-700 text-gray-300',
  'error': 'bg-red-900/50 text-red-300',
}

const REASON_LABELS: Record<string, string> = {
  'kvkk_not_accepted': 'KVKK onaylanmadi',
  'requires_password': 'Sifre gerekli (kayitli kullanici)',
  'validation_failed': 'Validasyon hatasi',
  'user_not_found': 'Kullanici bulunamadi',
  'wrong_password': 'Yanlis sifre',
  'password_required': 'Sifre gerekli',
  'nickname_required': 'Nickname gerekli',
  'email_or_phone_required': 'Email/telefon gerekli',
}

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [eventFilter, setEventFilter] = useState('')
  const [page, setPage] = useState(0)
  const [expandedLog, setExpandedLog] = useState<string | null>(null)
  const limit = 50

  const fetchLogs = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ limit: String(limit), offset: String(page * limit) })
      if (eventFilter) params.set('event', eventFilter)
      const res = await fetch(`/api/admin/audit-logs?${params}`)
      if (res.ok) {
        const data = await res.json()
        setLogs(data.logs)
        setTotal(data.total || 0)
      }
    } catch (err) {
      console.error('Logs error:', err)
    } finally {
      setLoading(false)
    }
  }, [page, eventFilter])

  useEffect(() => {
    fetchLogs()
  }, [fetchLogs])

  const totalPages = Math.ceil(total / limit)

  const getReasonLabel = (metadata: any): string => {
    if (!metadata) return ''
    const reason = metadata.reason || metadata.type
    if (reason && REASON_LABELS[reason]) return REASON_LABELS[reason]
    if (reason) return reason
    if (metadata.error) return metadata.error
    if (metadata.field) return `Field: ${metadata.field}`
    return ''
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Audit Loglar</h2>
        <div className="flex items-center gap-3">
          <select
            value={eventFilter}
            onChange={(e) => { setEventFilter(e.target.value); setPage(0) }}
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tum Eventler</option>
            {Object.entries(EVENT_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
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
                <th className="text-left py-3 px-4">Event</th>
                <th className="text-left py-3 px-4">Kullanici</th>
                <th className="text-left py-3 px-4">Sebep / Detay</th>
                <th className="text-left py-3 px-4">IP</th>
                <th className="text-center py-3 px-4 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">Yukleniyor...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">Log bulunamadi</td></tr>
              ) : (
                logs.map((log: any) => (
                  <>
                    <tr 
                      key={log.id} 
                      className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors cursor-pointer"
                      onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                    >
                      <td className="py-3 px-4 text-gray-300 text-sm whitespace-nowrap">
                        {new Date(log.created_at).toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${EVENT_COLORS[log.event] || 'bg-gray-700 text-gray-300'}`}>
                          {EVENT_LABELS[log.event] || log.event}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-300 text-sm">
                        {log.metadata?.nickname || log.user_id?.slice(0, 8) || '-'}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-sm ${log.event === 'user.login_failed' || log.event === 'error' ? 'text-red-400' : 'text-gray-400'}`}>
                          {getReasonLabel(log.metadata) || '-'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-400 text-sm font-mono text-xs">
                        {log.ip_address || '-'}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-gray-500 text-xs">{expandedLog === log.id ? '▲' : '▼'}</span>
                      </td>
                    </tr>
                    {expandedLog === log.id && (
                      <tr className="border-b border-gray-700/50 bg-gray-900/50">
                        <td colSpan={6} className="py-4 px-4">
                          <div className="space-y-2">
                            <div>
                              <span className="text-gray-500 text-xs uppercase tracking-wider">Log ID:</span>
                              <p className="text-gray-300 text-xs font-mono">{log.id}</p>
                            </div>
                            {log.user_id && (
                              <div>
                                <span className="text-gray-500 text-xs uppercase tracking-wider">User ID:</span>
                                <p className="text-gray-300 text-xs font-mono">{log.user_id}</p>
                              </div>
                            )}
                            {log.team_id && (
                              <div>
                                <span className="text-gray-500 text-xs uppercase tracking-wider">Team ID:</span>
                                <p className="text-gray-300 text-xs font-mono">{log.team_id}</p>
                              </div>
                            )}
                            {log.user_agent && (
                              <div>
                                <span className="text-gray-500 text-xs uppercase tracking-wider">User Agent:</span>
                                <p className="text-gray-400 text-xs font-mono break-all">{log.user_agent}</p>
                              </div>
                            )}
                            {log.metadata && Object.keys(log.metadata).length > 0 && (
                              <div>
                                <span className="text-gray-500 text-xs uppercase tracking-wider">Metadata:</span>
                                <pre className="text-gray-300 text-xs font-mono bg-gray-800 p-2 rounded mt-1 overflow-x-auto">
                                  {JSON.stringify(log.metadata, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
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
