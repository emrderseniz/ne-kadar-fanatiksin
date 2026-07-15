# Yasal Uyumluluk

**Son Güncelleme:** 15 Temmuz 2026

## KVKK (6698 Sayılı Kişisel Verilerin Korunması Kanunu)

### Veri Sorumlusu
Ne Kadar Fanatiksin uygulaması olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlu olarak hareket etmekteyiz.

### Toplanan Veriler

**Zorunlu Veriler:**
- Nickname (kullanıcı adı)
- IP adresi
- Tarayıcı bilgileri (User-Agent)
- Erişim zamanları ve süreleri

**Opsiyonel Veriler:**
- E-posta adresi (kayıtlı kullanıcılar için)
- Telefon numarası (kayıtlı kullanıcılar için)
- Takım tercihleri
- Puan bilgileri
- Oturum süreleri ve aktivite verileri

### Verilerin İşlenme Amaçları

1. **Üyelik İşlemleri:** Kullanıcı hesabı oluşturma ve yönetme
2. **Hizmet Sunumu:** Takım seçimi, puan takibi, leaderboard
3. **Güvenlik:** Yetkilendirme, kimlik doğrulama
4. **Yasal Yükümlülükler:** 5651 sayılı kanun gereği erişim kayıtlarının tutulması
5. **İstatistiksel Analiz:** Hizmet kalitesini artırma

### Verilerin Saklanması

**Erişim Logları (5651):**
- **Süre:** En az 2 yıl
- **İçerik:** IP adresi, erişim zamanı, kullanıcı bilgileri
- **Amaç:** Yetkili mercilere sunulabilir

**Kişisel Veriler:**
- **Süre:** Amacın gerektirdiği süre boyunca
- **Silme:** KVKK kapsamında silme talebinde bulunulabilir

### İlgili Kişinin Hakları (KVKK Madde 11)

KVKK'nın 11. maddesi kapsamında kullanıcılar aşağıdaki haklara sahiptir:

1. **Bilgi Edinme:** Kişisel verilerinin işlenip işlenmediğini öğrenme
2. **Bilgi Talep:** İşlenmiş ise buna ilişkin bilgi talep etme
3. **Amaç Kontrolü:** İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme
4. **Üçüncü Kişiler:** Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme
5. **Düzeltme:** Eksik veya yanlış işlenmiş olması halinde düzeltilmesini isteme
6. **Silme/Yok Etme:** KVKK Madde 7 kapsamında silinmesini veya yok edilmesini isteme
7. **Bildirim:** Düzeltme, silme, yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme
8. **İtiraz:** İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme
9. **Tazminat:** Kanuna aykırı işlenmesi sebebiyle zarara uğraması halinde zararın giderilmesini talep etme

### Başvuru Yöntemi

KVKK kapsamında haklarınızı kullanmak için:
- Email: [destek@fanatiksin.com](mailto:destek@fanatiksin.com) (planlanan)
- Uygulama içi bildirim sistemi (gelecek)

### Aydınlatma Metni

Uygulamaya kayıt olurken kullanıcılar gizlilik politikasını ve kullanım koşullarını kabul ederler:
- **Gizlilik Politikası:** `/privacy`
- **Kullanım Koşulları:** `/terms`

### VERBİS Kaydı

**Durum:** ⚠️ Planlanmamış  
**Not:** Uygulama büyüdükçe VERBİS (Veri Sorumluları Sicili) kaydı yapılacaktır.

---

## 5651 Sayılı Kanun (İnternet Ortamında Yapılan Yayınların Düzenlenmesi)

### Kapsam

5651 sayılı kanun, internet ortamında yapılan yayınların düzenlenmesi ve bu yayınlarla ilgili erişim kayıtlarının tutulmasını düzenler.

### Erişim Kayıtları

**Tutulması Zorunlu Bilgiler:**
- IP adresi
- Erişim zamanı (tarih, saat)
- Kullanıcı kimliği (varsa)
- İstek yapılan URL
- HTTP metodu (GET, POST, vb.)

**Saklama Süresi:**
- **Minimum:** 2 yıl
- **Maksimum:** Yasal düzenlemelere göre değişebilir

### Uygulama

**Veritabanı:**
```sql
CREATE TABLE access_logs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid,
  ip_address text NOT NULL,
  user_agent text,
  request_path text,
  request_method text,
  status_code integer,
  referrer text,
  created_at timestamptz DEFAULT now()
);
```

**Middleware:**
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown'
  const userAgent = request.headers.get('user-agent') || ''
  const path = request.nextUrl.pathname
  const method = request.method

  // Her sayfa erişimini access_logs tablosuna kaydet
  fetch(`${supabaseUrl}/rest/v1/access_logs`, {
    method: 'POST',
    body: JSON.stringify({
      ip_address: ip,
      user_agent: userAgent,
      request_path: path,
      request_method: method,
    }),
  })

  return NextResponse.next()
}
```

**Admin Panel:**
- `/admin/access-logs` - Erişim loglarını görüntüleme
- IP adresine göre filtreleme
- Kullanıcıya göre filtreleme
- Pagination

### Yetkili Mercilere Bildirim

5651 sayılı kanun gereği, yetkili merciler (Emniyet Genel Müdürlüğü, BTK) talep ettiğinde erişim kayıtları sunulmak zorundadır.

**İletişim:**
- Email: [legal@fanatiksin.com](mailto:legal@fanatiksin.com) (planlanan)

---

## Çerez (Cookie) Politikası

### Kullanılan Çerezler

**Zorunlu Çerezler:**
- `fanatik_session` - Oturum yönetimi
  - HttpOnly: true
  - Secure: false (HTTP için)
  - SameSite: lax
  - MaxAge: 2592000 (30 gün)

**Opsiyonel Çerezler:**
- Henüz yok (gelecekte analytics eklenebilir)

### Çerez Aydınlatması

Uygulamaya ilk girişte kullanıcıya çerez kullanımı hakkında bilgi verilir (gelecek özellik).

---

## Kullanım Koşulları

### Kabul

Ne Kadar Fanatiksin uygulamasını kullanarak bu kullanım koşullarını kabul etmiş olursunuz.

### Hizmet

Ne Kadar Fanatiksin, kullanıcıların spor takımlarını seçerek taraftarlık yarışmasına katıldığı bir web uygulamasıdır. Sayfa açıkken zamanlayıcı başlar ve puanlar birikir.

### Kullanıcı Hesapları

**Guest Hesap:**
- Sadece nickname ile giriş yapabilirsiniz
- Puanlarınız birikir
- Tarayıcı cookie ile tanınırsınız

**Kayıtlı Hesap:**
- Nickname + e-posta/telefon + şifre ile kayıt olabilirsiniz
- Nickname'iniz benzersiz olmalıdır (3-20 karakter, harf, rakam, alt çizgi)
- Her cihazdan giriş yapabilirsiniz

### Davranış Kuralları

- Uygulamayı yasal olmayan amaçlarla kullanamazsınız
- Başkalarının hesaplarına erişemezsiniz
- Sistemi suistimal edemezsiniz (bot, otomasyon vb.)

### Veri Toplama

Uygulama, 5651 sayılı kanun gereği erişim kayıtlarını (IP adresi, erişim zamanı) 2 yıl süreyle saklar. Detaylı bilgi için Gizlilik Politikası'nı inceleyin.

### Değişiklikler

Bu koşullar değişebilir. Değişiklikler uygulamada yayımlandıktan sonra geçerli olur.

---

## Güvenlik

### Şifre Hashleme

**Algoritma:** pbkdf2  
**Salt:** 16 byte random  
**Iteration:** 12000  
**Hash Length:** 64 byte  
**Digest:** sha512

**Format:** `salt:hash`

### Session Yönetimi

- Cookie-based session
- HttpOnly flag (XSS koruması)
- SameSite=lax (CSRF koruması)
- 30 gün geçerli

### Admin Yetkisi

- `users.is_admin = true` gerekli
- Session cookie ile doğrulama
- Tüm admin endpoint'leri korunmuş

### Veri İhlali Bildirimi

Veri ihlali durumunda:
- 72 saat içinde KVKK'ya bildirim
- Etkilenen kullanıcılara bildirim
- İhlalin nedeninin araştırılması
- Önlemlerin alınması

**İletişim:** [security@fanatiksin.com](mailto:security@fanatiksin.com) (planlanan)

---

## Uyumluluk Kontrol Listesi

### KVKK
- [x] Aydınlatma metni (gizlilik politikası)
- [x] Kullanım koşulları
- [x] Açık rıza (KVKK checkbox)
- [x] Veri minimizasyonu
- [x] Saklama süresi belirtimi
- [ ] VERBİS kaydı (büyüdükçe)
- [ ] Veri ihlali bildirim prosedürü

### 5651
- [x] Erişim kayıtları tutuluyor
- [x] IP adresi kaydediliyor
- [x] Erişim zamanı kaydediliyor
- [x] 2 yıl saklama
- [ ] Yetkili mercilere bildirim prosedürü

### Genel
- [x] Güvenli şifre hashleme
- [x] Session yönetimi
- [x] Admin yetki kontrolü
- [ ] SSL/TLS (HTTP şu an)
- [ ] Rate limiting
- [ ] Input validasyonu

---

## Gelecek İyileştirmeler

1. **SSL/TLS Sertifikası:** HTTPS'e geçiş
2. **VERBİS Kaydı:** Veri sorumlu sicil kaydı
3. **Çerez Banner:** İlk girişte çerez onayı
4. **Veri İhlali Prosedürü:** Bildirim ve müdahale planı
5. **Gizlilik Etki Değerlendirmesi:** DPIA (Data Protection Impact Assessment)
6. **Açık Rıza Yönetimi:** Kullanıcı tercihleri paneli
