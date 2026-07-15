# Görev 7: Leaderboard (Supabase Realtime)

## Durum
☑

## Hedef
Ana sayfada tüm takımların puanlarını sıralı gösteren canlı leaderboard. Supabase Realtime ile 1-2 saniyede güncelleme.

## Yeni UX Akışı
- ✅ Leaderboard ana sayfada merkezi yerde gösterilecek
- ✅ Tüm kullanıcılar aynı sayfayı görecek (ortak deneyim)
- ✅ Giriş yapmış/yapmamış herkes leaderboard'u görebilir

## CONCEPT.md'den Gereksinimler
- ✅ Global ana sayfada canlı leaderboard
- ✅ Tüm takımlar puan sırasına göre listelenir
- ✅ Gerçek zamanlı güncelleme (Supabase Realtime)
- ✅ Her 1-2 saniyede bir otomatik yenilenir
- ✅ Takım logoları ve renkleriyle gösterilir
- ✅ Gösterilecek bilgiler:
  - ✅ Sıra
  - ✅ Takım adı + logo
  - ✅ Toplam puan
  - ✅ Aktif taraftar sayısı (son 1dk içinde aktif olan)
  - ⚠️ Son 1 dakikadaki puan artışı (opsiyonel, faz 2)

## Yapılacaklar
1. ✅ `GET /api/leaderboard` — Endpoint
   - ✅ Tüm takımları toplam puana göre sıralı döndür
   - ✅ Aktif taraftar sayısı (son 60sn içinde `last_active_at` güncellenen)

2. ✅ `components/Leaderboard.tsx` — Client component
   - ✅ Supabase Realtime subscription
   - ✅ `team_scores` ve `users` tabloları değişikliklerini dinle
   - ✅ Puan değişince UI anında güncelle
   - ✅ Unmount'ta subscription temizle
   - ✅ İlk 3 takım için özel renkler (altın, gümüş, bronz)

3. ✅ `app/HomePageClient.tsx` — Leaderboard ana sayfaya eklendi
   - ✅ TimerCard'ın yanında (desktop) veya altında (mobil)
   - ✅ Responsive: mobilde altta, desktop'ta yan yana

## Doğrulama
- [x] Leaderboard tüm takımları gösteriyor
- [x] Puan sırasına göre sıralanmış
- [x] Supabase Realtime subscription aktif
- [x] Puan değişince UI anında güncelleniyor (1-2 saniye)
- [x] Aktif taraftar sayısı gösteriliyor
- [x] Component unmount'ta subscription temizleniyor
- [x] Build başarılı

## Notlar
- ✅ `supabase.channel('leaderboard').on('postgres_changes', ...)` kullanılıyor
- ✅ Cleanup yapıldı: memory leak önleniyor
- ✅ Performans: 18 takım, gerçek zamanlı güncelleme
- ✅ Aktif taraftar: `users.last_active_at > NOW() - 60 seconds`
- ⚠️ Son 1 dakikadaki puan artışı henüz eklenmedi (faz 2)
