import { getCurrentUser } from '@/lib/auth'

export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user) return { error: 'Unauthorized', status: 401 } as const
  if (!user.is_admin) return { error: 'Forbidden: Admin yetkisi gerekli', status: 403 } as const
  return { user } as const
}
