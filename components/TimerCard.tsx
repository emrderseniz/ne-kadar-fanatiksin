'use client'

import { useRouter } from 'next/navigation'
import useTimer from '@/components/useTimer'
import useSession from '@/components/useSession'

interface Team {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
}

interface TimerCardProps {
  team: Team
  onChangeTeam: () => void
  onLogout: () => void
  nickname?: string
}

export default function TimerCard({ team, onChangeTeam, onLogout, nickname }: TimerCardProps) {
  const router = useRouter()
  const { score, isActive } = useTimer({ teamId: team.id })
  const { duration } = useSession()

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    if (h > 0) return `${h}s ${m}dk`
    if (m > 0) return `${m}dk ${s}sn`
    return `${s}sn`
  }

  return (
    <div className="bg-gray-800/80 backdrop-blur rounded-xl p-4 border border-gray-700">
      {nickname && (
        <button
          onClick={() => router.push('/profile')}
          className="w-full text-left mb-3 pb-3 border-b border-gray-700 hover:bg-gray-700/50 -m-2 p-2 rounded-lg transition-colors"
        >
          <p className="text-gray-400 text-xs">Profil</p>
          <p className="text-white font-semibold text-sm truncate">{nickname}</p>
        </button>
      )}

      <div className="flex items-center gap-3 mb-3">
        {team.logo_url ? (
          <img src={team.logo_url} alt={team.name} className="w-10 h-10 object-contain" />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ backgroundColor: team.color || '#666' }}
          >
            {team.name.charAt(0)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm truncate">{team.name}</p>
          <div className="flex items-center gap-1">
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
            <span className="text-gray-400 text-xs">{isActive ? 'Aktif' : 'Beklemede'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="text-center">
          <p className="text-gray-400 text-xs uppercase tracking-wider">Puan</p>
          <p className="text-2xl font-bold text-white tabular-nums">{score.toLocaleString('tr-TR')}</p>
        </div>
        <div className="text-center">
          <p className="text-gray-400 text-xs uppercase tracking-wider">Sure</p>
          <p className="text-2xl font-bold text-white tabular-nums">{formatDuration(duration)}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onChangeTeam}
          className="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm rounded-lg transition-colors"
        >
          Takim Degistir
        </button>
        <button
          onClick={onLogout}
          className="py-2 px-3 bg-red-900/50 hover:bg-red-800/50 text-red-400 text-sm rounded-lg transition-colors"
        >
          Cikis
        </button>
      </div>
    </div>
  )
}
