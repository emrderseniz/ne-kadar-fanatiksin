# Görev 4: Team Selection Ekranı

## Durum
☑

## Hedef
Kullanıcıların takım seçebileceği bir ekran oluştur.

## Adımlar
1. `app/page.tsx` — ana sayfa, takım listesini göster
2. `components/TeamCard.tsx` — tek bir takım kartı
3. `components/TeamGrid.tsx` — takım grid layout
4. Takım seçimi → localStorage'a kaydet
5. Seçim sonrası "Battle" sayfasına yönlendir (`/battle`)

## Doğrulama
- [x] Ana sayfada tüm takımlar listeleniyor (18 takım)
- [x] Takım kartlarına tıklanabiliyor
- [x] Seçim sonrası `/battle` sayfasına yönlendirme
- [x] localStorage'da takım kaydı var
- [x] `pnpm build` başarılı

## Notlar
- Tailwind utility-first
- Server Component mümkün olduğunca, `"use client"` sadece gerektiğinde
- Takım seçimi basit: tıklama → seç → kaydet → yönlendir
