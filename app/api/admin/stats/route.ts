import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/adminAuth'

export async function GET() {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const supabase = await createClient()

    const [
      { count: totalUsers },
      { count: totalGuests },
      { count: totalRegistered },
      { count: totalAdmins },
      { data: recentUsers },
      { data: activeNow },
      { count: totalAuditLogs },
      { count: totalAccessLogs },
    ] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('users').select('*', { count: 'exact', head: true }).eq('is_guest', true),
      supabase.from('users').select('*', { count: 'exact', head: true }).eq('is_guest', false),
      supabase.from('users').select('*', { count: 'exact', head: true }).eq('is_admin', true),
      supabase.from('users').select('id, nickname, is_guest, is_admin, last_active_at, created_at').order('created_at', { ascending: false }).limit(5),
      supabase.from('users').select('id, nickname').not('last_active_at', 'is', null).gte('last_active_at', new Date(Date.now() - 60000).toISOString()),
      supabase.from('audit_logs').select('*', { count: 'exact', head: true }),
      supabase.from('access_logs').select('*', { count: 'exact', head: true }),
    ])

    const { data: teamScores } = await supabase
      .from('team_scores')
      .select('team_id, score')
      .order('score', { ascending: false })
      .limit(5)

    let teamNames: Record<string, string> = {}
    if (teamScores && teamScores.length > 0) {
      const teamIds = teamScores.map(ts => ts.team_id)
      const { data: teams } = await supabase
        .from('teams')
        .select('id, name')
        .in('id', teamIds)
      if (teams) {
        teamNames = Object.fromEntries(teams.map(t => [t.id, t.name]))
      }
    }

    return NextResponse.json({
      users: {
        total: totalUsers || 0,
        guests: totalGuests || 0,
        registered: totalRegistered || 0,
        admins: totalAdmins || 0,
        activeNow: activeNow?.length || 0,
      },
      logs: {
        audit: totalAuditLogs || 0,
        access: totalAccessLogs || 0,
      },
      recentUsers: recentUsers || [],
      topTeams: (teamScores || []).map(ts => ({
        team_id: ts.team_id,
        name: teamNames[ts.team_id] || 'Bilinmiyor',
        score: ts.score,
      })),
    })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
