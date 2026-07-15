# Görev 2: Supabase Kurulumu ve Environment

## Durum
☑

## Hedef
Supabase projesi oluştur, client library kur ve environment dosyalarını yapılandır.

## Adımlar
1. `pnpm add @supabase/supabase-js` çalıştır
2. Supabase projesi oluştur (veya mevcut projeyi kullan)
3. `.env.local` dosyası oluştur:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   ```
4. `.env.example` dosyası oluştur (placeholder değerlerle)
5. `lib/supabase/client.ts` — browser client
6. `lib/supabase/server.ts` — server client

## Doğrulama
- [x] `@supabase/supabase-js` ve `@supabase/ssr` package.json'da var
- [x] `.env.local` mevcut, gerçek değerler var (gitignore'da)
- [x] `.env.example` mevcut, placeholder değerler var
- [x] `lib/supabase/client.ts` ve `server.ts` import edilebiliyor
- [x] `pnpm build` başarılı
- [x] Supabase bağlantısı test edildi (anon key ile query çalışıyor)

## Notlar
- `.env.local` asla commit edilmez
- Client-side vars `NEXT_PUBLIC_` prefix ile

---

**✅ TAMAMLANDI** - 14 Temmuz 2026
