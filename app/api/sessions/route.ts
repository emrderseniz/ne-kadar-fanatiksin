import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'
import { logAudit } from '@/lib/audit'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = await createClient()

    const { data: session, error } = await supabase
      .from('sessions')
      .insert({
        user_id: user.id,
        started_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      await logAudit({
        event: 'error',
        userId: user.id,
        metadata: { type: 'db_error', table: 'sessions', error: error.message },
        request,
      })
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    await logAudit({
      event: 'session.started',
      userId: user.id,
      teamId: user.team_id,
      metadata: { sessionId: session.id, nickname: user.nickname },
      request,
    })

    return NextResponse.json({ session })
  } catch (err) {
    await logAudit({
      event: 'error',
      metadata: { type: 'unhandled_error', error: String(err) },
      request,
    })
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sessionId, durationSeconds, pointsEarned, ended } = await request.json()
    const supabase = await createClient()

    const updateData: any = {}
    if (durationSeconds !== undefined) updateData.duration_seconds = durationSeconds
    if (pointsEarned !== undefined) updateData.points_earned = pointsEarned
    if (ended) updateData.ended_at = new Date().toISOString()

    const { data: session, error } = await supabase
      .from('sessions')
      .update(updateData)
      .eq('id', sessionId)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) {
      await logAudit({
        event: 'error',
        userId: user.id,
        metadata: { type: 'db_error', table: 'sessions', error: error.message },
        request,
      })
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (ended) {
      await logAudit({
        event: 'session.ended',
        userId: user.id,
        metadata: { 
          sessionId, 
          durationSeconds: durationSeconds, 
          pointsEarned: pointsEarned,
          nickname: user.nickname 
        },
        request,
      })
    }

    return NextResponse.json({ session })
  } catch (err) {
    await logAudit({
      event: 'error',
      metadata: { type: 'unhandled_error', error: String(err) },
      request,
    })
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

    const { data: session, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', user.id)
      .is('ended_at', null)
      .order('started_at', { ascending: false })
      .limit(1)
      .single()

    if (error && error.code !== 'PGRST116') {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ session: session || null })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
