# Proje Genel Bakış

**Proje Adı:** Ne Kadar Fanatiksin  
**Son Güncelleme:** 15 Temmuz 2026

## Konsept

Taraftar katılım savaşı web uygulaması. Kullanıcılar bir spor takımı seçer, sayfa açıkken zamanlayıcı başlar ve puanlar birikir. Canlı leaderboard ile gerçek zamanlı rekabet.

**Ana Fikir:** Takımın ne kadar aktif taraftarı varsa o kadar üstte

## Kullanıcı Deneyimi

### Akış

1. **Siteye gir** → Ana sayfa açılır
2. **Takım seç** → Modal açılır, 18 Süper Lig takımından birini seç
3. **Nickname belirle** → "Hızlı Başla" veya "Kayıt Ol"
   - Yeni nickname → Guest kullanıcı oluşturulur
   - Mevcut guest → Otomatik giriş (şifresiz)
   - Mevcut registered → Şifre sorulur
4. **Battle'a katıl** → Timer otomatik başlar
5. **Puan topla** → Her saniye +1 puan
6. **Leaderboard'da gör** → Takımının sırasını canlı izle

### Timer Sistemi

- Kullanıcı siteye girer → Takım seçer → Timer otomatik başlar
- Timer sadece sayfa açıkken çalışır (background'da durur)
- Her saniye +1 puan eklenir
- Birden fazla taraftar aynı takımı destekliyorsa, her biri ayrı ayrı puan ekler
  - Örnek: 3 GS taraftarı açık → GS saniyede +3 puan alır
- Sayfa kapatıldığında timer durur, tekrar açıldığında kaldığı yerden devam eder
- Session tracking ile süre ve puan takibi yapılır

### Leaderboard (Sıralama Tablosu)

- Global ana sayfada canlı leaderboard gösterilir
- Tüm takımlar puan sırasına göre listelenir
- Gerçek zamanlı güncelleme (Supabase Realtime ile)
- Takım logoları ve renkleriyle gösterilir
- Aktif taraftar sayısı gösterilir
- İlk 3 takım için özel renkler (altın, gümüş, bronz)

### Puan Yönetimi

- Puanlar her takım için ayrı ayrı birikir
- Leaderboard'da gösterilir:
  - Sıra
  - Takım adı + logo
  - Toplam puan
  - Aktif taraftar sayısı

### Süre Yönetimi (Karar Bekliyor)

**Seçenek 1: Sezonluk**
- Sezon başında başlar, sezon sonunda biter
- En çok puan toplayan takım "Sezon Şampiyonu" olur
- Avantaj: Uzun vadeli bağlılık

**Seçenek 2: Haftalık**
- Her Pazartesi sıfırlanır
- Haftanın şampiyonu belirlenir
- Avantaj: Her hafta yeni şans, daha dinamik

**Seçenek 3: Günlük**
- Her gece 00:00'da sıfırlanır
- Günün şampiyonu belirlenir
- Avantaj: Çok aktif, her gün yeni rekabet

**Öneri:** Haftalık sistem + "All-time" (tüm zamanlar) sıralaması
- Haftalık sıralama → Her hafta yeni şans
- All-time sıralama → Kalıcı prestij

## Kullanıcı Sistemi

### Temel Prensipler

- Mümkün olduğunca basit ve hızlı
- Kullanıcıyı sıkmamalı
- Opsiyonel özellikler sunmalı

### Nickname Sistemi

- İlk girişte kullanıcı nickname seçer
- Nickname benzersiz olmalı
- 3-20 karakter arası
- Sadece harf, rakam, alt çizgi (_)
- Boşluk veya özel karakter yok

### Akıllı Kayıt Sistemi

**Mevcut Akış:**
1. Kullanıcı nickname girer → "Hızlı Başla" tıklar
2. Backend nickname'i kontrol eder:
   - **Yoksa** → Yeni guest kullanıcı oluştur
   - **Varsa + guest** → Otomatik giriş yap (şifresiz)
   - **Varsa + registered** → Şifre input'u açılır, kullanıcı şifre girer
3. Tek modal, tek akış — kullanıcı deneyimi akıcı

### Şifre Sistemi (Opsiyonel)

**Şifresiz Kullanıcı (Guest):**
- Sadece nickname ile giriş yapar
- Puanları birikir
- Tarayıcı cookie ile tanınır
- ⚠️ Nickname'i başkası kapabilir (30 gün kuralı henüz yok)

**Şifreli Kullanıcı (Registered):**
- Nickname + şifre ile kayıt olur
- Email veya telefon numarası vermek zorunda (şifre sıfırlama için)
- Nickname'i kimse alamaz
- Her cihazdan giriş yapabilir

### Kayıt Akışı

**Senaryo 1: Hızlı Başlangıç (Guest)**
1. Siteye girer
2. Takım seçer (modal)
3. Nickname popup'ı çıkar
4. Nickname girer → Başlar
5. ⚠️ İstediği zaman şifre oluşturabilir (henüz yok)

**Senaryo 2: Direkt Kayıt (Registered)**
1. Siteye girer
2. "Kayıt Ol" sekmesine tıklar
3. Nickname + (email veya telefon) + şifre girer
4. Takım seçer → Başlar

### Oturum Yönetimi

- Cookie + localStorage ile oturum tutulur
- "Beni Hatırla" seçeneği (30 gün)
- Çıkış yap butonu
- ⚠️ Birden fazla cihazdan giriş yapılabilir (Registered için) - Test edilmedi

## Metrikler ve İstatistikler

### Session Tracking

- Session başlangıç/bitiş zamanı
- Toplam süre (duration_seconds)
- Session'da kazanılan puan (points_earned)

### Günlük İstatistikler

- Günlük kazanılan puan (points_earned)
- Günlük aktif süre (active_seconds)
- Günlük giriş sayısı (login_count)

### Streak Sistemi

- Mevcut streak (current_streak) - Kaç gün üst üste geldi
- En uzun streak (longest_streak)
- Son giriş tarihi (last_login_date)

### Sıralama Geçmişi

- Günlük global sıralama (global_rank)
- Günlük takım içi sıralama (team_rank)
- Günlük toplam puan (points_total)

### Kullanıcı Profili

- Toplam puan
- Toplam aktif süre
- Mevcut/en uzun streak
- Son 7 günlük istatistikler
- Son oturumlar
- Motivasyon mesajları (streak/puan bazlı teşvik)

**Motivasyon Seviyeleri:**
- 3+ gün streak → "Harika Gidiyorsun!" 💪
- 7+ gün streak → "Istikrar Abidesi!" 🔥
- 1000+ puan → "Gercek Fanatik!" ⭐
- 10000+ puan → "Efsane Taraftar!" 🏆

## Ek Özellikler (Gelecek)

### Rozetler ve Başarımlar

**Katılım Rozetleri:**
- "İlk Adım" - İlk kez puan kazandın
- "100 Puan" - 100 puana ulaştın
- "1000 Puan" - 1000 puana ulaştın
- "10000 Puan" - 10000 puana ulaştın

**Süre Rozetleri:**
- "7 Gün" - 7 gün üst üste giriş yaptın
- "30 Gün" - 30 gün üst üste giriş yaptın
- "100 Gün" - 100 gün üst üste giriş yaptın

**Rekabet Rozetleri:**
- "Günün Şampiyonu" - Bir gün 1. oldun
- "Haftanın Şampiyonu" - Bir hafta 1. oldun
- "Sezon Şampiyonu" - Sezonu 1. bitirdin

### Viral Mekanikler

**Arkadaş Davet Sistemi:**
- Her kullanıcıya özel davet linki
- Davet edilen kişi kayıt olunca davet eden +100 puan kazanır
- "Viral Star" rozeti için 10 davet gerekli

**Sosyal Medya Paylaşımı:**
- "Benim takımım X puan topladı, seninki kaç?"
- Leaderboard screenshot'ı paylaşma
- Takım rozetlerini paylaşma

### Gamification (Oyunlaştırma)

**Seviye Sistemi:**
- Her 1000 puanda 1 seviye
- Seviye arttıkça yeni rozetler
- "Çaylak" → "Amatör" → "Profesyonel" → "Efsane"

**Power-up'lar:**
- "2x Puan" - 1 saat boyunca çift puan
- "Süper Taraftar" - 1 saat boyunca 3x puan
- Kazanılan rozetlerle açılır

**Mini Oyunlar:**
- Maç tahmini yap, bonus puan kazan
- Quiz'e katıl, rozet kazan
- Günlük görevler, ekstra puan
