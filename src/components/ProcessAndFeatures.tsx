import { FileQuestion, LayoutDashboard, PlayCircle, Bot, ClipboardList, CheckSquare, Dumbbell, MessageSquare, TrendingUp, Users } from 'lucide-react';

export function ProcessAndFeatures() {
  return (
    <>
      <section className="py-32 bg-white" id="how-it-works">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-20 leading-tight">
            Satu Platform. Empat Langkah.<br/>Arah yang Jelas Setiap Hari.
          </h2>
          <div className="grid md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-teal-muted -z-10"></div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-teal-muted text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <FileQuestion className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-primary mb-3 text-lg">1. Smart Screening</h3>
              <p className="text-sm text-on-surface-variant">Isi kuesioner singkat berbasis standar milestone perkembangan bicara.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-teal-muted text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <LayoutDashboard className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-primary mb-3 text-lg">2. Dashboard Personal</h3>
              <p className="text-sm text-on-surface-variant">Dapatkan profil perkembangan unik anak Anda secara visual.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-teal-muted text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <PlayCircle className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-primary mb-3 text-lg">3. Program Harian</h3>
              <p className="text-sm text-on-surface-variant">Lakukan aktivitas stimulasi terukur selama 15-30 menit sehari.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-teal-muted text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <Bot className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-primary mb-3 text-lg">4. AI Assistant</h3>
              <p className="text-sm text-on-surface-variant">Tanya apa saja seputar perkembangan anak 24/7 di dalam aplikasi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-container-low" id="features">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 py-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">Dilengkapi Fitur Cerdas untuk Orang Tua Modern</h2>
              <p className="text-on-surface-variant mb-8 text-lg">Dirancang untuk memudahkan peran Anda sebagai stimulator utama anak di rumah.</p>
              <div className="p-6 bg-primary/10 rounded-2xl border border-primary/20">
                <p className="text-sm font-semibold text-primary">"Sangat membantu saat suami juga ingin tahu apa yang harus dilakukan sore ini."</p>
                <p className="text-xs text-primary mt-2">— Ibu Siska, Pengguna Premium</p>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <ClipboardList className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">Smart Screening</h4>
                <p className="text-sm text-on-surface-variant">Analisis berbasis data untuk memetakan kemampuan bicara anak saat ini.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <CheckSquare className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">Checklist Milestone</h4>
                <p className="text-sm text-on-surface-variant">Pantau apakah si kecil sudah mencapai standar perkembangan usianya.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <Dumbbell className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">Stimulasi Harian</h4>
                <p className="text-sm text-on-surface-variant">Video dan instruksi langkah-demi-langkah latihan bicara yang seru.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <MessageSquare className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">AI Assistant</h4>
                <p className="text-sm text-on-surface-variant">Konsultasi cepat untuk keraguan kecil yang Anda rasakan sehari-hari.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <TrendingUp className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">Progress Tracker</h4>
                <p className="text-sm text-on-surface-variant">Laporan grafik mingguan yang menunjukkan perkembangan nyata.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl card-shadow flex flex-col gap-4">
                <Users className="text-primary w-10 h-10" />
                <h4 className="font-bold text-lg">Akses Multi-Pengasuh</h4>
                <p className="text-sm text-on-surface-variant">Ajak Ayah, Nenek, atau Babysitter untuk memiliki satu visi stimulasi.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
