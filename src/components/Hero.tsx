import { ClipboardCheck, Calendar, Brain, BarChart } from 'lucide-react';

interface HeroProps {
  onStartClick?: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden px-4 md:px-10 max-w-[1200px] mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative z-10">
          <h1 className="font-display text-4xl md:text-[48px] text-primary mb-6 leading-tight font-bold tracking-tight">
            Anda Sudah Tahu Ada yang Perlu Diperhatikan pada Bicara Anak...
          </h1>
          <p className="font-body text-lg text-on-surface-variant mb-10 leading-relaxed">
            Hentikan tebak-tebakan. Dapatkan arahan klinis yang personal untuk stimulasi bicara anak di rumah, tanpa harus menunggu jadwal konsultasi yang lama.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={onStartClick}
              className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all text-center cursor-pointer"
            >
              Mulai Trial Gratis — Screening Pertama Tanpa Biaya
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="text-primary bg-teal-muted p-2 rounded-lg w-10 h-10" />
              <span className="font-semibold text-sm text-on-surface">Screening milestone</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="text-primary bg-teal-muted p-2 rounded-lg w-10 h-10" />
              <span className="font-semibold text-sm text-on-surface">Program harian</span>
            </div>
            <div className="flex items-center gap-3">
              <Brain className="text-primary bg-teal-muted p-2 rounded-lg w-10 h-10" />
              <span className="font-semibold text-sm text-on-surface">AI Assistant</span>
            </div>
            <div className="flex items-center gap-3">
              <BarChart className="text-primary bg-teal-muted p-2 rounded-lg w-10 h-10" />
              <span className="font-semibold text-sm text-on-surface">Laporan mingguan</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-primary/5 absolute inset-0 rounded-[40px] -rotate-3 scale-105"></div>
          <div className="relative rounded-[32px] overflow-hidden card-shadow bg-white aspect-[4/5]">
            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDveXY8uuFJgG2oJbA9kBQOIY8osfbqPS7JBr4SdT_yosfrqwdjngewPlUrxdLlkqvFh8e_2wY-NKLFxoWPLBSDlwmy-zCl68Hu-KoE87WQJO5tcDsZ2edNLt_FYWXnHIG1ZYHIaG0MX3OlGvIBBfIaLpfyPSGQDWvDVXAgGh4A2r4s53gWMPM7HQolzS-Z0BW6N_1OgkE1KvIxBuDWouuzGQYaf0rtj-IwJUeDpL3JwdQ5sE6YDMfxjjbIa4ZSGek7AGs_Nr8xmBE')"}}></div>
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 bg-success-green rounded-full"></div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Live Progress</span>
              </div>
              <p className="text-sm font-semibold text-primary">"Si kecil sudah mulai menunjuk benda saat namanya disebutkan!"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
