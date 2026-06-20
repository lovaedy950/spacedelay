import { Mic, Eye, Smile, Users, ShieldCheck, X, CheckCircle } from 'lucide-react';

export function BenefitsAndTable() {
  return (
    <>
      <section className="py-32 bg-primary text-on-primary">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16">Bayangkan 30 Hari ke Depan...</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white/10 rounded-3xl backdrop-blur-sm">
              <Mic className="w-12 h-12" />
              <h3 className="font-bold text-lg">Tahu harus berkata apa</h3>
              <p className="text-sm opacity-90">Tidak ada lagi kebingungan saat mengajak anak bermain.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white/10 rounded-3xl backdrop-blur-sm">
              <Eye className="w-12 h-12" />
              <h3 className="font-bold text-lg">Memahami kondisi objektif</h3>
              <p className="text-sm opacity-90">Melihat progres melalui data, bukan sekadar perasaan.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white/10 rounded-3xl backdrop-blur-sm">
              <Smile className="w-12 h-12" />
              <h3 className="font-bold text-lg">Pikiran tenang</h3>
              <p className="text-sm opacity-90">Kecemasan berkurang karena Anda sudah berada di jalur yang benar.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white/10 rounded-3xl backdrop-blur-sm">
              <Users className="w-12 h-12" />
              <h3 className="font-bold text-lg">Keluarga selaras</h3>
              <p className="text-sm opacity-90">Semua pengasuh mengikuti satu pola stimulasi yang sama.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-warm border-y border-outline-variant/20 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-primary w-12 h-12 fill-primary/10" />
            <div className="text-primary font-bold text-xl uppercase tracking-widest whitespace-nowrap">Scientific Standard</div>
          </div>
          <div className="h-10 w-px bg-outline-variant/40 hidden md:block"></div>
          <p className="text-on-surface-variant font-medium text-center md:text-left text-lg">Disusun Bersama Prinsip Tumbuh Kembang Anak & Praktisi Terapi Wicara.</p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-16">Dibandingkan Cara yang Biasa Dilakukan Orang Tua</h2>
          <div className="overflow-x-auto pb-4">
            <table className="w-full border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-teal-muted">
                  <th className="p-6 text-left font-bold text-primary rounded-tl-3xl">Fitur / Kebutuhan</th>
                  <th className="p-6 text-center font-bold text-primary">Medsos / TikTok</th>
                  <th className="p-6 text-center font-bold text-primary">Google Search</th>
                  <th className="p-6 text-center font-bold text-primary bg-primary text-on-primary rounded-tr-3xl">TumbuhKata</th>
                </tr>
              </thead>
              <tbody className="text-on-surface-variant">
                <tr className="border-b border-outline-variant/20 hover:bg-surface-warm/50 transition-colors">
                  <td className="p-6 font-semibold">Berbasis Profil Anak</td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6 bg-primary/5"><CheckCircle className="text-success-green mx-auto w-6 h-6" /></td>
                </tr>
                <tr className="border-b border-outline-variant/20 hover:bg-surface-warm/50 transition-colors">
                  <td className="p-6 font-semibold">Rencana Harian Terstruktur</td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6 bg-primary/5"><CheckCircle className="text-success-green mx-auto w-6 h-6" /></td>
                </tr>
                <tr className="border-b border-outline-variant/20 hover:bg-surface-warm/50 transition-colors">
                  <td className="p-6 font-semibold">Pantauan Progres (Data)</td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6 bg-primary/5"><CheckCircle className="text-success-green mx-auto w-6 h-6" /></td>
                </tr>
                <tr className="hover:bg-surface-warm/50 transition-colors">
                  <td className="p-6 font-semibold rounded-bl-3xl">Konsultasi AI 24/7</td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6"><X className="text-error mx-auto w-6 h-6" /></td>
                  <td className="p-6 bg-primary/5 rounded-br-3xl"><CheckCircle className="text-success-green mx-auto w-6 h-6" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
