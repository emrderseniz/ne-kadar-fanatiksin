'use client'

import TeamGrid from '@/components/TeamGrid'

interface Team {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
}

interface TeamSelectionModalProps {
  isOpen: boolean
  onClose: () => void
  teams: Team[]
  onTeamSelect: (team: Team) => void
}

export default function TeamSelectionModal({ isOpen, onClose, teams, onTeamSelect }: TeamSelectionModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden border border-gray-700">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Takimini Sec</h2>
              <p className="text-gray-400 text-sm mt-1">Destekledigin takimi sec ve battle'a katil!</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <TeamGrid teams={teams} onTeamSelect={onTeamSelect} />
        </div>
      </div>
    </div>
  )
}
