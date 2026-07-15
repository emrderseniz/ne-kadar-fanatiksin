import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth'

export async function POST() {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = await createClient()
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    const { data: streak, error } = await supabase
      .from('streaks')
      .select('current_streak, longest_streak, last_login_date')
      .eq('user_id', user.id)
      .single()

    if (error && error.code !== 'PGRST116') {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!streak) {
      const { data: newStreak, error: insertError } = await supabase
        .from('streaks')
        .insert({
          user_id: user.id,
          current_streak: 1,
          longest_streak: 1,
          last_login_date: today,
        })
        .select()
        .single()

      if (insertError) {
        return NextResponse.json({ error: insertError.message }, { status: 500 })
      }

      return NextResponse.json({ streak: newStreak })
    }

    let newStreak = streak.current_streak
    let newLongest = streak.longest_streak

    if (streak.last_login_date === today) {
      return NextResponse.json({ streak })
    } else if (streak.last_login_date === yesterday) {
      newStreak = streak.current_streak + 1
      newLongest = Math.max(streak.longest_streak, newStreak)
    } else {
      newStreak = 1
    }

    const { data: updatedStreak, error: updateError } = await supabase
      .from('streaks')
      .update({
        current_streak: newStreak,
        longest_streak: newLongest,
        last_login_date: today,
      })
      .eq('user_id', user.id)
      .select()
      .single()

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 })
    }

    return NextResponse.json({ streak: updatedStreak })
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

    const { data: streak, error } = await supabase
      .from('streaks')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (error && error.code !== 'PGRST116') {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ streak: streak || null })
  } catch (err) {
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
