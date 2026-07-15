'use client'

interface TeamCardProps {
  id: string
  name: string
  teamKey: string
  logo_url?: string | null
  color?: string | null
  onSelect: (team: { id: string; name: string; key: string; logo_url?: string | null; color?: string | null }) => void
}

export default function TeamCard({ id, name, teamKey, logo_url, color, onSelect }: TeamCardProps) {
  const handleSelect = () => {
    onSelect({ id, name, key: teamKey, logo_url, color })
  }

  return (
    <button
      onClick={handleSelect}
      className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 border-2 hover:border-blue-500"
      style={{ borderColor: color || undefined }}
    >
      {logo_url ? (
        <img src={logo_url} alt={name} className="w-20 h-20 object-contain mb-4" />
      ) : (
        <div className="w-20 h-20 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-2xl font-bold text-gray-400">
          {name.charAt(0)}
        </div>
      )}
      <h3 className="text-lg font-semibold text-center text-gray-800">{name}</h3>
    </button>
  )
}
