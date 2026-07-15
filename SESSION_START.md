# Ne Kadar Fanatiksin - Session Başlangıç Rehberi

Bu dosyayı okuduğuna göre, projede geliştirmeye devam edeceğiz. İşte bilmen gereken her şey:

## Proje Nedir?

Taraftar katılım savaşı web uygulaması. Kullanıcılar bir spor takımı seçer, sayfa açıkken timer başlar ve puanlar birikir. Canlı leaderboard ile gerçek zamanlı rekabet.

## Önemli Dosyalar (Sırayla Oku)

1. **README.md** - Genel bakış, hızlı başlangıç
2. **docs/PROJECT_OVERVIEW.md** - Konsept, kullanıcı deneyimi
3. **docs/ARCHITECTURE.md** - Teknik mimari, dosya yapısı, authentication flow
4. **docs/DATABASE.md** - 9 tablo, ilişkiler, query örnekleri
5. **docs/API.md** - Tüm endpoint'ler, request/response örnekleri
6. **docs/ROADMAP.md** - Bekleyen işler, öncelik sırası
7. **docs/FEATURES.md** - Tamamlanan 18 özellik (detaylı)
8. **docs/ADMIN.md** - Admin paneli, audit loglar
9. **docs/COMPLIANCE.md** - KVKK, 5651 uyumluluğu
10. **docs/INFRASTRUCTURE.md** - Sunucu, deploy, DNS, Nginx

## Sunucu Bilgileri

- **SSH:** `ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com`
- **Proje dizini:** `/opt/fanatik/`
- **Node.js:** v22.23.1 (nvm ile)
- **PM2:** `pm2 restart fanatik --update-env`

**Sunucuda komut çalıştırma:**
```bash
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com \
  "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \. \"\$NVM_DIR/nvm.sh\" && \
  cd /opt/fanatik && <komut>"
```

## Canlı Adresler

- **Ana Site:** http://fanatiksin.cbsolutions.com.tr
- **Admin Panel:** http://fanatiksin.cbsolutions.com.tr/admin/login
- **Admin Kullanıcı:** `emre` / `admin123`

## Teknoloji Stack

- Next.js 16.2.10 (App Router) + TypeScript + Tailwind CSS
- Supabase (PostgreSQL + Realtime)
- PM2 + Nginx (reverse proxy)
- AWS EC2 (Debian 13, aarch64)

## Mevcut Durum

✅ 18 ana özellik tamamlandı:
- Kullanıcı sistemi (guest + registered, akıllı kayıt)
- Timer sistemi (her saniye +1 puan)
- Leaderboard (Supabase Realtime)
- Dashboard (ana sayfa redesign)
- Metrik sistemi (session, daily, streak, ranking)
- Audit log sistemi
- Admin paneli (dashboard, loglar, kullanıcı yönetimi)
- KVKK ve 5651 uyumluluğu
- Kullanıcı profili (motivasyon mesajları)

## Bekleyen İşler (Öncelik Sırası)

1. **Takım logoları ve renkleri** (Yüksek) - Supabase'e eklenecek
2. **Şifre sıfırlama** (Yüksek) - Email/telefon ile
3. **Testler** (Yüksek) - Vitest + Playwright
4. **Production deploy** (Yüksek) - fanatiksin.com
5. **Leaderboard puan artışı** (Orta) - Son 1 dakika
6. **Mini şovlar** (Orta) - Streak, sıralama bildirimleri
7. **Responsive iyileştirmeler** (Orta)
8. **Push notification** (Orta) - PWA
9. **Rozetler** (Orta) - Başarımlar

## Geliştirme Akışı

1. Kod sunucuda `/opt/fanatik/` altında
2. Değişiklik yap → `npx next build` → `pm2 restart fanatik --update-env`
3. Test et → http://fanatiksin.cbsolutions.com.tr
4. Local'de sadece dokümantasyon var

## Veritabanı

**Supabase:** https://ydqhjxfnvkdherwdmqpr.supabase.co  
**Management API Token:** `[SUPABASE_MANAGEMENT_API_TOKEN]`

**Tablolar:** teams, users, team_scores, sessions, daily_stats, streaks, ranking_history, audit_logs, access_logs

## Önemli Notlar

- **Middleware:** Her sayfa erişimi `access_logs` tablosuna kaydedilir (5651 uyumluluğu)
- **Admin yetkisi:** `users.is_admin = true` gerekli
- **Session:** Cookie-based (`fanatik_session`), httpOnly, secure=false (HTTP için)
- **Realtime:** Supabase Realtime ile leaderboard otomatik güncellenir
- **Audit log:** Tüm önemli olaylar `audit_logs` tablosuna kaydedilir

## Sıradaki Adım

Kullanıcıdan ne yapmak istediğini öğren ve ilgili `docs/` dosyasını oku. Örneğin:
- "Şifre sıfırlama eklemek istiyorum" → `docs/API.md` ve `docs/ARCHITECTURE.md`
- "Admin paneline yeni özellik eklemek istiyorum" → `docs/ADMIN.md`
- "Veritabanı şemasını değiştirmek istiyorum" → `docs/DATABASE.md`

Hazırsın! Başlayalım.
