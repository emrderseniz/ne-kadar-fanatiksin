# Görev 3: Supabase Veritabanı Şeması

## Durum
☑

## Hedef
Supabase'de takım ve puan tablosunu oluştur.

## Adımlar
1. Supabase SQL Editor'de tablo oluştur:
   ```sql
   CREATE TABLE teams (
     id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
     name text NOT NULL,
     logo_url text,
     color text,
     created_at timestamptz DEFAULT now()
   );

   CREATE TABLE team_scores (
     id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
     team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
     score integer DEFAULT 0,
     updated_at timestamptz DEFAULT now()
   );
   ```
2. Takımları seed et (Süper Lig takımları)
3. Realtime için `team_scores` tablosunu etkinleştir
4. Migration dosyası oluştur: `supabase/migrations/001_initial.sql`

## Doğrulama
- [x] `teams` tablosu mevcut ve takımlar seeded (18 takım)
- [x] `team_scores` tablosu mevcut
- [x] Realtime `team_scores` için aktif (publication eklendi)
- [x] `pnpm build` başarılı

## Notlar
- Takım logoları ve renkleri MVP için basit tutulabilir
- Realtime subscription sonraki görevde implement edilecek

---

**✅ TAMAMLANDI** - 14 Temmuz 2026
