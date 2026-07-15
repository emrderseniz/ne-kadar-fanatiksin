import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { globalRank, teamRank, pointsTotal } = await request.json()
    const supabase = await createClient()
    const today = new Date().toISOString().split('T')[0]

    const { data: existing } = await supabase
      .from('ranking_history')
      .select('id')
      .eq('user_id', user.id)
      .eq('date', today)
      .single()

    if (existing) {
      const { data: ranking, error } = await supabase
        .from('ranking_history')
        .update({
          global_rank: globalRank,
          team_rank: teamRank,
          points_total: pointsTotal,
        })
        .eq('id', existing.id)
        .select()
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ ranking })
    } else {
      const { data: ranking, error } = await supabase
        .from('ranking_history')
        .insert({
          user_id: user.id,
          date: today,
          global_rank: globalRank,
          team_rank: teamRank,
          points_total: pointsTotal,
        })
        .select()
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ ranking })
    }
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = await createClient()

    const { data: rankings, error } = await supabase
      .from('ranking_history')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .limit(30)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ rankings: rankings || [] })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
