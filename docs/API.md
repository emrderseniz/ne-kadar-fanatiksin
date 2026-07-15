# API Endpoints

**Son Güncelleme:** 15 Temmuz 2026

## Auth Endpoints

### POST /api/auth/register
Kayıt ol (akıllı kayıt)

**Request Body:**
```json
{
  "nickname": "john_doe",
  "isGuest": true,
  "teamId": "uuid",
  "kvkkAccepted": true,
  "email": "john@example.com",
  "phone": "5551234567",
  "password": "securepassword"
}
```

**Response (Başarılı - Yeni Kullanıcı):**
```json
{
  "user": {
    "id": "uuid",
    "nickname": "john_doe",
    "is_guest": true
  }
}
```

**Response (Mevcut Guest - Otomatik Giriş):**
```json
{
  "user": {
    "id": "uuid",
    "nickname": "john_doe",
    "is_guest": true
  }
}
```

**Response (Mevcut Registered - Şifre Gerekli):**
```json
{
  "requiresPassword": true,
  "message": "Bu nickname kayitli. Sifrenizi girin."
}
```

**Hata Durumları:**
- `400` - KVKK onaylanmadı
- `400` - Nickname validasyon hatası
- `400` - Email/telefon gerekli (registered için)
- `500` - Veritabanı hatası

**Audit Log:**
- `user.registered` - Yeni kullanıcı
- `user.login` - Mevcut guest otomatik giriş
- `user.login_failed` - KVKK onaylanmadı, validasyon hatası

---

### POST /api/auth/login
Giriş yap

**Request Body:**
```json
{
  "nickname": "john_doe",
  "password": "securepassword"
}
```

**Response (Başarılı):**
```json
{
  "user": {
    "id": "uuid",
    "nickname": "john_doe",
    "is_guest": false
  }
}
```

**Hata Durumları:**
- `400` - Nickname gerekli
- `400` - Şifre gerekli
- `401` - Şifre hatalı
- `404` - Kullanıcı bulunamadı
- `500` - Sunucu hatası

**Audit Log:**
- `user.login` - Başarılı giriş
- `user.login_failed` - Başarısız giriş (yanlış şifre, kullanıcı yok)

---

### POST /api/auth/logout
Çıkış yap

**Request:** Boş body

**Response (Başarılı):**
```json
{
  "success": true
}
```

**Audit Log:**
- `user.logout` - Çıkış yapıldı

---

## Admin Endpoints

### GET /api/admin/stats
Dashboard istatistikleri

**Auth:** `users.is_admin = true` gerekli (session cookie)

**Response:**
```json
{
  "users": {
    "total": 100,
    "guests": 80,
    "registered": 20,
    "admins": 1,
    "activeNow": 5
  },
  "logs": {
    "audit": 500,
    "access": 10000
  },
  "recentUsers": [
    {
      "id": "uuid",
      "nickname": "john",
      "is_guest": true,
      "is_admin": false,
      "last_active_at": "2026-07-15T10:00:00Z",
      "created_at": "2026-07-15T09:00:00Z"
    }
  ],
  "topTeams": [
    {
      "team_id": "uuid",
      "name": "Galatasaray",
      "score": 10000
    }
  ]
}
```

---

### GET /api/admin/users
Kullanıcı listesi

**Auth:** `users.is_admin = true` gerekli

**Query Parameters:**
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)
- `search` - Nickname'de ara

**Response:**
```json
{
  "users": [
    {
      "id": "uuid",
      "nickname": "john",
      "email": "john@example.com",
      "phone": null,
      "is_guest": true,
      "is_admin": false,
      "team_id": "uuid",
      "last_active_at": "2026-07-15T10:00:00Z",
      "kvkk_accepted_at": "2026-07-15T09:00:00Z",
      "created_at": "2026-07-15T09:00:00Z"
    }
  ],
  "total": 100,
  "limit": 100,
  "offset": 0
}
```

---

### PATCH /api/admin/users
Admin yetkisi güncelleme

**Auth:** `users.is_admin = true` gerekli

**Request Body:**
```json
{
  "userId": "uuid",
  "isAdmin": true
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "nickname": "john",
    "is_admin": true
  }
}
```

---

### GET /api/admin/audit-logs
Audit loglar

**Auth:** `users.is_admin = true` gerekli

**Query Parameters:**
- `event` - Event tipine göre filtrele (örn: "user.login")
- `userId` - Kullanıcıya göre filtrele
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)

**Response:**
```json
{
  "logs": [
    {
      "id": "uuid",
      "event": "user.login",
      "user_id": "uuid",
      "team_id": null,
      "metadata": {
        "method": "guest_auto",
        "nickname": "john"
      },
      "ip_address": "192.168.1.1",
      "user_agent": "Mozilla/5.0...",
      "created_at": "2026-07-15T10:00:00Z"
    }
  ],
  "total": 500,
  "limit": 100,
  "offset": 0
}
```

---

### GET /api/admin/access-logs
Erişim logları (5651)

**Auth:** `users.is_admin = true` gerekli

**Query Parameters:**
- `ip` - IP adresine göre filtrele
- `userId` - Kullanıcıya göre filtrele
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)

**Response:**
```json
{
  "logs": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "ip_address": "192.168.1.1",
      "user_agent": "Mozilla/5.0...",
      "request_path": "/profile",
      "request_method": "GET",
      "status_code": 200,
      "referrer": null,
      "created_at": "2026-07-15T10:00:00Z"
    }
  ],
  "total": 10000,
  "limit": 100,
  "offset": 0
}
```

---

## Game Endpoints

### POST /api/score/update
Puan güncelle

**Auth:** Session cookie gerekli

**Request Body:**
```json
{
  "teamId": "uuid",
  "scoreIncrement": 5
}
```

**Response (Başarılı):**
```json
{
  "success": true
}
```

**Davranış:**
- `team_scores` tablosunda upsert (team_id + user_id için)
- `users.last_active_at` güncellenir
- Hata durumunda `500` döner

---

### GET /api/leaderboard
Leaderboard

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Galatasaray",
    "key": "galatasaray",
    "logo_url": null,
    "color": null,
    "total_score": 10000,
    "active_fans": 5
  }
]
```

**Davranış:**
- Tüm takımları toplam puana göre sıralı döndürür
- Aktif taraftar sayısı (son 60sn içinde aktif olan)
- Realtime subscription ile otomatik güncellenir

---

### POST /api/sessions
Session başlat

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "session": {
    "id": "uuid",
    "user_id": "uuid",
    "started_at": "2026-07-15T10:00:00Z",
    "ended_at": null,
    "duration_seconds": 0,
    "points_earned": 0
  }
}
```

**Audit Log:**
- `session.started`

---

### PATCH /api/sessions
Session güncelle

**Auth:** Session cookie gerekli

**Request Body:**
```json
{
  "sessionId": "uuid",
  "durationSeconds": 300,
  "pointsEarned": 50,
  "ended": false
}
```

**Response:**
```json
{
  "session": {
    "id": "uuid",
    "user_id": "uuid",
    "started_at": "2026-07-15T10:00:00Z",
    "ended_at": null,
    "duration_seconds": 300,
    "points_earned": 50
  }
}
```

**Audit Log:**
- `session.ended` (ended=true olduğunda)

---

### GET /api/sessions
Aktif session getir

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "session": {
    "id": "uuid",
    "user_id": "uuid",
    "started_at": "2026-07-15T10:00:00Z",
    "ended_at": null,
    "duration_seconds": 300,
    "points_earned": 50
  }
}
```

**Not:** `ended_at IS NULL` olan en son session döner.

---

### POST /api/stats/daily
Günlük istatistik güncelle

**Auth:** Session cookie gerekli

**Request Body:**
```json
{
  "pointsEarned": 50,
  "activeSeconds": 300
}
```

**Response:**
```json
{
  "stats": {
    "id": "uuid",
    "user_id": "uuid",
    "date": "2026-07-15",
    "points_earned": 50,
    "active_seconds": 300,
    "login_count": 1
  }
}
```

**Davranış:**
- Günlük istatistikleri günceller (upsert)
- `login_count` otomatik artırılır

---

### GET /api/stats/daily
Günlük istatistik getir

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "stats": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "date": "2026-07-15",
      "points_earned": 50,
      "active_seconds": 300,
      "login_count": 1
    }
  ]
}
```

---

### POST /api/stats/streaks
Streak güncelle

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "streak": {
    "id": "uuid",
    "user_id": "uuid",
    "current_streak": 5,
    "longest_streak": 10,
    "last_login_date": "2026-07-15"
  }
}
```

---

### GET /api/stats/streaks
Streak getir

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "streak": {
    "id": "uuid",
    "user_id": "uuid",
    "current_streak": 5,
    "longest_streak": 10,
    "last_login_date": "2026-07-15"
  }
}
```

---

### POST /api/stats/ranking
Sıralama geçmişi güncelle

**Auth:** Session cookie gerekli

**Request Body:**
```json
{
  "globalRank": 10,
  "teamRank": 3,
  "pointsTotal": 1000
}
```

**Response:**
```json
{
  "ranking": {
    "id": "uuid",
    "user_id": "uuid",
    "date": "2026-07-15",
    "global_rank": 10,
    "team_rank": 3,
    "points_total": 1000
  }
}
```

---

### GET /api/stats/ranking
Sıralama geçmişi getir

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "rankings": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "date": "2026-07-15",
      "global_rank": 10,
      "team_rank": 3,
      "points_total": 1000
    }
  ]
}
```

---

### GET /api/profile
Kullanıcı profili

**Auth:** Session cookie gerekli

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "nickname": "john",
    "is_guest": false,
    "is_admin": false,
    "team": {
      "id": "uuid",
      "name": "Galatasaray",
      "key": "galatasaray",
      "logo_url": null,
      "color": null
    }
  },
  "stats": {
    "totalPoints": 1000,
    "totalActiveSeconds": 3600,
    "currentStreak": 5,
    "longestStreak": 10,
    "lastLoginDate": "2026-07-15"
  },
  "dailyStats": [
    {
      "date": "2026-07-15",
      "points_earned": 100,
      "active_seconds": 600,
      "login_count": 1
    }
  ],
  "recentSessions": [
    {
      "started_at": "2026-07-15T10:00:00Z",
      "ended_at": "2026-07-15T11:00:00Z",
      "duration_seconds": 3600,
      "points_earned": 100
    }
  ]
}
```

---

## Authentication

Tüm auth gerektiren endpoint'ler `fanatik_session` cookie'si ile doğrulanır.

**Cookie Format:**
```
fanatik_session=<user_id>
```

**Cookie Özellikleri:**
- `httpOnly: true`
- `secure: false` (HTTP için)
- `sameSite: lax`
- `maxAge: 2592000` (30 gün)
- `path: /`

**Yetkilendirme Kontrolü:**
```typescript
const user = await getCurrentUser()
if (!user) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
```

**Admin Yetkisi Kontrolü:**
```typescript
const auth = await requireAdmin()
if ('error' in auth) {
  return NextResponse.json({ error: auth.error }, { status: auth.status })
}
```

---

## Hata Kodları

| Kod | Açıklama |
|-----|----------|
| `400` | Bad Request (validasyon hatası) |
| `401` | Unauthorized (session yok) |
| `403` | Forbidden (admin yetkisi yok) |
| `404` | Not Found (kullanıcı/team yok) |
| `500` | Internal Server Error |

---

## Rate Limiting

Şu an rate limiting yok. Gelecekte eklenebilir.

---

## CORS

CORS ayarları Next.js tarafından otomatik yönetilir. Aynı origin'den gelen istekler izinlidir.
