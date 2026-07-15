import Link from 'next/link'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm mb-6 inline-block">&larr; Ana Sayfaya Don</Link>
        <h1 className="text-3xl font-bold text-white mb-6">Kullanim Kosullari</h1>
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 text-gray-300 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Kabul</h2>
            <p>Ne Kadar Fanatiksin uygulamasini kullanarak bu kullanim kosullarini kabul etmis olursunuz.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Hizmet</h2>
            <p>Ne Kadar Fanatiksin, kullanicilarin spor takimlarini secerek taraftarlik yarismasina katildigi bir web uygulamasidir. Sayfa acikken zamanlayici baslar ve puanlar birikir.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Kullanici Hesaplari</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Guest hesap: Sadece nickname ile giris yapabilirsiniz</li>
              <li>Kayitli hesap: Nickname + e-posta/telefon + sifre ile kayit olabilirsiniz</li>
              <li>Nickname&apos;ler benzersiz olmalidir (3-20 karakter, harf, rakam, alt cizgi)</li>
              <li>Guest hesaplari 30 gun aktif olmazsa nickname serbest kalir</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Davranis Kurallari</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Uygulamayi yasal olmayan amaclarla kullanamazsiniz</li>
              <li>Baskalarinin hesaplarina erisemezsiniz</li>
              <li>Sistemi suistimal edemezsiniz (bot, otomasyon vb.)</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Veri Toplama</h2>
            <p>Uygulama, 5651 sayili kanun geregi erisim kayitlarini (IP adresi, erisim zamani) 2 yil sureyle saklar. Detayli bilgi icin Gizlilik Politikasi&apos;ni inceleyin.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Degisiklikler</h2>
            <p>Bu kosullar degisebilir. Degisiklikler uygulamada yayimlandiktan sonra gecerli olur.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
