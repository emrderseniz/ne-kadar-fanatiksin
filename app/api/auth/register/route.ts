import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { hashPassword, validateNickname, createSession } from '@/lib/auth'
import { logAudit } from '@/lib/audit'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nickname, password, email, phone, teamId, isGuest, kvkkAccepted } = body

    if (!kvkkAccepted) {
      await logAudit({
        event: 'user.login_failed',
        metadata: { 
          reason: 'kvkk_not_accepted', 
          nickname: nickname || 'unknown',
          isGuest: isGuest || false
        },
        request,
      })
      return NextResponse.json({ error: 'Gizlilik politikasi ve kullanim kosullari kabul edilmeli' }, { status: 400 })
    }

    const validation = validateNickname(nickname)
    if (!validation.valid) {
      await logAudit({
        event: 'user.login_failed',
        metadata: { 
          type: 'validation_failed', 
          field: 'nickname', 
          error: validation.error,
          nickname: nickname || 'unknown'
        },
        request,
      })
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: existing } = await supabase
      .from('users')
      .select('id, nickname, is_guest, password_hash')
      .eq('nickname', nickname)
      .single()

    if (existing) {
      if (existing.is_guest) {
        await createSession(existing.id)
        await logAudit({
          event: 'user.login',
          userId: existing.id,
          metadata: { method: 'guest_auto', nickname },
          request,
        })
        return NextResponse.json({ 
          user: { id: existing.id, nickname: existing.nickname, is_guest: true }
        })
      } else {
        await logAudit({
          event: 'user.login_failed',
          metadata: { reason: 'requires_password', nickname },
          request,
        })
        return NextResponse.json({ 
          requiresPassword: true,
          message: 'Bu nickname kayitli. Sifrenizi girin.'
        })
      }
    }

    let passwordHash = null
    if (!isGuest && password) {
      passwordHash = await hashPassword(password)
    }

    if (!isGuest && !email && !phone) {
      await logAudit({
        event: 'user.login_failed',
        metadata: { 
          type: 'validation_failed', 
          reason: 'email_or_phone_required',
          nickname: nickname || 'unknown'
        },
        request,
      })
      return NextResponse.json({ error: 'Kayitli kullanici icin email veya telefon gerekli' }, { status: 400 })
    }

    const { data: user, error } = await supabase
      .from('users')
      .insert({
        nickname,
        password_hash: passwordHash,
        email: email || null,
        phone: phone || null,
        team_id: teamId || null,
        is_guest: isGuest !== false,
        kvkk_accepted_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      await logAudit({
        event: 'error',
        metadata: { 
          type: 'db_error', 
          table: 'users', 
          error: error.message,
          nickname: nickname || 'unknown'
        },
        request,
      })
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    await createSession(user.id)

    await logAudit({
      event: 'user.registered',
      userId: user.id,
      teamId: teamId || null,
      metadata: { is_guest: isGuest !== false, nickname, kvkk_accepted: true },
      request,
    })

    return NextResponse.json({ user: { id: user.id, nickname: user.nickname, is_guest: user.is_guest } })
  } catch (err) {
    await logAudit({
      event: 'error',
      metadata: { type: 'unhandled_error', error: String(err) },
      request,
    })
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
