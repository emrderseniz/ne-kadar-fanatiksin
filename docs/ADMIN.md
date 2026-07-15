# Admin Paneli

**Son Güncelleme:** 15 Temmuz 2026

## Erişim

**URL:** http://fanatiksin.cbsolutions.com.tr/admin/login  
**Giriş Sayfası:** `/admin/login`  
**Dashboard:** `/admin`

### Admin Kullanıcı

**Nickname:** `emre`  
**Şifre:** `admin123`  
**Yetki:** `is_admin = true`

---

## Sayfalar

### 1. Giriş Sayfası (`/admin/login`)

**Özellikler:**
- Nickname + şifre ile giriş
- Admin yetkisi kontrolü
- Başarılı girişte `/admin`'e yönlendirme
- Hata mesajları

**Akış:**
1. Kullanıcı nickname + şifre girer
2. `POST /api/auth/login` → Session oluşturulur
3. `GET /api/admin/stats` → Admin yetkisi kontrol edilir
4. Yetkili ise `/admin`'e yönlendirilir
5. Yetkisiz ise "Admin yetkisi gerekli" hatası

---

### 2. Dashboard (`/admin`)

**İstatistikler:**
- Toplam kullanıcı sayısı
- Guest / Kayıtlı kullanıcı dağılımı
- Admin sayısı
- Aktif kullanıcılar (son 60 saniye)
- Audit log sayısı
- Erişim log sayısı

**Son Kayıtlı Kullanıcılar:**
- Son 5 kullanıcı
- Nickname, tip (guest/registered), kayıt tarihi

**En Yüksek Puanlı Takımlar:**
- Top 5 takım
- Takım adı, toplam puan

---

### 3. Audit Loglar (`/admin/logs`)

**Özellikler:**
- Tüm audit logları listeler
- Event tipine göre filtreleme
- Pagination (50 kayıt/sayfa)
- Satıra tıklayınca detay açılır

**Event Tipleri:**
| Event | Açıklama |
|-------|----------|
| `user.registered` | Yeni kullanıcı kaydı |
| `user.login` | Giriş başarılı |
| `user.login_failed` | Giriş başarısız |
| `user.logout` | Çıkış yapıldı |
| `team.selected` | Takım seçildi |
| `score.updated` | Puan güncellendi |
| `session.started` | Session başladı |
| `session.ended` | Session kapandı |
| `error` | Hata |

**Detay Görünümü:**
- Log ID
- User ID
- Team ID
- User Agent
- Metadata (JSON)
- IP Adresi
- Zaman

**Filtreleme:**
- Event tipine göre (örn: sadece `user.login_failed`)
- Kullanıcıya göre (userId)

**Troubleshooting:**
- "Sebep / Detay" kolonu hata nedenlerini gösterir
- Örnek: "KVKK onaylanmadı", "Yanlış şifre", "Validasyon hatası"

---

### 4. Kullanıcı Yönetimi (`/admin/users`)

**Özellikler:**
- Tüm kullanıcıları listeler
- Nickname'de arama
- Pagination (50 kayıt/sayfa)
- Admin yetkisi verme/kaldırma

**Kullanıcı Bilgileri:**
- Nickname
- Tip (Guest / Kayıtlı)
- Email / Telefon
- Son aktif zaman
- Kayıt tarihi
- KVKK onay durumu
- Admin yetkisi

**İşlemler:**
- **Admin Yap:** Kullanıcıya admin yetkisi ver
- **Yetkiyi Kaldır:** Admin yetkisini kaldır

**Arama:**
- Nickname'de kısmi eşleşme (ILIKE)
- Örnek: "emre" → "emre", "emre2", "emre_test"

---

### 5. Erişim Logları (`/admin/access-logs`)

**Özellikler:**
- 5651 sayılı kanun gereği tutulan erişim kayıtları
- IP adresine göre filtreleme
- Pagination (50 kayıt/sayfa)
- 2 yıl saklama

**Log Bilgileri:**
- Zaman
- IP Adresi
- HTTP Metod (GET, POST, vb.)
- İstek Yolu (örn: "/profile")
- Status Kod (200, 404, vb.)
- User Agent

**Filtreleme:**
- IP adresine göre (örn: "192.168.1.1")
- Kullanıcıya göre (userId)

---

## API Endpoints

### GET /api/admin/stats
Dashboard istatistikleri

**Auth:** `users.is_admin = true` gerekli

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
  "recentUsers": [...],
  "topTeams": [...]
}
```

---

### GET /api/admin/users
Kullanıcı listesi

**Query Parameters:**
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)
- `search` - Nickname'de ara

**Response:**
```json
{
  "users": [...],
  "total": 100,
  "limit": 100,
  "offset": 0
}
```

---

### PATCH /api/admin/users
Admin yetkisi güncelleme

**Request:**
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

**Query Parameters:**
- `event` - Event tipine göre filtrele
- `userId` - Kullanıcıya göre filtrele
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)

**Response:**
```json
{
  "logs": [...],
  "total": 500,
  "limit": 100,
  "offset": 0
}
```

---

### GET /api/admin/access-logs
Erişim logları

**Query Parameters:**
- `ip` - IP adresine göre filtrele
- `userId` - Kullanıcıya göre filtrele
- `limit` - Sayfa başına kayıt (default: 100)
- `offset` - Offset (default: 0)

**Response:**
```json
{
  "logs": [...],
  "total": 10000,
  "limit": 100,
  "offset": 0
}
```

---

## Yetkilendirme

### Admin Kontrolü

**Helper Fonksiyon:** `lib/adminAuth.ts`

```typescript
export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user) return { error: 'Unauthorized', status: 401 }
  if (!user.is_admin) return { error: 'Forbidden: Admin yetkisi gerekli', status: 403 }
  return { user }
}
```

**Kullanım:**
```typescript
export async function GET() {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }
  // Admin yetkisi var, işleme devam et
}
```

---

## Layout

### Sidebar Navigasyon

```
┌─────────────────────────┐
│ Yonetim Paneli          │
│ emre                    │
├─────────────────────────┤
│ 📊 Dashboard            │
│ 📋 Audit Loglar         │
│ 👥 Kullanicilar         │
│ 🔒 Erisim Loglari       │
├─────────────────────────┤
│ ← Ana Sayfa             │
└─────────────────────────┘
```

**Aktif Sayfa:** Mavi arka plan  
**Diğer Sayfalar:** Gri, hover'da koyu gri

---

## Güvenlik

### Cookie

**Session Cookie:**
- `fanatik_session=<user_id>`
- HttpOnly: true
- Secure: false (HTTP için)
- SameSite: lax
- MaxAge: 2592000 (30 gün)

### Admin Yetkisi

- `users.is_admin = true` gerekli
- Session cookie ile doğrulama
- Tüm admin endpoint'leri korunmuş
- Yetkisiz erişim → 403 Forbidden

### Audit Log

- Tüm admin işlemleri audit log'a düşer
- IP adresi ve user agent kaydedilir
- Metadata'da işlem detayları saklanır

---

## Kullanım Senaryoları

### Senaryo 1: Başarısız Giriş İnceleme

1. `/admin/logs` sayfasına git
2. Event filtresinden "Giris Basarisiz" seç
3. Listeyi incele
4. Satıra tıkla, detayları gör
5. Metadata'da nedeni gör:
   - `kvkk_not_accepted` - KVKK onaylanmadı
   - `requires_password` - Şifre gerekli
   - `wrong_password` - Yanlış şifre
   - `validation_failed` - Validasyon hatası

### Senaryo 2: Kullanıcıya Admin Yetkisi Verme

1. `/admin/users` sayfasına git
2. Kullanıcıyı bul (arama yapabilirsin)
3. "Admin Yap" butonuna tıkla
4. Kullanıcı artık admin panele erişebilir

### Senaryo 3: Şüpheli IP İnceleme

1. `/admin/access-logs` sayfasına git
2. IP filtresine şüpheli IP'yi yaz
3. Tüm erişimleri listele
4. İstek yollarını ve zamanlarını incele
5. Gerekirse kullanıcıya erişim engeli koy (gelecek özellik)

---

## Gelecek Özellikler

### 1. Kullanıcı Engelleme
- Belirli kullanıcıları engelleme
- IP bazlı engelleme
- Engelleme nedeni ve süresi

### 2. Gelişmiş Raporlama
- Günlük/haftalık/aylık raporlar
- CSV/PDF export
- Grafik ve istatistikler

### 3. Bildirim Sistemi
- Kritik hatalarda email bildirimi
- Şüpheli aktivite bildirimi
- Günlük özet rapor

### 4. Rol Yönetimi
- Farklı admin rolleri (super admin, moderator, vb.)
- Yetki bazlı erişim kontrolü

### 5. Audit Log Arşivleme
- Eski logları arşivleme
- Otomatik silme (yasal süre dolduğunda)
