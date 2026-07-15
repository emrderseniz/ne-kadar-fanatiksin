# Yol Haritası

**Son Güncelleme:** 15 Temmuz 2026

## Kısa Vadeli (Faz 1)

### 1. Takım Logoları ve Renkleri
**Durum:** ⚠️ Beklemede  
**Öncelik:** Yüksek

**Yapılacaklar:**
- 18 Süper Lig takımının logolarını bul
- Takım renklerini belirle
- Supabase `teams` tablosunu güncelle
- Leaderboard ve TimerCard'da logoları göster

**Kaynaklar:**
- CollectAPI: `GET /football/league?league=super-lig`
- Manuel araştırma

---

### 2. Leaderboard'da "Son 1 Dakikadaki Puan Artışı"
**Durum:** ⚠️ Beklemede  
**Öncelik:** Orta

**Yapılacaklar:**
- Son 1 dakikadaki puan değişimini hesapla
- Leaderboard'da göster (örn: "+50 ↑")
- Animasyon ekle

**Teknik:**
- `team_scores.updated_at` karşılaştırması
- Realtime subscription ile güncelle

---

### 3. Mini Şovlar ve Bildirimler
**Durum:** ⚠️ Beklemede  
**Öncelik:** Orta

**Yapılacaklar:**
- Streak bildirimleri: "Y gün üst üste geldin! 🔥"
- Sıralama değişimi: "Takımın Z sıra yükseldi! 📈"
- Puan kilometre taşları: "W puan topladın!"
- Toast notification sistemi

**Teknik:**
- `useSession` hook'u ile streak kontrolü
- Realtime subscription ile sıralama takibi
- Toast component

---

### 4. Şifre Sıfırlama
**Durum:** ⚠️ Beklemede  
**Öncelik:** Yüksek

**Yapılacaklar:**
- `POST /api/auth/reset-password` endpoint
- Email/telefon ile şifre sıfırlama linki/kodu
- Link 24 saat geçerli
- Kod 10 dakika geçerli
- Yeni şifre belirleme sayfası

**Teknik:**
- Email servisi (SendGrid, Mailgun, vb.)
- SMS servisi (Twilio, vb.)
- Token oluşturma ve doğrulama

---

### 5. Nickname Kapma Sistemi (30 Gün Kuralı)
**Durum:** ⚠️ Beklemede  
**Öncelik:** Düşük

**Yapılacaklar:**
- Guest kullanıcı 30 gün aktif olmazsa nickname serbest kalır
- Cron job ile kontrol
- Bildirim sistemi (7 gün, 3 gün, 1 gün kala)
- Registered kullanıcı nickname'i sonsuza kadar tutar

**Teknik:**
- `users.last_active_at` kontrolü
- Cron job (her gün çalışır)
- Email/push notification

---

### 6. Responsive Layout İyileştirmeleri
**Durum:** ⚠️ Beklemede  
**Öncelik:** Orta

**Yapılacaklar:**
- Mobilde TimerCard ve Leaderboard düzeni
- Tablet optimizasyonu
- Dokunmatik etkileşim iyileştirmeleri

---

## Orta Vadeli (Faz 2)

### 7. Testler (Vitest + Playwright)
**Durum:** ❌ Planlanmamış  
**Öncelik:** Yüksek

**Yapılacaklar:**
- Unit testler (Vitest)
  - `components/Timer.test.tsx`
  - `components/TeamCard.test.tsx`
  - `components/Leaderboard.test.tsx`
  - `lib/auth.test.ts`
- E2E testler (Playwright)
  - `e2e/team-selection.spec.ts`
  - `e2e/nickname.spec.ts`
  - `e2e/dashboard.spec.ts`
  - `e2e/leaderboard.spec.ts`

**Araçlar:**
- Vitest + @testing-library/react
- Playwright

---

### 8. Production Deploy (fanatiksin.com)
**Durum:** ❌ Planlanmamış  
**Öncelik:** Yüksek

**Yapılacaklar:**
- fanatiksin.com domain satın al
- Cloudflare'e ekle
- DNS kaydı oluştur
- Nginx config güncelle
- SSL/TLS ayarları
- Production build ve deploy

---

### 9. Push Notification (PWA)
**Durum:** ❌ Planlanmamış  
**Öncelik:** Orta

**Yapılacaklar:**
- PWA manifest
- Service worker
- Push notification servisi
- Bildirim türleri:
  - "Takımın geride kalıyor, gel destek ol!"
  - "Takımın 1. sırada, liderliği koru!"
  - "Nickname'in X gün sonra serbest kalacak"
  - "Yeni rozet kazandın: [Rozet Adı]"

**Zamanlama:**
- Her 1 saatte bir kontrol
- Gece 23:00 - 08:00 arası bildirim yok

---

### 10. Rozetler ve Başarımlar
**Durum:** ❌ Planlanmamış  
**Öncelik:** Orta

**Yapılacaklar:**
- `badges` tablosu
- `user_badges` tablosu
- Rozet kazanma mantığı
- UI'da rozet gösterimi

**Rozetler:**
- Katılım: "İlk Adım", "100 Puan", "1000 Puan", "10000 Puan"
- Süre: "7 Gün", "30 Gün", "100 Gün"
- Rekabet: "Günün Şampiyonu", "Haftanın Şampiyonu"
- Özel: "Erken Kuş", "Sadık Taraftar", "Viral Star"

---

## Uzun Vadeli (Faz 3)

### 11. Davet Sistemi
**Durum:** ❌ Planlanmamış  
**Öncelik:** Düşük

**Yapılacaklar:**
- Her kullanıcıya özel davet linki
- Davet edilen kişi kayıt olunca davet eden +100 puan kazanır
- "Viral Star" rozeti için 10 davet gerekli
- Davet istatistikleri

---

### 12. Mini Oyunlar
**Durum:** ❌ Planlanmamış  
**Öncelik:** Düşük

**Yapılacaklar:**
- Maç tahmini yap, bonus puan kazan
- Quiz'e katıl, rozet kazan
- Günlük görevler, ekstra puan

---

### 13. Power-up'lar
**Durum:** ❌ Planlanmamış  
**Öncelik:** Düşük

**Yapılacaklar:**
- "2x Puan" - 1 saat boyunca çift puan
- "Süper Taraftar" - 1 saat boyunca 3x puan
- Kazanılan rozetlerle açılır

---

### 14. Takım Savaşları
**Durum:** ❌ Planlanmamış  
**Öncelik:** Düşük

**Yapılacaklar:**
- Haftalık "Takım Savaşı" etkinliği
- İki takım belirlenir, 24 saat yarışır
- Kazanan takım özel rozet kazanır

---

### 15. Seviye Sistemi
**Durum:** ❌ Planlanmamış  
**Öncelik:** Düşük

**Yapılacaklar:**
- Her 1000 puanda 1 seviye
- Seviye arttıkça yeni rozetler
- "Çaylak" → "Amatör" → "Profesyonel" → "Efsane"

---

## Öncelik Sıralaması

| # | Özellik | Öncelik | Durum |
|---|---------|---------|-------|
| 1 | Takım logoları ve renkleri | Yüksek | ⚠️ |
| 2 | Şifre sıfırlama | Yüksek | ⚠️ |
| 3 | Testler | Yüksek | ❌ |
| 4 | Production deploy | Yüksek | ❌ |
| 5 | Leaderboard puan artışı | Orta | ⚠️ |
| 6 | Mini şovlar | Orta | ⚠️ |
| 7 | Responsive iyileştirmeler | Orta | ⚠️ |
| 8 | Push notification | Orta | ❌ |
| 9 | Rozetler | Orta | ❌ |
| 10 | Nickname kapma | Düşük | ⚠️ |
| 11 | Davet sistemi | Düşük | ❌ |
| 12 | Mini oyunlar | Düşük | ❌ |
| 13 | Power-up'lar | Düşük | ❌ |
| 14 | Takım savaşları | Düşük | ❌ |
| 15 | Seviye sistemi | Düşük | ❌ |

---

## Notlar

- **MVP (Faz 1):** Temel özellikler tamamlandı, iyileştirmeler bekliyor
- **Faz 2:** Testler ve production deploy kritik
- **Faz 3:** Gamification ve viral mekanikler
