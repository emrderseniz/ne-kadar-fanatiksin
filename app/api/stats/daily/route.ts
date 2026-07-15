import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { pointsEarned, activeSeconds } = await request.json()
    const supabase = await createClient()
    const today = new Date().toISOString().split('T')[0]

    const { data: existing } = await supabase
      .from('daily_stats')
      .select('id, points_earned, active_seconds, login_count')
      .eq('user_id', user.id)
      .eq('date', today)
      .single()

    if (existing) {
      const { data: stat, error } = await supabase
        .from('daily_stats')
        .update({
          points_earned: existing.points_earned + (pointsEarned || 0),
          active_seconds: existing.active_seconds + (activeSeconds || 0),
        })
        .eq('id', existing.id)
        .select()
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ stat })
    } else {
      const { data: stat, error } = await supabase
        .from('daily_stats')
        .insert({
          user_id: user.id,
          date: today,
          points_earned: pointsEarned || 0,
          active_seconds: activeSeconds || 0,
          login_count: 1,
        })
        .select()
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ stat })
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
    const today = new Date().toISOString().split('T')[0]

    const { data: stat, error } = await supabase
      .from('daily_stats')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', today)
      .single()

    if (error && error.code !== 'PGRST116') {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ stat: stat || null })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
