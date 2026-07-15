# Veritabanı Şeması

**Son Güncelleme:** 15 Temmuz 2026  
**Provider:** Supabase (PostgreSQL)  
**Proje URL:** https://ydqhjxfnvkdherwdmqpr.supabase.co

## Tablolar

### teams
Süper Lig takımları (18 takım)

```sql
CREATE TABLE teams (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  key text NOT NULL UNIQUE,
  logo_url text,
  color text,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `name` - Takım adı (örn: "Galatasaray")
- `key` - Takım anahtarı (örn: "galatasaray")
- `logo_url` - Logo URL (nullable, henüz doldurulmadı)
- `color` - Takım rengi (nullable, henüz doldurulmadı)
- `created_at` - Oluşturulma zamanı

**İlişkiler:**
- `team_scores.team_id` → `teams.id`
- `users.team_id` → `teams.id`

---

### users
Kullanıcı bilgileri

```sql
CREATE TABLE users (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nickname text NOT NULL UNIQUE,
  password_hash text,
  email text,
  phone text,
  team_id uuid REFERENCES teams(id),
  is_guest boolean DEFAULT true,
  is_admin boolean DEFAULT false,
  kvkk_accepted_at timestamptz,
  last_active_at timestamptz,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `nickname` - Kullanıcı adı (unique, 3-20 karakter, alfanümerik)
- `password_hash` - Şifre hash (salt:hash formatı, nullable)
- `email` - Email (nullable)
- `phone` - Telefon (nullable)
- `team_id` - Seçilen takım (foreign key)
- `is_guest` - Guest kullanıcı mı? (true/false)
- `is_admin` - Admin yetkisi (true/false)
- `kvkk_accepted_at` - KVKK onay zamanı (nullable)
- `last_active_at` - Son aktif zaman (timer/puan güncellemesi)
- `created_at` - Kayıt zamanı

**İlişkiler:**
- `users.team_id` → `teams.id`
- `team_scores.user_id` → `users.id`
- `sessions.user_id` → `users.id`
- `daily_stats.user_id` → `users.id`
- `streaks.user_id` → `users.id`
- `ranking_history.user_id` → `users.id`
- `audit_logs.user_id` → `users.id`
- `access_logs.user_id` → `users.id`

**İndeksler:**
- `nickname` - UNIQUE

---

### team_scores
Kullanıcı puanları

```sql
CREATE TABLE team_scores (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  score integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `team_id` - Takım (foreign key)
- `user_id` - Kullanıcı (foreign key)
- `score` - Toplam puan
- `updated_at` - Son güncelleme zamanı

**İlişkiler:**
- `team_scores.team_id` → `teams.id`
- `team_scores.user_id` → `users.id`

**Not:** Her kullanıcı-takım kombinasyonu için bir satır vardır. Upsert mantığı ile güncellenir.

---

### sessions
Session tracking

```sql
CREATE TABLE sessions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  duration_seconds integer DEFAULT 0,
  points_earned integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `user_id` - Kullanıcı (foreign key)
- `started_at` - Başlangıç zamanı
- `ended_at` - Bitiş zamanı (nullable, aktif session için null)
- `duration_seconds` - Toplam süre (saniye)
- `points_earned` - Kazanılan puan
- `created_at` - Oluşturulma zamanı

**İlişkiler:**
- `sessions.user_id` → `users.id`

**Not:** `ended_at IS NULL` olan satırlar aktif session'ları temsil eder.

---

### daily_stats
Günlük istatistikler

```sql
CREATE TABLE daily_stats (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  points_earned integer DEFAULT 0,
  active_seconds integer DEFAULT 0,
  login_count integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);
```

**Alanlar:**
- `id` - UUID, primary key
- `user_id` - Kullanıcı (foreign key)
- `date` - Tarih (YYYY-MM-DD)
- `points_earned` - Günlük kazanılan puan
- `active_seconds` - Günlük aktif süre (saniye)
- `login_count` - Günlük giriş sayısı
- `created_at` - Oluşturulma zamanı

**İlişkiler:**
- `daily_stats.user_id` → `users.id`

**İndeksler:**
- `(user_id, date)` - UNIQUE

---

### streaks
Streak takibi

```sql
CREATE TABLE streaks (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  current_streak integer DEFAULT 0,
  longest_streak integer DEFAULT 0,
  last_login_date date,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `user_id` - Kullanıcı (foreign key, UNIQUE)
- `current_streak` - Mevcut streak (kaç gün üst üste)
- `longest_streak` - En uzun streak
- `last_login_date` - Son giriş tarihi
- `created_at` - Oluşturulma zamanı

**İlişkiler:**
- `streaks.user_id` → `users.id`

**Not:** Her kullanıcı için tek bir satır vardır (UNIQUE constraint).

---

### ranking_history
Sıralama geçmişi

```sql
CREATE TABLE ranking_history (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  global_rank integer,
  team_rank integer,
  points_total integer,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, date)
);
```

**Alanlar:**
- `id` - UUID, primary key
- `user_id` - Kullanıcı (foreign key)
- `date` - Tarih (YYYY-MM-DD)
- `global_rank` - Global sıralama
- `team_rank` - Takım içi sıralama
- `points_total` - Toplam puan
- `created_at` - Oluşturulma zamanı

**İlişkiler:**
- `ranking_history.user_id` → `users.id`

**İndeksler:**
- `(user_id, date)` - UNIQUE

---

### audit_logs
Audit log (event tracking)

```sql
CREATE TABLE audit_logs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  event text NOT NULL,
  user_id uuid,
  team_id uuid,
  metadata jsonb DEFAULT '{}'::jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `event` - Event tipi (örn: "user.registered", "user.login")
- `user_id` - Kullanıcı (nullable)
- `team_id` - Takım (nullable)
- `metadata` - Ek bilgiler (JSON)
- `ip_address` - IP adresi
- `user_agent` - Tarayıcı bilgisi
- `created_at` - Oluşturulma zamanı

**Event Tipleri:**
- `user.registered` - Yeni kullanıcı kaydı
- `user.login` - Giriş başarılı
- `user.login_failed` - Giriş başarısız
- `user.logout` - Çıkış
- `team.selected` - Takım seçildi
- `score.updated` - Puan güncellendi
- `session.started` - Session başladı
- `session.ended` - Session kapandı
- `error` - Hata

**İndeksler:**
- `event` - Event tipine göre filtreleme
- `user_id` - Kullanıcıya göre filtreleme
- `created_at DESC` - Zaman sıralaması

**Metadata Örnekleri:**
```json
// user.login_failed
{
  "reason": "requires_password",
  "nickname": "emre"
}

// user.registered
{
  "is_guest": false,
  "nickname": "john",
  "kvkk_accepted": true
}

// error
{
  "type": "validation_failed",
  "field": "nickname",
  "error": "Nickname en az 3 karakter olmalı"
}
```

---

### access_logs
Erişim logları (5651 sayılı kanun uyumluluğu)

```sql
CREATE TABLE access_logs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid,
  ip_address text NOT NULL,
  user_agent text,
  request_path text,
  request_method text,
  status_code integer,
  referrer text,
  created_at timestamptz DEFAULT now()
);
```

**Alanlar:**
- `id` - UUID, primary key
- `user_id` - Kullanıcı (nullable)
- `ip_address` - IP adresi (NOT NULL)
- `user_agent` - Tarayıcı bilgisi
- `request_path` - İstek yolu (örn: "/profile")
- `request_method` - HTTP metodu (GET, POST, vb.)
- `status_code` - HTTP status kodu
- `referrer` - Referrer URL
- `created_at` - Oluşturulma zamanı

**İndeksler:**
- `ip_address` - IP'ye göre filtreleme
- `user_id` - Kullanıcıya göre filtreleme
- `created_at DESC` - Zaman sıralaması

**Not:** 5651 sayılı kanun gereği 2 yıl saklanır. Middleware ile her sayfa erişimi otomatik kaydedilir.

---

## Realtime Subscriptions

Tüm tablolar için Realtime aktif:

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE teams;
ALTER PUBLICATION supabase_realtime ADD TABLE users;
ALTER PUBLICATION supabase_realtime ADD TABLE team_scores;
ALTER PUBLICATION supabase_realtime ADD TABLE sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE daily_stats;
ALTER PUBLICATION supabase_realtime ADD TABLE streaks;
ALTER PUBLICATION supabase_realtime ADD TABLE ranking_history;
ALTER PUBLICATION supabase_realtime ADD TABLE audit_logs;
ALTER PUBLICATION supabase_realtime ADD TABLE access_logs;
```

## İlişki Diyagramı

```
teams
  ├── team_scores (team_id)
  └── users (team_id)

users
  ├── team_scores (user_id)
  ├── sessions (user_id)
  ├── daily_stats (user_id)
  ├── streaks (user_id)
  ├── ranking_history (user_id)
  ├── audit_logs (user_id)
  └── access_logs (user_id)
```

## Query Örnekleri

### Leaderboard
```sql
SELECT 
  t.id,
  t.name,
  t.key,
  t.logo_url,
  t.color,
  COALESCE(SUM(ts.score), 0) as total_score,
  COUNT(DISTINCT ts.user_id) as active_fans
FROM teams t
LEFT JOIN team_scores ts ON t.id = ts.team_id
LEFT JOIN users u ON ts.user_id = u.id 
  AND u.last_active_at > NOW() - INTERVAL '60 seconds'
GROUP BY t.id
ORDER BY total_score DESC;
```

### Kullanıcının Toplam Puanı
```sql
SELECT COALESCE(SUM(score), 0) as total_score
FROM team_scores
WHERE user_id = '<user_id>';
```

### Günlük İstatistikler (Son 7 Gün)
```sql
SELECT 
  date,
  points_earned,
  active_seconds,
  login_count
FROM daily_stats
WHERE user_id = '<user_id>'
ORDER BY date DESC
LIMIT 7;
```

### Aktif Taraftar Sayısı
```sql
SELECT COUNT(DISTINCT id) as active_users
FROM users
WHERE last_active_at > NOW() - INTERVAL '60 seconds';
```

## Management API

**Supabase Management API Token:** `[SUPABASE_MANAGEMENT_API_TOKEN]`

**SQL Query Çalıştırma:**
```bash
curl -X POST "https://api.supabase.com/v1/projects/ydqhjxfnvkdherwdmqpr/database/query" \
  -H "Authorization: Bearer [SUPABASE_MANAGEMENT_API_TOKEN]" \
  -H "Content-Type: application/json" \
  -d '{"query": "SELECT * FROM users LIMIT 10;"}'
```
