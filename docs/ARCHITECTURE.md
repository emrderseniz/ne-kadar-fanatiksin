# Teknik Mimari

**Son Güncelleme:** 15 Temmuz 2026

## Teknoloji Stack

### Frontend
- **Framework:** Next.js 16.2.10 (App Router)
- **Dil:** TypeScript
- **Stil:** Tailwind CSS
- **State Management:** React hooks (useState, useEffect, useRef)

### Backend
- **API Routes:** Next.js API Routes (app/api/)
- **Authentication:** Custom session-based auth (cookie + localStorage)
- **Password Hashing:** pbkdf2 (salt:hash formatı)

### Database
- **Provider:** Supabase (PostgreSQL)
- **Client:** @supabase/supabase-js 2.110.4
- **SSR:** @supabase/ssr 0.12.1
- **Realtime:** Supabase Realtime (WebSocket)

### Infrastructure
- **Hosting:** AWS EC2 (Debian 13, aarch64)
- **Process Manager:** PM2 v7.0.3
- **Web Server:** Nginx (reverse proxy)
- **DNS:** Cloudflare
- **Node.js:** v22.23.1 (nvm ile)
- **Package Manager:** pnpm v11.13.0

## Dosya Yapısı

```
/opt/fanatik/
├── app/
│   ├── page.tsx                    # Ana sayfa (server component)
│   ├── HomePageClient.tsx          # Ana sayfa client component
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global stiller
│   │
│   ├── admin/
│   │   ├── login/page.tsx          # Admin giriş sayfası
│   │   ├── layout.tsx              # Admin layout (sidebar)
│   │   ├── page.tsx                # Admin dashboard
│   │   ├── logs/page.tsx           # Audit log görüntüleyici
│   │   ├── users/page.tsx          # Kullanıcı yönetimi
│   │   └── access-logs/page.tsx    # Erişim logları (5651)
│   │
│   ├── profile/
│   │   └── page.tsx                # Kullanıcı profil sayfası
│   │
│   ├── privacy/
│   │   └── page.tsx                # Gizlilik politikası (KVKK)
│   │
│   ├── terms/
│   │   └── page.tsx                # Kullanım koşulları
│   │
│   └── api/
│       ├── auth/
│       │   ├── register/route.ts   # Kayıt ol (akıllı kayıt)
│       │   ├── login/route.ts      # Giriş yap
│       │   └── logout/route.ts     # Çıkış yap
│       │
│       ├── admin/
│       │   ├── stats/route.ts      # Dashboard istatistikleri
│       │   ├── users/route.ts      # Kullanıcı yönetimi
│       │   ├── audit-logs/route.ts # Audit loglar
│       │   └── access-logs/route.ts # Erişim logları
│       │
│       ├── score/
│       │   └── update/route.ts     # Puan güncelle
│       │
│       ├── sessions/
│       │   └── route.ts            # Session yönetimi
│       │
│       ├── stats/
│       │   ├── daily/route.ts      # Günlük istatistikler
│       │   ├── streaks/route.ts    # Streak takibi
│       │   └── ranking/route.ts    # Sıralama geçmişi
│       │
│       ├── leaderboard/
│       │   └── route.ts            # Leaderboard
│       │
│       └── profile/
│           └── route.ts            # Kullanıcı profili
│
├── components/
│   ├── TeamCard.tsx                # Takım kartı
│   ├── TeamGrid.tsx                # Takım grid layout
│   ├── TeamSelectionModal.tsx      # Takım seçim modal
│   ├── NicknameModal.tsx           # Nickname giriş modal
│   ├── TimerCard.tsx               # Timer card (puan, süre)
│   ├── Leaderboard.tsx             # Leaderboard tablosu
│   ├── useTimer.ts                 # Timer hook
│   └── useSession.ts               # Session tracking hook
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser Supabase client
│   │   └── server.ts               # Server Supabase client
│   │
│   ├── auth/
│   │   └── index.ts                # Auth helper fonksiyonları
│   │
│   ├── audit.ts                    # Audit log helper
│   └── adminAuth.ts                # Admin yetki kontrolü
│
├── middleware.ts                    # Access log middleware (5651)
├── next.config.ts                   # Next.js config
├── tsconfig.json                    # TypeScript config
├── tailwind.config.ts               # Tailwind config
├── package.json                     # Dependencies
├── .env.local                       # Environment variables (gerçek)
└── .env.example                     # Environment variables (şablon)
```

## Component Yapısı

### Server Components
- `app/page.tsx` - Takım listesini Supabase'den çeker
- `app/layout.tsx` - Root layout, metadata

### Client Components
- `app/HomePageClient.tsx` - İki modlu ana sayfa (giriş yapmamış/giriş yapmış)
- `components/TeamCard.tsx` - Tek bir takım kartı
- `components/TeamGrid.tsx` - Takım grid layout
- `components/TeamSelectionModal.tsx` - Takım seçim modal
- `components/NicknameModal.tsx` - Nickname giriş modal (guest + registered)
- `components/TimerCard.tsx` - Timer card (puan, süre, takım bilgisi)
- `components/Leaderboard.tsx` - Leaderboard tablosu (Realtime)
- `components/useTimer.ts` - Timer hook (her saniye +1 puan)
- `components/useSession.ts` - Session tracking hook

## API Endpoint Yapısı

### Auth Endpoints
- `POST /api/auth/register` - Kayıt ol (akıllı kayıt)
- `POST /api/auth/login` - Giriş yap
- `POST /api/auth/logout` - Çıkış yap

### Admin Endpoints
- `GET /api/admin/stats` - Dashboard istatistikleri
- `GET /api/admin/users` - Kullanıcı listesi
- `PATCH /api/admin/users` - Admin yetkisi güncelleme
- `GET /api/admin/audit-logs` - Audit loglar
- `GET /api/admin/access-logs` - Erişim logları

### Game Endpoints
- `POST /api/score/update` - Puan güncelle
- `GET /api/leaderboard` - Leaderboard
- `POST/PATCH/GET /api/sessions` - Session yönetimi
- `POST/GET /api/stats/daily` - Günlük istatistikler
- `POST/GET /api/stats/streaks` - Streak takibi
- `POST/GET /api/stats/ranking` - Sıralama geçmişi
- `GET /api/profile` - Kullanıcı profili

## Authentication Flow

### Session Yönetimi
1. Kullanıcı kayıt/giriş yapar
2. Backend `fanatik_session` cookie'si oluşturur (httpOnly, secure=false)
3. Cookie'de user_id saklanır
4. Her istekte cookie okunur, kullanıcı doğrulanır

### Şifre Hashleme
```typescript
// Hash oluşturma
const salt = crypto.randomBytes(16).toString('hex')
const hash = crypto.pbkdf2Sync(password, salt, 12000, 64, 'sha512').toString('hex')
const passwordHash = `${salt}:${hash}`

// Hash doğrulama
const [salt, hash] = stored.split(':')
const verifyHash = crypto.pbkdf2Sync(password, salt, 12000, 64, 'sha512').toString('hex')
const isValid = hash === verifyHash
```

### Akıllı Kayıt Akışı
1. Kullanıcı nickname girer → "Hızlı Başla"
2. Backend kontrol eder:
   - Nickname yok → Yeni guest oluştur → Session oluştur
   - Nickname var + guest → Otomatik giriş (session oluştur)
   - Nickname var + registered → `{ requiresPassword: true }` döndür
3. Frontend şifre input'u açar
4. Kullanıcı şifre girer → `/api/auth/login` → Session oluştur

## Realtime Subscriptions

### Leaderboard
```typescript
supabase
  .channel('leaderboard-changes')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'team_scores' }, fetchLeaderboard)
  .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'users' }, fetchLeaderboard)
  .subscribe()
```

### Aktif Taraftar Sayısı
- Son 60 saniye içinde `users.last_active_at` güncellenen kullanıcılar
- `COUNT(DISTINCT user_id)` ile hesaplanır

## Middleware (5651 Uyumluluğu)

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown'
  const userAgent = request.headers.get('user-agent') || ''
  const path = request.nextUrl.pathname
  const method = request.method

  // Her sayfa erişimini access_logs tablosuna kaydet
  fetch(`${supabaseUrl}/rest/v1/access_logs`, {
    method: 'POST',
    body: JSON.stringify({ ip_address: ip, user_agent: userAgent, request_path: path, request_method: method }),
  })

  return NextResponse.next()
}
```

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://ydqhjxfnvkdherwdmqpr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
ADMIN_API_KEY=<admin-api-key>
```

## Build ve Deploy

### Local Build
```bash
npx next build
```

### PM2 ile Başlatma
```bash
pm2 restart fanatik --update-env
```

### Nginx Reverse Proxy
```nginx
server {
  listen 80;
  server_name fanatiksin.cbsolutions.com.tr;
  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

## Performans Optimizasyonları

### Timer Sistemi
- Her saniye +1 puan (lokal state)
- Her 5 saniyede bir Supabase'e batch yazma
- Visibility API: sayfa gizlendiğinde durur, görünür olduğunda devam eder
- localStorage ile offline süre takibi
- `beforeunload` ile son batch'i sendBeacon ile gönderir

### Leaderboard
- Supabase Realtime subscription
- Puan değişince UI anında güncelle
- Unmount'ta subscription temizle (memory leak önleme)
- İlk 3 takım için özel renkler

### Session Tracking
- Session başlatma (POST /api/sessions)
- Her 5 saniyede bir güncelleme (PATCH /api/sessions)
- beforeunload ile session kapatma
