# Görev 8: Ana Sayfa Redesign (Dashboard)

## Durum
☑

## Hedef
Ana sayfayı iki modlu hale getir: giriş yapmamış kullanıcılar için takım seçimi, giriş yapmış kullanıcılar için dashboard (Timer + Leaderboard).

## Yeni UX Akışı
```
Ana Sayfa
├── Giriş yapmamış → Takım seçimi (modal) + Leaderboard
└── Giriş yapmış → Dashboard
    ├── Leaderboard (sol, 2/3 alan)
    └── TimerCard (sağ, 1/3 alan)
```

## Yapılacaklar
1. ✅ `app/HomePageClient.tsx` — İki modlu hale getirildi
   - ✅ `currentUser` localStorage kontrolü
   - ✅ Giriş yapmamış → Team selection modal + Leaderboard
   - ✅ Giriş yapmış → TimerCard + Leaderboard
   - ✅ Takım seçilmemişse → TeamSelectionModal otomatik açılır

2. ✅ `components/TeamSelectionModal.tsx` — Yeni component
   - ✅ Modal içinde TeamGrid
   - ✅ Kullanıcı takım seçince NicknameModal açılır

3. ✅ `components/TimerCard.tsx` — Kompakt timer
   - ✅ Seçilen takım bilgisi
   - ✅ Puan göstergesi
   - ✅ Süre göstergesi
   - ✅ "Takım Değiştir" butonu
   - ✅ "Çıkış" butonu

4. ✅ `app/battle/page.tsx` → Kaldırıldı

## Doğrulama
- [x] Giriş yapmamış kullanıcı takım seçimi görüyor
- [x] Giriş yapmış kullanıcı dashboard görüyor
- [x] TimerCard ve Leaderboard yan yana (desktop)
- [x] Mobilde alt alta düzgün görünüyor
- [x] "Takım Değiştir" ile tekrar seçim yapabiliyor
- [x] `/battle` kaldırıldı
- [x] Build başarılı

## Notlar
- ✅ Responsive tasarım: desktop 2/3 + 1/3, mobil alt alta
- ✅ Dashboard'da ortak deneyim hissi
- ✅ TimerCard kompakt (leaderboard'a yer bırakıyor)
- ✅ Kullanıcı bilgisi localStorage'dan okunuyor
- ✅ Sayfa başlığı "Ne Kadar Fanatiksin" olarak güncellendi
