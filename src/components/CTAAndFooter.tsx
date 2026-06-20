import { Phone, Smile, Activity, AtSign } from 'lucide-react';

export function CTAAndFooter() {
  return (
    <>
      <section className="py-32 bg-surface-warm">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 text-center">
          <div className="bg-primary p-12 md:p-24 rounded-[40px] md:rounded-[64px] text-on-primary relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-[40px] font-bold mb-10 leading-tight">Anda Tidak Perlu Menebak Lagi.<br/>Mulai dari Screening Hari Ini.</h2>
              <div className="flex flex-col md:flex-row justify-center gap-8 items-center">
                <button className="bg-growth-orange text-white px-10 py-5 rounded-full font-bold text-lg md:text-xl hover:scale-105 transition-all shadow-[0_10px_20px_-10px_rgba(231,111,81,0.5)] cursor-pointer">
                  Mulai Screening Gratis Sekarang
                </button>
                <div className="flex flex-col items-center md:items-start text-white">
                  <span className="text-sm opacity-80 mb-1">Ada pertanyaan langsung? Hubungi kami:</span>
                  <a className="font-bold text-lg flex items-center gap-2 hover:underline" href="tel:085727642200">
                    <Phone className="w-5 h-5" /> 0857-2764-2200
                  </a>
                </div>
              </div>
            </div>
            {/* Decorative background circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/5 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl"></div>
          </div>
        </div>
      </section>

      <footer className="bg-surface-container py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="md:w-1/3">
              <div className="font-display text-2xl font-bold text-primary mb-4">TumbuhKata</div>
              <p className="max-w-sm text-on-surface-variant text-sm leading-relaxed">
                Mendampingi setiap langkah bicara si kecil dengan ketepatan klinis dan kasih sayang orang tua.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:w-2/3 md:justify-end">
              <div className="flex flex-col gap-4">
                <span className="font-bold text-primary mb-2 text-base">Produk</span>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Smart Screening</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Milestone Tracker</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Stimulasi Harian</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-bold text-primary mb-2 text-base">Dukungan</span>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Privacy Policy</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Terms of Service</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-bold text-primary mb-2 text-base">Kontak</span>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">About Us</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium" href="#">Contact Support</a>
              </div>
            </div>
          </div>
          <div className="border-t border-outline-variant/30 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-on-surface-variant/80 font-medium text-center md:text-left">
              © 2024 TumbuhKata. All rights reserved. Clinical precision with a parent's touch.
            </p>
            <div className="flex gap-6">
              <Smile className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" />
              <Activity className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" />
              <AtSign className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
