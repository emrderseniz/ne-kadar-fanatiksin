# Görev 5: Nickname ve Kullanıcı Sistemi

## Durum
☑

## Hedef
Kullanıcı girişi için nickname sistemi (guest + registered). Onay maili yok, sadece bilgi girişi yeterli.

## Adımlar
1. ✅ Supabase `users` tablosu oluşturuldu:
   - id (uuid)
   - nickname (unique, 3-20 karakter, harf/rakam/alt çizgi)
   - password_hash (nullable)
   - email (nullable)
   - phone (nullable)
   - team_id (foreign key → teams)
   - is_guest (boolean)
   - last_active_at (timestamp)
   - created_at (timestamp)

2. ✅ `app/api/auth/register/route.ts` — kayıt endpoint'i
   - Nickname + (email veya telefon) + şifre
   - Şifre hash'le (pbkdf2, salt:hash formatı)
   - Onay maili YOK, direkt aktif
   - Akıllı kayıt: Mevcut nickname otomatik giriş

3. ✅ `app/api/auth/login/route.ts` — giriş endpoint'i
   - Nickname + şifre (registered)
   - Sadece nickname (guest)

4. ✅ `components/NicknameModal.tsx` — nickname giriş popup'ı
   - İlk girişte göster
   - Guest: sadece nickname
   - "Kayıt ol" seçeneği: nickname + email/telefon + şifre
   - Akıllı kayıt: requiresPassword state'i

5. ✅ `lib/auth/index.ts` — auth helper fonksiyonları
   - Cookie/localStorage ile oturum yönetimi
   - "Beni Hatırla" (30 gün)
   - hashPassword, verifyPassword, validateNickname
   - createSession, getSession, clearSession, getCurrentUser

6. ⚠️ Guest kullanıcı 30 gün aktif olmazsa nickname serbest kalır (YAPILACAK)

## Doğrulama
- [x] `users` tablosu Supabase'de oluşturuldu
- [x] Guest kayıt: sadece nickname ile giriş yapılıyor
- [x] Registered kayıt: nickname + email/telefon + şifre
- [x] Onay maili YOK, direkt aktif
- [x] Nickname benzersiz kontrolü
- [x] Oturum cookie/localStorage'da tutuluyor
- [x] `npx next build` başarılı

## Notlar
- ⚠️ Şifre sıfırlama: email/telefon ile (sonraki faz)
- ⚠️ Guest → Registered upgrade: istediği zaman şifre ekleyebilir (yapılacak)
- ⚠️ Nickname kapma: 30 gün kuralı (yapılacak)
