'use client'

import { useState, useEffect } from 'react'
import NicknameModal from '@/components/NicknameModal'
import TimerCard from '@/components/TimerCard'
import Leaderboard from '@/components/Leaderboard'
import TeamSelectionModal from '@/components/TeamSelectionModal'
import Arena from '@/components/Arena'

interface Team {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
}

interface User {
  id: string
  nickname: string
  is_guest: boolean
  is_admin?: boolean
}

function safeJsonParse<T>(value: string | null): T | null {
  if (!value || value === 'undefined') return null
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

export default function HomePageClient({ teams }: { teams: Team[] }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)
  const [showTeamSelectionModal, setShowTeamSelectionModal] = useState(false)
  const [showNicknameModal, setShowNicknameModal] = useState(false)
  const [tempSelectedTeam, setTempSelectedTeam] = useState<Team | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedUser = safeJsonParse<User>(localStorage.getItem('currentUser'))
    if (storedUser) {
      setCurrentUser(storedUser)
    }
    const storedTeam = safeJsonParse<Team>(localStorage.getItem('selectedTeam'))
    if (storedTeam) {
      setSelectedTeam(storedTeam)
    } else {
      setShowTeamSelectionModal(true)
    }
  }, [])

  const handleTeamSelect = (team: Team) => {
    setTempSelectedTeam(team)
    setShowTeamSelectionModal(false)
    setShowNicknameModal(true)
  }

  const handleAuthSuccess = (user: { id: string; nickname: string; is_guest: boolean }) => {
    localStorage.setItem('currentUser', JSON.stringify(user))
    if (tempSelectedTeam) {
      localStorage.setItem('selectedTeam', JSON.stringify(tempSelectedTeam))
      setSelectedTeam(tempSelectedTeam)
    }
    setCurrentUser(user)
    setShowNicknameModal(false)
    setTempSelectedTeam(null)
  }

  const handleChangeTeam = () => {
    localStorage.removeItem('selectedTeam')
    setSelectedTeam(null)
    setShowTeamSelectionModal(true)
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (err) {
      console.error('Logout failed:', err)
    }
    localStorage.removeItem('currentUser')
    localStorage.removeItem('selectedTeam')
    localStorage.removeItem('fanatik_timer')
    setCurrentUser(null)
    setSelectedTeam(null)
    setShowTeamSelectionModal(true)
  }

  if (!mounted) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
        <p className="text-gray-400">Yukleniyor...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="text-center flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Ne Kadar Fanatiksin
            </h1>
            {currentUser && (
              <p className="text-gray-400">
                Hos geldin, <span className="text-blue-400 font-semibold">{currentUser.nickname}</span>
              </p>
            )}
          </div>
          {currentUser?.is_admin && (
            <a
              href="/admin"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors text-sm whitespace-nowrap"
            >
              Yonetim Paneli
            </a>
          )}
        </div>

        <div className="mb-6">
          <Arena teams={teams} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Leaderboard />
          </div>
          <div className="lg:col-span-1">
            {selectedTeam && currentUser ? (
              <TimerCard 
                nickname={currentUser.nickname}
                team={selectedTeam} 
                onChangeTeam={handleChangeTeam}
                onLogout={handleLogout}
              />
            ) : (
              <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 border border-gray-700 text-center">
                <p className="text-gray-400 mb-4">Battle'a katilmak icin takim sec!</p>
                <button
                  onClick={() => setShowTeamSelectionModal(true)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Takim Sec
                </button>
              </div>
            )}
          </div>
        </div>



        <div className="mt-8 text-center text-sm text-gray-500">
          <a href="/privacy" className="hover:text-gray-300 transition-colors">Gizlilik Politikasi</a>
          <span className="mx-2">|</span>
          <a href="/terms" className="hover:text-gray-300 transition-colors">Kullanim Kosullari</a>
        </div>
      </div>

      <TeamSelectionModal
        isOpen={showTeamSelectionModal}
        onClose={() => setShowTeamSelectionModal(false)}
        teams={teams}
        onTeamSelect={handleTeamSelect}
      />

      {tempSelectedTeam && (
        <NicknameModal
          isOpen={showNicknameModal}
          onClose={() => {
            setShowNicknameModal(false)
            setTempSelectedTeam(null)
            setShowTeamSelectionModal(true)
          }}
          onSuccess={handleAuthSuccess}
          teamId={tempSelectedTeam.id}
        />
      )}
    </main>
  )
}
