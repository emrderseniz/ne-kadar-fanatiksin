import TeamCard from './TeamCard'

interface Team {
  id: string
  name: string
  key: string
  logo_url?: string | null
  color?: string | null
}

interface TeamGridProps {
  teams: Team[]
  onTeamSelect: (team: Team) => void
}

export default function TeamGrid({ teams, onTeamSelect }: TeamGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {teams.map((team) => (
        <TeamCard
          key={team.id}
          id={team.id}
          name={team.name}
          teamKey={team.key}
          logo_url={team.logo_url}
          color={team.color}
          onSelect={onTeamSelect}
        />
      ))}
    </div>
  )
}
