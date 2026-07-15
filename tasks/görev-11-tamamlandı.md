# Görev 11: Metrik Sistemi

## Durum
☑

## Hedef
Kullanıcı davranışlarını ve etkileşimlerini takip etmek için kapsamlı bir metrik sistemi oluştur.

## CONCEPT.md'den Gereksinimler
- ✅ Session tracking (süre, puan)
- ✅ Günlük istatistikler (puan, aktif süre, giriş sayısı)
- ✅ Streak sistemi (ardışık gün takibi)
- ✅ Sıralama geçmişi (global, takım içi)

## Yapılacaklar
1. ✅ Yeni tablolar oluşturuldu:
   - ✅ `sessions` - Session tracking
     - id (uuid)
     - user_id (foreign key)
     - started_at (timestamp)
     - ended_at (timestamp)
     - duration_seconds (integer)
     - points_earned (integer)
     - created_at (timestamp)
   
   - ✅ `daily_stats` - Günlük istatistikler
     - id (uuid)
     - user_id (foreign key)
     - date (date)
     - points_earned (integer)
     - active_seconds (integer)
     - login_count (integer)
     - UNIQUE(user_id, date)
   
   - ✅ `streaks` - Streak takibi
     - id (uuid)
     - user_id (foreign key) - UNIQUE
     - current_streak (integer)
     - longest_streak (integer)
     - last_login_date (date)
   
   - ✅ `ranking_history` - Sıralama geçmişi
     - id (uuid)
     - user_id (foreign key)
     - date (date)
     - global_rank (integer)
     - team_rank (integer)
     - points_total (integer)
     - UNIQUE(user_id, date)

2. ✅ Tüm tablolar Realtime publication'a eklendi

3. ✅ API endpoints:
   - ✅ `POST/PATCH/GET /api/sessions` - Session yönetimi
   - ✅ `POST/GET /api/stats/daily` - Günlük istatistikler
   - ✅ `POST/GET /api/stats/streaks` - Streak takibi
   - ✅ `POST/GET /api/stats/ranking` - Sıralama geçmişi

4. ✅ `components/useSession.ts` - Session tracking hook
   - ✅ Session başlatma ve güncelleme
   - ✅ Süre takibi (her saniye)
   - ✅ Günlük istatistik güncelleme (her 5 saniye)
   - ✅ `beforeunload` ile session kapatma

5. ✅ `components/TimerCard.tsx` güncellendi
   - ✅ Süre göstergesi eklendi (session süresi)

## Doğrulama
- [x] Session tablosu oluşturuldu
- [x] Daily stats tablosu oluşturuldu
- [x] Streaks tablosu oluşturuldu
- [x] Ranking history tablosu oluşturuldu
- [x] Tüm tablolar Realtime publication'a eklendi
- [x] Session API çalışıyor
- [x] Daily stats API çalışıyor
- [x] Streaks API çalışıyor
- [x] Ranking history API çalışıyor
- [x] useSession hook çalışıyor
- [x] TimerCard'da süre gösteriliyor
- [x] Build başarılı

## Metrikler
- ✅ Session süresi ve puanı
- ✅ Günlük puan ve aktif süre
- ✅ Streak (ardışık gün)
- ✅ Sıralama geçmişi (global ve takım içi)

## Mini Şov Fikirleri (YAPILACAK)
**Anlık Bildirimler:**
- ⚠️ "Bugün X dakika destek oldun!"
- ⚠️ "Y gün üst üste geldin! 🔥"
- ⚠️ "Takımın Z sıra yükseldi! 📈"
- ⚠️ "W puan topladın, artık efsane taraftarsın!"
- ⚠️ "Takımının en aktif X. taraftarısın!"

**Günlük Özetler:**
- ⚠️ "Dün 2 saat 15 dakika destek oldun"
- ⚠️ "Bu hafta 3500 puan kazandın"
- ⚠️ "En aktif günün: Cumartesi"

**Haftalık Özetler:**
- ⚠️ "Bu hafta 5 gün üst üste geldin"
- ⚠️ "Takımın 10 sıra yükseldi"
- ⚠️ "En çok destek veren 3. taraftarsın"

## Notlar
- ✅ Tüm metrikler Supabase'de saklanıyor
- ✅ Realtime ile anında güncelleniyor
- ⚠️ Mini şovlar ve bildirimler henüz eklenmedi (faz 2)
- ⚠️ UI'da metrik gösterimi henüz yok (TimerCard'da süre hariç)
