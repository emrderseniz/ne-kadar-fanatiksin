import { NextRequest, NextResponse } from 'next/server'
import { clearSession, getCurrentUser } from '@/lib/auth'
import { logAudit } from '@/lib/audit'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    await clearSession()

    if (user) {
      await logAudit({
        event: 'user.logout',
        userId: user.id,
        metadata: { nickname: user.nickname },
        request,
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    await logAudit({
      event: 'error',
      metadata: { type: 'unhandled_error', error: String(err) },
      request,
    })
    return NextResponse.json({ error: 'Bir hata olustu' }, { status: 500 })
  }
}
