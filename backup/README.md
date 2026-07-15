# Ne Kadar Fanatiksin - Yedekleme

**Tarih:** 2026-07-15
**Sunucu:** AWS EC2 (eu-central-1)

## Hizli Baslangic

```bash
tar xzf fanatik-backup-2026-07-15.tar.gz
cd fanatik
./start.sh
```

## Manuel Baslangic

```bash
tar xzf fanatik-backup-2026-07-15.tar.gz
cd fanatik
pnpm install
pnpm build
pnpm start
```

## Gereksinimler

- Node.js v22+
- pnpm (yoksa otomatik kurulur)

## Icerik

- `fanatik/` - Proje kaynak kodu
- `fanatik/.env.local` - Ortam degiskenleri (Supabase keys dahil)
- `fanatik/start.sh` - Tek tikla baslatma scripti

## Notlar

- `node_modules` ve `.next` haric tutuldu (pnpm install ve pnpm build ile yeniden olusturulur)
- Supabase baglantisi `.env.local` dosyasindaki key'ler ile saglanir
- Ilk calistirmada build ~1-2 dakika surebilir
