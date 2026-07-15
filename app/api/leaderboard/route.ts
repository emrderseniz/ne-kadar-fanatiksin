import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: teams, error: teamsError } = await supabase
      .from('teams')
      .select('id, name, key, logo_url, color')
      .order('name')

    if (teamsError) {
      return NextResponse.json({ error: teamsError.message }, { status: 500 })
    }

    const { data: scores } = await supabase
      .from('team_scores')
      .select('team_id, user_id, score')

    const { data: activeUsers } = await supabase
      .from('users')
      .select('id, team_id, last_active_at')
      .gte('last_active_at', new Date(Date.now() - 60000).toISOString())

    const leaderboard = (teams || []).map((team) => {
      const teamScores = (scores || []).filter((s) => s.team_id === team.id)
      const totalScore = teamScores.reduce((sum, s) => sum + s.score, 0)
      const activeFanIds = new Set(
        (activeUsers || [])
          .filter((u) => u.team_id === team.id)
          .map((u) => u.id)
      )
      const activeFans = activeFanIds.size

      return {
        ...team,
        total_score: totalScore,
        active_fans: activeFans,
      }
    }).sort((a, b) => b.total_score - a.total_score)

    return NextResponse.json(leaderboard)
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
