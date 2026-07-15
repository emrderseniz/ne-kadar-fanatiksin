import { createClient } from '@/lib/supabase/server'
import { NextRequest } from 'next/server'

export type AuditEvent =
  | 'user.registered'
  | 'user.login'
  | 'user.login_failed'
  | 'user.logout'
  | 'team.selected'
  | 'score.updated'
  | 'session.started'
  | 'session.ended'
  | 'error'

interface AuditLogOptions {
  event: AuditEvent
  userId?: string | null
  teamId?: string | null
  metadata?: Record<string, unknown>
  request?: NextRequest
}

function getIpAddress(request?: NextRequest): string | null {
  if (!request) return null
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    null
  )
}

function getUserAgent(request?: NextRequest): string | null {
  if (!request) return null
  return request.headers.get('user-agent') || null
}

export async function logAudit(options: AuditLogOptions): Promise<void> {
  try {
    const supabase = await createClient()
    await supabase.from('audit_logs').insert({
      event: options.event,
      user_id: options.userId || null,
      team_id: options.teamId || null,
      metadata: options.metadata || {},
      ip_address: getIpAddress(options.request),
      user_agent: getUserAgent(options.request),
    })
  } catch {
    console.error('[Audit] Failed to write audit log:', options.event)
  }
}
