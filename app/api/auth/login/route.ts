import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { verifyPassword, createSession } from '@/lib/auth'
import { logAudit } from '@/lib/audit'

export async function POST(request: NextRequest) {
  try {
    const { nickname, password } = await request.json()

    if (!nickname) {
      await logAudit({
        event: 'user.login_failed',
        metadata: { reason: 'nickname_required' },
        request,
      })
      return NextResponse.json({ error: 'Nickname gerekli' }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('nickname', nickname)
      .single()

    if (error || !user) {
      await logAudit({
        event: 'user.login_failed',
        metadata: { reason: 'user_not_found', nickname },
        request,
      })
      return NextResponse.json({ error: 'Kullanıcı bulunamadı' }, { status: 404 })
    }

    if (!user.is_guest && user.password_hash) {
      if (!password) {
        await logAudit({
          event: 'user.login_failed',
          metadata: { reason: 'password_required', nickname },
          request,
        })
        return NextResponse.json({ error: 'Şifre gerekli' }, { status: 400 })
      }
      const valid = await verifyPassword(password, user.password_hash)
      if (!valid) {
        await logAudit({
          event: 'user.login_failed',
          metadata: { reason: 'wrong_password', nickname },
          request,
        })
        return NextResponse.json({ error: 'Şifre hatalı' }, { status: 401 })
      }
    }

    await createSession(user.id)

    await logAudit({
      event: 'user.login',
      userId: user.id,
      metadata: { method: user.is_guest ? 'guest' : 'registered', nickname },
      request,
    })

    return NextResponse.json({ user: { id: user.id, nickname: user.nickname, is_guest: user.is_guest } })
  } catch (err) {
    await logAudit({
      event: 'error',
      metadata: { type: 'unhandled_error', error: String(err) },
      request,
    })
    return NextResponse.json({ error: 'Bir hata oluştu' }, { status: 500 })
  }
}
