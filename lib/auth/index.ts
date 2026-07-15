import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import crypto from 'crypto'

const SALT_ROUNDS = 12
const SESSION_COOKIE = 'fanatik_session'
const SESSION_MAX_AGE = 30 * 24 * 60 * 60

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.pbkdf2Sync(password, salt, SALT_ROUNDS * 1000, 64, 'sha512').toString('hex')
  return `${salt}:${hash}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(':')
  const verifyHash = crypto.pbkdf2Sync(password, salt, SALT_ROUNDS * 1000, 64, 'sha512').toString('hex')
  return hash === verifyHash
}

export function validateNickname(nickname: string): { valid: boolean; error?: string } {
  if (nickname.length < 3) return { valid: false, error: 'Nickname en az 3 karakter olmalı' }
  if (nickname.length > 20) return { valid: false, error: 'Nickname en fazla 20 karakter olabilir' }
  if (!/^[a-zA-Z0-9_]+$/.test(nickname)) return { valid: false, error: 'Nickname sadece harf, rakam ve alt çizgi içerebilir' }
  return { valid: true }
}

export async function createSession(userId: string) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, userId, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: SESSION_MAX_AGE,
    path: '/',
  })
}

export async function getSession(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get(SESSION_COOKIE)?.value || null
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function getCurrentUser() {
  const userId = await getSession()
  if (!userId) return null

  const supabase = await createClient()
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error || !user) return null
  return user
}
