import React, { useState } from 'react';
import { apiService, Child } from '../services/api';
import { Sparkles, Calendar, ChevronRight, UserPlus, ArrowLeft } from 'lucide-react';

interface OnboardingProps {
  userId: string;
  onSuccess: (child: Child) => void;
  onBack: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ userId, onSuccess, onBack }) => {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<'L' | 'P'>('L');
  const [homeLanguage, setHomeLanguage] = useState('Bahasa Indonesia');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Nama anak wajib diisi');
    if (!birthDate) return setError('Tanggal lahir anak wajib diisi');

    // Basic date validation
    const birth = new Date(birthDate);
    const today = new Date();
    if (birth > today) return setError('Tanggal lahir tidak boleh di masa depan');

    // Check age limit (0-7 years)
    const diffTime = Math.abs(today.getTime() - birth.getTime());
    const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    if (diffYears > 7.5) {
      return setError('Platform ini didesain khusus untuk anak usia 0 hingga 7 tahun.');
    }

    setLoading(true);
    setError('');

    try {
      const child = await apiService.createChild(userId, name, birthDate, gender, homeLanguage);
      onSuccess(child);
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan profil anak. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl shadow-xl border border-outline-variant/30 relative overflow-hidden">
      {/* Decorative gradient blur background */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-fixed-dim/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-growth-orange/10 rounded-full blur-3xl pointer-events-none"></div>

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-outline hover:text-primary transition-colors mb-6 group cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Kembali ke Beranda
      </button>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-teal-muted rounded-2xl text-primary mb-4">
          <UserPlus className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-display font-extrabold text-on-surface">Buat Profil Anak</h2>
        <p className="text-sm text-outline mt-2">
          Masukkan detail anak Anda untuk mempersonalisasi screening dan stimulasi.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error/10 border-l-4 border-error text-error text-sm rounded-r-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="child_name" className="block text-sm font-semibold text-on-surface mb-2">
            Nama Panggilan Anak
          </label>
          <input
            id="child_name"
            type="text"
            placeholder="Contoh: Budi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-on-surface"
          />
        </div>

        <div>
          <label htmlFor="birth_date" className="block text-sm font-semibold text-on-surface mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Tanggal Lahir
          </label>
          <input
            id="birth_date"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-on-surface"
          />
          <span className="text-xs text-outline mt-1 block">
            Digunakan untuk menghitung usia presisi bulan secara otomatis.
          </span>
        </div>

        <div>
          <span className="block text-sm font-semibold text-on-surface mb-2">Jenis Kelamin</span>
          <div className="grid grid-cols-2 gap-4">
            <label
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                gender === 'L'
                  ? 'border-primary bg-teal-muted/40 text-primary font-semibold'
                  : 'border-outline-variant hover:border-outline text-outline'
              }`}
            >
              <input
                type="radio"
                name="gender"
                value="L"
                checked={gender === 'L'}
                onChange={() => setGender('L')}
                className="sr-only"
              />
              Laki-laki
            </label>
            <label
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                gender === 'P'
                  ? 'border-primary bg-teal-muted/40 text-primary font-semibold'
                  : 'border-outline-variant hover:border-outline text-outline'
              }`}
            >
              <input
                type="radio"
                name="gender"
                value="P"
                checked={gender === 'P'}
                onChange={() => setGender('P')}
                className="sr-only"
              />
              Perempuan
            </label>
          </div>
        </div>

        <div>
          <label htmlFor="home_language" className="block text-sm font-semibold text-on-surface mb-2">
            Bahasa Pengantar di Rumah
          </label>
          <select
            id="home_language"
            value={homeLanguage}
            onChange={(e) => setHomeLanguage(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-body text-on-surface bg-white"
          >
            <option value="Bahasa Indonesia">Bahasa Indonesia</option>
            <option value="Bahasa Inggris">Bahasa Inggris (Bilingual)</option>
            <option value="Bahasa Daerah">Bahasa Daerah (Jawa/Sunda/dll)</option>
            <option value="Campuran">Campuran (Bilingual)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-primary text-white rounded-xl font-display font-bold hover:bg-surface-tint active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/20 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            'Menyimpan...'
          ) : (
            <>
              Lanjut ke Smart Screening
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-success-green bg-success-green/10 p-3 rounded-lg">
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>Setiap profil anak akan dikunci dengan standar privasi tinggi.</span>
      </div>
    </div>
  );
};
