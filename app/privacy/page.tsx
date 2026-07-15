import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm mb-6 inline-block">&larr; Ana Sayfaya Don</Link>
        <h1 className="text-3xl font-bold text-white mb-6">Gizlilik Politikasi</h1>
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 text-gray-300 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Veri Sorumlusu</h2>
            <p>Ne Kadar Fanatiksin uygulamasi olarak, 6698 sayili Kisisel Verilerin Korunmasi Kanunu (KVKK) kapsaminda veri sorumlu olarak hareket etmekteyiz.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Toplanan Veriler</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Nickname (kullanici adi)</li>
              <li>E-posta adresi veya telefon numarasi (kayitli kullanicilar icin)</li>
              <li>IP adresi ve tarayici bilgileri (User-Agent)</li>
              <li>Erisim zamanlari ve sureleri</li>
              <li>Takim tercihleri ve puan bilgileri</li>
              <li>Oturum sureleri ve aktivite verileri</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Verilerin Islenme Amaclari</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Uyelik islemlerinin yurutulmesi</li>
              <li>Takim secimi ve puan takibi</li>
              <li>Guvenlik ve yetkilendirme</li>
              <li>5651 sayili kanun geregi erisim kayitlarinin tutulmasi</li>
              <li>Istatistiksel analiz</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Verilerin Saklanmasi</h2>
            <p>Kisisel verileriniz, 5651 sayili kanun geregi erisim kayitlari en az 2 yil sureyle saklanmaktadir. Diger kisisel veriler, amacin gerektirdigi sure boyunca saklanir. KVKK kapsaminda silme talebinde bulunabilirsiniz.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Haklariniz (KVKK Madde 11)</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Kisisel verilerinizin islenip islenmedigini ogrenme</li>
              <li>Islenmis ise buna iliskin bilgi talep etme</li>
              <li>Islenme amacini ve bunlarin amacina uygun kullanilip kullanilmadigini ogrenme</li>
              <li>Yurt icinde veya yurt disinda aktarildigi ucuncu kisileri bilme</li>
              <li>Eksik veya yanlis islenmis olmasi halinde duzeltilmesini isteme</li>
              <li>KVKK Madde 7 kapsaminda silinmesini veya yok edilmesini isteme</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Iletisim</h2>
            <p>KVKK kapsamindaki haklariniza iliskin taleplerinizi iletmek icin bizimle iletisime gecebilirsiniz.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
