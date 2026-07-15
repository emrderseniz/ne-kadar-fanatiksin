# Altyapı ve Deploy

**Son Güncelleme:** 15 Temmuz 2026

## AWS EC2 Sunucusu

**Detaylar:**
- **IP:** 35.159.21.163
- **Hostname:** ec2-35-159-21-163.eu-central-1.compute.amazonaws.com
- **OS:** Debian 13 (trixie), aarch64
- **CPU:** 2 vCPU (Neoverse-N1, ARM)
- **RAM:** 1.8 GB
- **Disk:** 20 GB NVMe (18 GB boş)
- **Bölge:** eu-central-1 (Frankfurt)

**SSH Bağlantısı:**
```bash
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com
```

**Proje Dizini:** `/opt/fanatik/`

**Yüklü Yazılımlar:**
- Node.js v22.23.1 (nvm ile)
- pnpm v11.13.0
- PM2 v7.0.3
- Nginx

---

## Cloudflare

**Account ID:** `025ca61ef9a0cb966f3324442e16baf3`

**Zone ID (cbsolutions.com.tr):** `3888b0c6bcd1c05760d1d596f7343552`

**DNS Kayıtları:**
| Domain | IP | Tip | Proxied |
|--------|-----|-----|---------|
| fanatik.cbsolutions.com.tr | 35.159.21.163 | A | false |
| fanatiksin.cbsolutions.com.tr | 35.159.21.163 | A | false |

**Domainler (Hesaptaki tüm domainler):**
| Domain | Durum | Plan |
|--------|-------|------|
| alm-eks.com | active | Free |
| alm-eks.com.tr | active | Free |
| cbbilisim.com | active | Free |
| cbsolutions.com.tr | active | Free |
| dhv.org.tr | active | Free |
| extral.com.tr | active | Free |
| rameksal.com | active | Free |
| rameksal.com.tr | active | Free |
| rameksaluminum.com | active | Free |

---

## Nginx Konfigürasyonu

**Reverse Proxy:**
```nginx
server {
  listen 80;
  server_name fanatiksin.cbsolutions.com.tr fanatik.cbsolutions.com.tr;
  
  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

**Nginx Config Dosyası:** `/etc/nginx/sites-available/fanatik`

**Nginx Komutları:**
```bash
# Config test
sudo nginx -t

# Reload
sudo systemctl reload nginx

# Status
sudo systemctl status nginx

# Restart
sudo systemctl restart nginx
```

---

## PM2 (Process Manager)

**Uygulama Adı:** `fanatik`

**PM2 Komutları:**
```bash
# Durum kontrolü
pm2 status

# Logları görüntüle
pm2 logs fanatik

# Yeniden başlat
pm2 restart fanatik

# Durdur
pm2 stop fanatik

# Sil
pm2 delete fanatik

# Monitör
pm2 monit
```

**Startup (Otomatik Başlatma):**
```bash
pm2 startup
pm2 save
```

**PM2 Config:** `~/.pm2/dump.pm2`

---

## Supabase

**Proje URL:** https://ydqhjxfnvkdherwdmqpr.supabase.co  
**Bölge:** eu-central-1

**Credentials:**
- **Management API Token:** `[SUPABASE_MANAGEMENT_API_TOKEN]`
- **Anon Key:** `.env.local` dosyasında
- **Service Role Key:** `.env.local` dosyasında

**Management API Kullanımı:**
```bash
# SQL query çalıştır
curl -X POST "https://api.supabase.com/v1/projects/ydqhjxfnvkdherwdmqpr/database/query" \
  -H "Authorization: Bearer [SUPABASE_MANAGEMENT_API_TOKEN]" \
  -H "Content-Type: application/json" \
  -d '{"query": "SELECT * FROM users LIMIT 10;"}'
```

**Dashboard:** https://app.supabase.com/project/ydqhjxfnvkdherwdmqpr

---

## CollectAPI (Spor Verileri)

**API Key:** `1ZdERrxohkhJ6pEJlYQDlb:0nqjzT3YlPgIh85uP31K7N`  
**Base URL:** `https://api.collectapi.com/football/`  
**Limit:** Aylık 100 istek

**Çalışan Endpoint'ler:**
- `GET /football/leaguesList` - Lig listesi
- `GET /football/league?league=super-lig` - Süper Lig puan durumu

**Kullanım Stratejisi:**
- Takım listesi: Sezon başında 1 kez çek → Supabase'e kaydet
- Puan durumu: Haftada 1 kez çek → güncelle
- Toplam: ~4 istek/ay

---

## Environment Variables

**Dosya:** `/opt/fanatik/.env.local`

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://ydqhjxfnvkdherwdmqpr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>

# Admin
ADMIN_API_KEY=<admin-api-key>
```

**Şablon:** `/opt/fanatik/.env.example`

**Not:** `.env.local` asla commit edilmez (`.gitignore`'da).

---

## Deploy Süreci

### Mevcut Durum
Sunucuda doğrudan geliştirme yapılıyor. Kod `/opt/fanatik/` altında.

### Build ve Restart
```bash
# Sunucuya bağlan
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com

# nvm yükle
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Proje dizinine git
cd /opt/fanatik

# Build
npx next build

# PM2 ile yeniden başlat
pm2 restart fanatik --update-env
```

### Tek Komutla Deploy
```bash
ssh -i "fanatik-key.pem" admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com \
  "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \. \"\$NVM_DIR/nvm.sh\" && \
  cd /opt/fanatik && npx next build && pm2 restart fanatik --update-env"
```

---

## Domain Değişikliği (fanatiksin.com)

### Adımlar

1. **Domain Satın Al**
   - fanatiksin.com domain'ini satın al

2. **Cloudflare'e Ekle**
   - Cloudflare dashboard'dan domain ekle
   - Nameserver'ları güncelle

3. **DNS Kaydı Oluştur**
   ```
   nekadar.fanatiksin.com → 35.159.21.163 (A kaydı)
   ```

4. **Nginx Config Güncelle**
   ```nginx
   server {
     listen 80;
     server_name nekadar.fanatiksin.com;
     location / {
       proxy_pass http://localhost:3000;
       # ... diğer ayarlar
     }
   }
   ```

5. **SSL/TLS Ayarları**
   - Cloudflare SSL/TLS modunu "Full" yap
   - Origin Certificate oluştur (opsiyonel)

6. **Test Et**
   ```bash
   curl -I https://nekadar.fanatiksin.com
   ```

---

## Monitoring

### PM2 Logs
```bash
# Tüm loglar
pm2 logs

# Sadece fanatik logları
pm2 logs fanatik

# Son 100 satır
pm2 logs fanatik --lines 100
```

### Sunucu Kaynakları
```bash
# CPU/RAM kullanımı
top

# Disk kullanımı
df -h

# Network
netstat -tuln
```

### Uptime Kontrolü
```bash
# Site erişilebilir mi?
curl -I http://fanatiksin.cbsolutions.com.tr

# PM2 durumu
pm2 status
```

---

## Backup

### Veritabanı Yedekleme
Supabase otomatik yedekleme yapıyor. Manuel yedekleme için:
```bash
# Supabase dashboard'dan backup al
# veya pg_dump kullan
```

### Kod Yedekleme
```bash
# Sunucudan local'e çek
rsync -avz -e "ssh -i fanatik-key.pem" \
  admin@ec2-35-159-21-163.eu-central-1.compute.amazonaws.com:/opt/fanatik/ \
  ./backup/
```

---

## Troubleshooting

### Site Açılmıyor
```bash
# PM2 durumu kontrol et
pm2 status

# Logları kontrol et
pm2 logs fanatik --lines 50

# Nginx durumu
sudo systemctl status nginx

# Port kontrolü
netstat -tuln | grep 3000
```

### Build Hatası
```bash
# Node modules temizle
rm -rf node_modules .next
pnpm install
npx next build
```

### Memory Sorunları
```bash
# PM2 memory limiti
pm2 restart fanatik --max-memory-restart 500M
```

### Database Bağlantı Hatası
```bash
# Supabase credentials kontrol et
cat .env.local

# Supabase dashboard'dan bağlantı test et
```

---

## Güvenlik

### SSH Key
- **Dosya:** `fanatik-key.pem`
- **İzinler:** `chmod 400 fanatik-key.pem`
- **Konum:** Proje dizininde

### Firewall
- SSH (22) - Sadece belirli IP'lerden
- HTTP (80) - Herkese açık
- HTTPS (443) - Herkese açık (gelecekte)

### Environment Variables
- `.env.local` asla commit edilmez
- Secrets `.gitignore`'da
- Supabase credentials güvenli saklanır
