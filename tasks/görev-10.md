# Görev 10: Production Deploy

## Durum
☐

## Hedef
Uygulamayı production ortamına deploy et (fanatiksin.com domain'i ile).

## Mevcut Durum
✅ Sunucu hazır (AWS EC2)
✅ Node.js, pnpm, PM2 kurulu
✅ Nginx reverse proxy yapılandırıldı
✅ Supabase kurulu ve çalışıyor
✅ Geliştirme ortamı çalışıyor (fanatiksin.cbsolutions.com.tr)

## Yapılacaklar
1. ⚠️ Domain satın al: fanatiksin.com
2. ⚠️ Cloudflare'e domain ekle
3. ⚠️ DNS kaydı oluştur: nekadar.fanatiksin.com → 35.159.21.163
4. ⚠️ Nginx config güncelle (yeni domain için)
5. ⚠️ SSL/TLS ayarlarını kontrol et
6. ⚠️ Production build: `npx next build`
7. ⚠️ PM2 restart: `pm2 restart fanatik`
8. ⚠️ Test et: https://nekadar.fanatiksin.com

## Doğrulama
- [ ] fanatiksin.com domain'i satın alındı
- [ ] Cloudflare'e eklendi
- [ ] DNS kaydı oluşturuldu
- [ ] Nginx config güncellendi
- [ ] SSL/TLS aktif
- [ ] https://nekadar.fanatiksin.com açılıyor
- [ ] Takım seçimi çalışıyor
- [ ] Nickname girişi çalışıyor
- [ ] Timer çalışıyor
- [ ] Leaderboard görünüyor
- [ ] Realtime güncelleme çalışıyor
- [ ] Metrik sistemi çalışıyor
- [ ] `pm2 status` → fanatik online
- [ ] `pm2 logs fanatik` → hata yok

## Notlar
- ✅ Sunucu zaten hazır (AWS EC2)
- ✅ Nginx zaten kurulu
- ✅ Cloudflare DNS zaten ayarlı (geliştirme için)
- ✅ `.env.local` sunucuda mevcut
- ✅ Supabase Realtime için WebSocket desteği var
- ⚠️ Domain satın alma bekleniyor
