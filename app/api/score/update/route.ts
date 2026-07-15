import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { teamId, scoreIncrement } = await request.json()

    if (!teamId || !scoreIncrement || scoreIncrement <= 0) {
      return NextResponse.json({ error: 'Geçersiz parametreler' }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: existing } = await supabase
      .from('team_scores')
      .select('id, score')
      .eq('team_id', teamId)
      .eq('user_id', user.id)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('team_scores')
        .update({ 
          score: existing.score + scoreIncrement,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id)

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
    } else {
      const { error } = await supabase
        .from('team_scores')
        .insert({
          team_id: teamId,
          user_id: user.id,
          score: scoreIncrement,
          updated_at: new Date().toISOString()
        })

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
    }

    await supabase
      .from('users')
      .update({ last_active_at: new Date().toISOString() })
      .eq('id', user.id)

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata oluştu' }, { status: 500 })
  }
}
