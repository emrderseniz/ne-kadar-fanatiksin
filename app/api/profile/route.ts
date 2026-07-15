import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const supabase = await createClient()

    const [
      { data: teamScore },
      { data: streak },
      { data: dailyStats },
      { data: recentSessions },
      { data: teamInfo },
    ] = await Promise.all([
      supabase
        .from('team_scores')
        .select('score')
        .eq('user_id', user.id)
        .single(),
      supabase
        .from('streaks')
        .select('current_streak, longest_streak, last_login_date')
        .eq('user_id', user.id)
        .single(),
      supabase
        .from('daily_stats')
        .select('date, points_earned, active_seconds, login_count')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(7),
      supabase
        .from('sessions')
        .select('started_at, ended_at, duration_seconds, points_earned')
        .eq('user_id', user.id)
        .order('started_at', { ascending: false })
        .limit(10),
      supabase
        .from('teams')
        .select('id, name, key, logo_url, color')
        .eq('id', user.team_id)
        .single(),
    ])

    const totalActiveSeconds = dailyStats?.reduce((sum, d) => sum + (d.active_seconds || 0), 0) || 0
    const totalPoints = teamScore?.score || 0

    return NextResponse.json({
      user: {
        id: user.id,
        nickname: user.nickname,
        is_guest: user.is_guest,
        is_admin: user.is_admin,
        team: teamInfo || null,
      },
      stats: {
        totalPoints,
        totalActiveSeconds,
        currentStreak: streak?.current_streak || 0,
        longestStreak: streak?.longest_streak || 0,
        lastLoginDate: streak?.last_login_date || null,
      },
      dailyStats: dailyStats || [],
      recentSessions: recentSessions || [],
    })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
