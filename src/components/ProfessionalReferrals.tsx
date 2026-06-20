import React, { useState, useEffect } from 'react';
import { apiService, Child } from '../services/api';
import { ReferralResource } from '../../server/content';
import { ShieldAlert, HelpCircle, GraduationCap, MapPin, Phone, MessageSquare, Download, AlertCircle } from 'lucide-react';

interface ReferralsProps {
  child?: Child;
}

export const ProfessionalReferrals: React.FC<ReferralsProps> = ({ child }) => {
  const [resources, setResources] = useState<ReferralResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await apiService.getReferrals();
        setResources(data);
      } catch (err) {
        console.error('Failed to fetch referrals:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  const handleExportPDF = () => {
    // Alert info on how to save
    alert('Laporan PDF perkembangan anak sedang digenerate. Ini adalah laporan yang menggabungkan hasil Screening Smart dan riwayat stimulasi harian untuk dibawa langsung saat konsultasi dokter/terapi wicara.');
    
    // Simple mock printable layout triggering
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Clinician Guidance Section */}
      <div className="bg-white p-8 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-error/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex gap-4 items-start mb-6">
          <div className="p-3.5 bg-error/10 text-error rounded-2xl">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg text-on-surface">Panduan Rujukan Profesional</h3>
            <p className="text-sm text-outline mt-0.5">
              Kapan Anda harus membawa {child ? child.name : 'anak'} ke ahli spesialis tumbuh kembang?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-on-surface/95 leading-relaxed">
          <div className="space-y-3 bg-surface-container/30 p-5 rounded-2xl border border-outline-variant/15">
            <h4 className="font-bold text-error flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              Red Flags Utama (Kewaspadaan Tinggi)
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-xs text-on-surface-variant">
              <li>
                <strong>Regresi Bahasa:</strong> Anak kehilangan kemampuan kata atau bicara yang sebelumnya sudah bisa ia ucapkan secara konsisten (di usia berapapun).
              </li>
              <li>
                <strong>Kurangnya Respons Sosial:</strong> Tidak ada kontak mata, tidak menoleh saat dipanggil namanya pada usia 12 bulan+, atau tidak tersenyum responsif.
              </li>
              <li>
                <strong>Minim Gestur Komunikasi:</strong> Anak tidak menunjuk (*pointing*) dengan telunjuk untuk menunjukkan minat benda pada usia 15-18 bulan.
              </li>
              <li>
                <strong>Ketiadaan Kata:</strong> Belum ada kata bermakna sama sekali di usia 18 bulan, atau frasa 2 kata spontan di usia 24 bulan.
              </li>
            </ul>
          </div>

          <div className="space-y-4 bg-surface-container/30 p-5 rounded-2xl border border-outline-variant/15">
            <h4 className="font-bold text-primary flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary shrink-0" />
              Perbedaan Peran Ahli
            </h4>
            <div className="space-y-3 text-xs text-on-surface-variant">
              <p>
                <strong>Dokter Anak Sp.A(K) Tumbuh Kembang:</strong> Melakukan pemeriksaan menyeluruh secara klinis, mengecek fisik motorik, saraf otak, dan memberikan diagnosis formal serta rujukan terapi.
              </p>
              <p>
                <strong>Terapis Wicara (SLP):</strong> Tenaga ahli yang secara spesifik melatih anak melafalkan suara (artikulasi), menangkap kosakata (reseptif), merangkai kalimat (ekspresif), serta otot-otot mulut.
              </p>
              <p>
                <strong>Psikolog Anak:</strong> Berfokus pada evaluasi perilaku sosial-emosional anak, mengukur IQ, mendeteksi spektrum autisme, dan melatih interaksi sosial.
              </p>
            </div>
          </div>
        </div>

        {child && (
          <div className="mt-8 pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs text-outline max-w-lg">
              <p className="font-bold text-on-surface">Tips untuk Sesi Konsultasi Anda:</p>
              <p className="mt-0.5">Ekspor hasil screening perkembangan {child.name} di TumbuhKata untuk ditunjukkan sebagai data penunjang awal bagi dokter atau terapis wicara.</p>
            </div>
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-6 py-3.5 bg-primary text-white hover:bg-surface-tint rounded-xl text-sm font-bold shadow-lg shadow-primary/10 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Ekspor Laporan PDF
            </button>
          </div>
        )}
      </div>

      {/* Directory of Referrals */}
      <div>
        <h3 className="font-display font-extrabold text-xl text-on-surface mb-6">Daftar Rujukan Terkait</h3>

        {loading ? (
          <div className="py-8 text-center bg-white rounded-3xl border border-outline-variant/30">
            <div className="animate-spin inline-block w-6 h-6 border-2 border-primary border-t-transparent rounded-full mb-2"></div>
            <p className="text-xs text-outline">Memuat daftar rekomendasi klinik...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((res) => (
              <div
                key={res.id}
                className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm flex flex-col justify-between hover:border-primary hover:scale-[1.01] transition-all"
              >
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 text-[10px] font-bold rounded uppercase mb-3 ${
                      res.category === 'SLP'
                        ? 'bg-purple-100 text-purple-700'
                        : res.category === 'Pediatrician'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {res.category === 'SLP'
                      ? 'Terapi Wicara'
                      : res.category === 'Pediatrician'
                      ? 'Dokter Anak'
                      : 'Psikolog Anak'}
                  </span>
                  <h4 className="font-display font-bold text-sm text-on-surface leading-snug">{res.name}</h4>
                  <p className="text-xs text-outline mt-2 leading-relaxed">{res.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-outline-variant/15 space-y-2 text-xxs text-outline font-semibold">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{res.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{res.contact}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hospital QA Banner */}
      <div className="bg-teal-muted/40 p-6 rounded-3xl border border-primary-fixed-dim/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="font-display font-extrabold text-sm text-primary">Butuh Asistensi Pencarian Rumah Sakit Terdekat?</h4>
          <p className="text-xs text-outline max-w-xl">
            Tim TumbuhKata menyediakan panduan koordinasi manual ke BPJS Kesehatan atau asuransi swasta agar anak Anda bisa dicover penuh untuk terapi wicara.
          </p>
        </div>
        <a
          href="https://wa.me/628123456789"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-5 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-xl text-xs font-bold transition-all shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          Hubungi Hotline Care
        </a>
      </div>
    </div>
  );
};
