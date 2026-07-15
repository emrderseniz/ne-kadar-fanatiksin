# Ne Kadar Fanatiksin

Taraftar katılım savaşı web uygulaması. Kullanıcılar bir spor takımı seçer, sayfa açıkken zamanlayıcı başlar ve puanlar birikir. Canlı leaderboard ile gerçek zamanlı rekabet.

## Hızlı Başlangıç

**Canlı Adres:** http://fanatiksin.cbsolutions.com.tr  
**Admin Panel:** http://fanatiksin.cbsolutions.com.tr/admin/login  
**Admin Kullanıcı:** `emre` / `admin123`

## Dokümantasyon

| Dosya | İçerik |
|-------|--------|
| [PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) | Proje konsepti, kullanıcı deneyimi, temel özellikler |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Teknik mimari, teknoloji stack, dosya yapısı |
| [DATABASE.md](docs/DATABASE.md) | Veritabanı şeması, tablolar, ilişkiler |
| [API.md](docs/API.md) | Tüm API endpoint'leri ve kullanımları |
| [INFRASTRUCTURE.md](docs/INFRASTRUCTURE.md) | Sunucu, deploy, DNS, Cloudflare bilgileri |
| [FEATURES.md](docs/FEATURES.md) | Tamamlanan özellikler (detaylı) |
| [ROADMAP.md](docs/ROADMAP.md) | Bekleyen özellikler, gelecek planları |
| [COMPLIANCE.md](docs/COMPLIANCE.md) | KVKK, 5651 uyumluluğu, yasal gereksinimler |
| [ADMIN.md](docs/ADMIN.md) | Admin paneli dokümantasyonu |

## Proje Durumu

**Tamamlanan:**
- ✅ Kullanıcı sistemi (guest + registered, akıllı kayıt)
- ✅ Timer sistemi (sayfa açıkken puan biriktirme)
- ✅ Leaderboard (Supabase Realtime)
- ✅ Dashboard (ana sayfa redesign)
- ✅ Metrik sistemi (session, daily, streak, ranking)
- ✅ Audit log sistemi
- ✅ Admin paneli
- ✅ KVKK ve 5651 uyumluluğu
- ✅ Kullanıcı profili

**Bekleyen:**
- ⚠️ Takım logoları ve renkleri
- ⚠️ Şifre sıfırlama
- ⚠️ Testler (Vitest + Playwright)
- ⚠️ Production deploy (fanatiksin.com)

## Geliştirme Ortamı

**Local:** Sadece dokümantasyon ve görev dosyaları  
**Sunucu:** Tüm kod `/opt/fanatik/` altında çalışıyor

**SSH Bağlantısı:**
```bash
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com
```

**Sunucuda Komut Çalıştırma:**
```bash
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com \
  "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \. \"\$NVM_DIR/nvm.sh\" && \
  cd /opt/fanatik && <komut>"
```

## Teknoloji Stack

- **Frontend:** Next.js 16.2.10 (App Router) + TypeScript + Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Realtime:** Supabase Realtime
- **Process Manager:** PM2
- **Web Server:** Nginx (reverse proxy)
- **Hosting:** AWS EC2 (Debian 13, aarch64)
- **DNS:** Cloudflare

## Yeni Session Başlatma

Yeni bir session başlattığında tek yapman gereken:

```
Selam, SESSION_START.md dosyasını oku
```

Bu dosya projenin tüm teknik detaylarını, sunucu bilgilerini, mevcut durumu ve bekleyen işleri içerir. Agent otomatik olarak projeyi anlayıp geliştirmeye devam edebilir.
