# Görev 9: Testler

## Durum
☐

## Hedef
Vitest (unit) ve Playwright (E2E) testlerini yaz.

## Adımlar
1. `pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom`
2. `vitest.config.ts` oluştur
3. Unit testler:
   - `components/Timer.test.tsx` — sürekli artış çalışıyor mu
   - `components/TeamCard.test.tsx` — takım kartı render
   - `components/Leaderboard.test.tsx` — sıralama tablosu
   - `lib/auth.test.ts` — nickname validation, oturum yönetimi
4. `pnpm add -D @playwright/test`
5. `playwright.config.ts` oluştur
6. E2E testler:
   - `e2e/team-selection.spec.ts` — takım seçimi
   - `e2e/nickname.spec.ts` — nickname girişi (guest + registered)
    - `e2e/dashboard.spec.ts` — ana sayfa dashboard + timer + leaderboard
   - `e2e/leaderboard.spec.ts` — leaderboard güncellenmesi
7. `package.json`'a `"test"` ve `"test:e2e"` scriptleri ekle

## Doğrulama
- [ ] `pnpm test` başarılı (Vitest)
- [ ] `pnpm test:e2e` başarılı (Playwright)
- [ ] Timer testi: sürekli artış çalışıyor
- [ ] Nickname testi: guest ve registered kayıt
- [ ] Team selection testi: tıklama → yönlendirme
- [ ] Leaderboard testi: realtime güncelleme
- [ ] `pnpm build` başarılı

## Notlar
- Test dosyaları: `*.test.tsx` (unit), `*.spec.ts` (E2E)
- Coverage hedefi: kritik yollar (timer, nickname, leaderboard)
- Mock Supabase: unit testlerde gerçek DB kullanma
