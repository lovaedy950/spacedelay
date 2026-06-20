import { Quote, X, CheckCircle } from 'lucide-react';

export function ProblemsAndComparison() {
  return (
    <>
      <section className="bg-surface-container py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-16">Anda Sudah Baca Banyak Artikel...</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 bg-white rounded-3xl card-shadow border-t-4 border-growth-orange text-left">
              <Quote className="text-growth-orange w-10 h-10 mb-4 fill-growth-orange opacity-40" />
              <p className="text-on-surface italic leading-relaxed text-lg">
                "Saya bingung, di Google katanya harus begini, di TikTok katanya begitu. Mana yang benar untuk anak saya?"
              </p>
            </div>
            <div className="p-10 bg-white rounded-3xl card-shadow border-t-4 border-growth-orange text-left">
              <Quote className="text-growth-orange w-10 h-10 mb-4 fill-growth-orange opacity-40" />
              <p className="text-on-surface italic leading-relaxed text-lg">
                "Waktu saya habis buat cari ide stimulasi, tapi pas dipraktekkan anak malah bosan atau saya yang stres."
              </p>
            </div>
            <div className="p-10 bg-white rounded-3xl card-shadow border-t-4 border-growth-orange text-left">
              <Quote className="text-growth-orange w-10 h-10 mb-4 fill-growth-orange opacity-40" />
              <p className="text-on-surface italic leading-relaxed text-lg">
                "Konsultasi ke RS antrinya berbulan-bulan. Saya takut waktu emas anak saya terbuang percuma."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-warm">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="text-center mb-20">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">Mengapa Cara Lama Tidak Cukup?</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Informasi yang tersebar di internet bersifat umum, bukan untuk profil unik anak Anda.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-8 rounded-3xl bg-white border border-outline-variant/30 flex flex-col items-center text-center opacity-70">
              <div className="font-bold text-on-surface-variant mb-4">Google & TikTok</div>
              <p className="text-sm text-on-surface-variant">Informasi acak & sering kontradiktif membuat cemas.</p>
              <div className="mt-auto pt-6 text-error flex items-center gap-1 font-bold">
                <X className="w-4 h-4" /> Membingungkan
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-outline-variant/30 flex flex-col items-center text-center opacity-70">
              <div className="font-bold text-on-surface-variant mb-4">Grup Parenting</div>
              <p className="text-sm text-on-surface-variant">Saran berbasis pengalaman pribadi, bukan klinis.</p>
              <div className="mt-auto pt-6 text-error flex items-center gap-1 font-bold">
                <X className="w-4 h-4" /> Subjektif
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-outline-variant/30 flex flex-col items-center text-center opacity-70">
              <div className="font-bold text-on-surface-variant mb-4">Konsultasi RS</div>
              <p className="text-sm text-on-surface-variant">Terlalu mahal dan antrean sangat panjang.</p>
              <div className="mt-auto pt-6 text-error flex items-center gap-1 font-bold">
                <X className="w-4 h-4" /> Lambat
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-primary-container text-on-primary-container ring-4 ring-primary shadow-2xl flex flex-col items-center text-center lg:scale-105 z-10">
              <div className="font-bold text-xl mb-4 text-white">TumbuhKata</div>
              <p className="text-sm text-on-primary-container/80 text-white/90">Rencana harian klinis yang disesuaikan dengan progress anak.</p>
              <div className="mt-auto pt-6 text-primary-fixed flex items-center gap-1 font-bold">
                <CheckCircle className="w-4 h-4 fill-primary-fixed text-primary-container" /> Tepat Sasaran
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
