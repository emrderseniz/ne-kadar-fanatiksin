# Görev 6: Timer Sistemi (Ana Sayfada)

## Durum
☑

## Hedef
Kullanıcı takım seçip giriş yaptıktan sonra ana sayfada kişisel timer gösterilecek. Ayrı bir /battle sayfası olmayacak.

## Yeni UX Akışı
1. ✅ Kullanıcı ana sayfaya girer
2. ✅ Takım seçer → Nickname girer → Ana sayfada kalır
3. ✅ Ana sayfa iki modda:
   - **Giriş yapmamış:** Takım seçimi + Nickname modal
   - **Giriş yapmış:** Timer card + Leaderboard

## CONCEPT.md'den Gereksinimler
- ✅ Timer sadece sayfa açıkken çalışır (background'da durur)
- ✅ Her saniye +1 puan eklenir
- ✅ Birden fazla taraftar aynı takımı destekliyorsa, her biri ayrı ayrı puan ekler
- ✅ Sayfa kapatıldığında timer durur, tekrar açıldığında kaldığı yerden devam eder
- ✅ `users.last_active_at` güncellenmeli

## Yapılacaklar
1. ✅ ~~`app/battle/page.tsx`~~ → İPTAL (kaldırıldı)

2. ✅ `components/useTimer.ts` — Mevcut hook
   - ✅ Her saniye +1 puan
   - ✅ Her 5 saniyede Supabase'e batch yazma
   - ✅ Visibility API, localStorage, beforeunload

3. ✅ `components/TimerCard.tsx` — Yeni component (ana sayfada gösterilecek)
   - ✅ Seçilen takım bilgisi (logo, isim)
   - ✅ Puan göstergesi
   - ✅ Aktif/bekleme durumu
   - ✅ "Takım Değiştir" butonu
   - ✅ "Çıkış" butonu
   - ✅ Süre göstergesi (session tracking)
   - ✅ Kompakt tasarım (sağ üst veya yan panel)

4. ✅ `app/HomePageClient.tsx` — İki modlu hale getirildi
   - ✅ `currentUser` localStorage kontrolü
   - ✅ Giriş yapmamış → Team selection
   - ✅ Giriş yapmış → TimerCard + Leaderboard

## Doğrulama
- [x] Ana sayfada timer gösteriliyor (giriş yapmış kullanıcı için)
- [x] Her saniye +1 puan ekleniyor
- [x] Sayfa yenilenince puan devam ediyor
- [x] "Takım Değiştir" ile ana sayfaya dönüp yeni takım seçebiliyor
- [x] `/battle` sayfası iptal edildi (kaldırıldı)
- [x] Build başarılı

## Notlar
- ✅ TimerCard kompakt (leaderboard'a yer bırakıyor)
- ✅ Responsive: mobilde üstte, desktop'ta sağda
- ✅ Takım logosu, rengi, puan göstergesi gösteriliyor
- ✅ Session süresi de gösteriliyor
