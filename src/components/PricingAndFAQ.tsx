import { useState } from 'react';
import { Check, Lock, Zap, ChevronDown } from 'lucide-react';

export function PricingAndFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Apakah aplikasi ini bisa menggantikan terapis wicara?",
      a: "TumbuhKata bukan pengganti terapis. Kami adalah pendamping untuk stimulasi di rumah agar waktu bermain Anda lebih berkualitas dan terarah secara klinis. Jika anak Anda didiagnosa membutuhkan terapi intensif, aplikasi ini sangat baik digunakan sebagai pelengkap latihan di rumah."
    },
    {
      q: "Anak saya berumur 18 bulan tapi belum bicara, apakah cocok?",
      a: "Sangat cocok. Usia 1-3 tahun adalah \"golden age\" untuk stimulasi bahasa. Screening kami akan membantu Anda melihat apakah si kecil hanya butuh stimulasi lebih banyak atau ada area tertentu yang perlu perhatian khusus."
    },
    {
      q: "Berapa lama waktu yang dibutuhkan setiap harinya?",
      a: "Hanya butuh 15-30 menit per hari. Yang paling penting adalah konsistensi, bukan durasi yang lama. Program kami dirancang agar mudah disisipkan dalam rutinitas harian orang tua yang sibuk."
    },
    {
      q: "Apakah satu akun bisa digunakan oleh suami/istri?",
      a: "Ya, paket Starter ke atas mendukung akses multi-pengasuh. Ini memastikan anak mendapatkan stimulasi yang konsisten meskipun orang tua bergantian menjaganya."
    }
  ];

  return (
    <>
      <section className="py-32 bg-surface-warm" id="pricing">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">Mulai Gratis, Upgrade Saat Anda Siap</h2>
            <p className="text-on-surface-variant text-lg">Satu investasi kecil untuk masa depan bicara si kecil.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            
            <div className="bg-white p-10 rounded-[32px] border border-outline-variant/30 flex flex-col h-full lg:min-h-[500px]">
              <h3 className="font-bold text-xl mb-2">Trial Gratis</h3>
              <div className="text-4xl font-extrabold text-primary mb-6">Rp 0 <span className="text-sm font-normal text-on-surface-variant">/ 7 hari</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex gap-3 text-sm items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> 1x Smart Screening</li>
                <li className="flex gap-3 text-sm items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Milestone Dashboard</li>
                <li className="flex gap-3 text-sm opacity-40 items-center"><Lock className="w-5 h-5 flex-shrink-0" /> Stimulasi Harian</li>
                <li className="flex gap-3 text-sm opacity-40 items-center"><Lock className="w-5 h-5 flex-shrink-0" /> AI Assistant</li>
              </ul>
              <button className="w-full py-4 border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all cursor-pointer">Pilih Trial</button>
            </div>

            <div className="bg-white p-10 rounded-[32px] ring-4 ring-primary shadow-2xl flex flex-col relative md:scale-105 z-10 h-full lg:min-h-[540px]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-growth-orange text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap">Terpopuler</div>
              <h3 className="font-bold text-xl mb-2">Paket Starter</h3>
              <div className="text-4xl font-extrabold text-primary mb-6">Rp 149rb <span className="text-sm font-normal text-on-surface-variant">/ bulan</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex gap-3 text-sm font-semibold items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Unlimited Screening</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Program Stimulasi (30 Hari)</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Akses 1 Pengasuh Tambahan</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Laporan Perkembangan</li>
              </ul>
              <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-full hover:bg-primary/90 hover:shadow-lg transition-all cursor-pointer mt-auto">Mulai Starter</button>
            </div>

            <div className="bg-white p-10 rounded-[32px] border border-outline-variant/30 flex flex-col h-full lg:min-h-[500px]">
              <h3 className="font-bold text-xl mb-2">Paket Premium</h3>
              <div className="text-4xl font-extrabold text-primary mb-6">Rp 299rb <span className="text-sm font-normal text-on-surface-variant">/ 3 bulan</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex gap-3 text-sm items-center"><Check className="text-primary w-5 h-5 flex-shrink-0" /> Semua fitur Starter</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Zap className="text-growth-orange w-5 h-5 flex-shrink-0" /> Akses AI Assistant Unlimitied</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Zap className="text-growth-orange w-5 h-5 flex-shrink-0" /> E-Book Panduan Eksklusif</li>
                <li className="flex gap-3 text-sm font-semibold items-center"><Zap className="text-growth-orange w-5 h-5 flex-shrink-0" /> Akses 4 Pengasuh</li>
              </ul>
              <button className="w-full py-4 border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all cursor-pointer mt-auto">Pilih Premium</button>
            </div>
          </div>
          <p className="text-center mt-12 text-sm text-on-surface-variant italic">
            *TumbuhKata adalah platform stimulasi mandiri dan bukan pengganti diagnosis medis formal atau terapi wicara klinis.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white" id="faq">
        <div className="max-w-3xl mx-auto px-4 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-16">Pertanyaan yang Sering Diajukan</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  className="w-full p-6 text-left flex justify-between items-center bg-surface-container-low hover:bg-teal-muted transition-colors cursor-pointer"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-bold text-lg text-primary">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-200 flex-shrink-0 ml-4 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="p-6 text-on-surface-variant bg-white text-base leading-relaxed border-t border-outline-variant/20">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
