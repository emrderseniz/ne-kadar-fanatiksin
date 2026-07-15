'use client'

import { useState } from 'react'

interface NicknameModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (user: { id: string; nickname: string; is_guest: boolean }) => void
  teamId?: string
}

export default function NicknameModal({ isOpen, onClose, onSuccess, teamId }: NicknameModalProps) {
  const [mode, setMode] = useState<'guest' | 'register'>('guest')
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [requiresPassword, setRequiresPassword] = useState(false)
  const [kvkkAccepted, setKvkkAccepted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!kvkkAccepted) {
      setError('Lutfen gizlilik politikasi ve kullanim kosullarini kabul edin')
      return
    }

    if (!nickname || nickname.length < 3) {
      setError('Nickname en az 3 karakter olmalidir')
      return
    }

    setLoading(true)

    try {
      if (requiresPassword) {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nickname, password }),
        })
        const data = await res.json()
        if (!res.ok) {
          setError(data.error || 'Giris basarisiz')
          return
        }
        onSuccess(data.user)
        return
      }

      const body = {
        nickname,
        isGuest: mode === 'guest',
        teamId,
        kvkkAccepted: true,
        ...(mode === 'register' && { email: email || undefined, phone: phone || undefined, password }),
      }

      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await res.json()

      if (data.requiresPassword) {
        setRequiresPassword(true)
        setError('')
        return
      }

      if (!res.ok) {
        setError(data.error || 'Bir hata olustu')
        return
      }

      onSuccess(data.user)
    } catch (err) {
      console.error('Auth error:', err)
      setError('Baglanti hatasi. Lutfen tekrar deneyin.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-xl w-full max-w-md p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">
          {requiresPassword ? 'Sifre Girisi' : 'Battle\'a Katil'}
        </h2>

        {!requiresPassword && (
          <div className="flex gap-2 mb-6">
            <button
              type="button"
              onClick={() => setMode('guest')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                mode === 'guest' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Hizli Basla
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                mode === 'register' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Kayit Ol
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Nickname</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="kullanici_adi"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              minLength={3}
              maxLength={20}
              pattern="[a-zA-Z0-9_]+"
              disabled={requiresPassword}
            />
            {!requiresPassword && (
              <p className="text-xs text-gray-500 mt-1">3-20 karakter, harf, rakam, alt cizgi</p>
            )}
          </div>

          {mode === 'register' && !requiresPassword && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email veya Telefon</label>
                <input
                  type="text"
                  value={email || phone}
                  onChange={(e) => {
                    const val = e.target.value
                    if (val.includes('@')) {
                      setEmail(val)
                      setPhone('')
                    } else {
                      setPhone(val)
                      setEmail('')
                    }
                  }}
                  placeholder="email@ornek.com veya 5xxxxxxxxx"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Sifre</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  minLength={6}
                />
              </div>
            </>
          )}

          {requiresPassword && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Sifre</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                minLength={6}
              />
            </div>
          )}

          <div className={`flex items-start gap-2 p-3 rounded-lg border ${!kvkkAccepted && error ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700/50'}`}>
            <input
              type="checkbox"
              id="kvkk"
              checked={kvkkAccepted}
              onChange={(e) => setKvkkAccepted(e.target.checked)}
              className="mt-1 rounded bg-gray-700 border-gray-600 text-blue-500 focus:ring-blue-500"
            />
            <label htmlFor="kvkk" className="text-sm text-gray-300">
              <a href="/privacy" target="_blank" className="text-blue-400 hover:text-blue-300 underline">Gizlilik Politikasi</a>
              {' '}ve{' '}
              <a href="/terms" target="_blank" className="text-blue-400 hover:text-blue-300 underline">Kullanim Kosullari</a>
              {' '}ni okudum ve kabul ediyorum.
            </label>
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-500 rounded-lg p-3">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition-colors"
          >
            {loading ? 'Yukleniyor...' : requiresPassword ? 'Giris Yap' : mode === 'guest' ? 'Hemen Basla' : 'Kayit Ol'}
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full py-2 text-gray-400 hover:text-gray-300 transition-colors"
        >
          Iptal
        </button>
      </div>
    </div>
  )
}
