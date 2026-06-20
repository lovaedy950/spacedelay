import React, { useState, useEffect } from 'react';
import { apiService, ScreeningSession } from '../services/api';
import { Question } from '../../server/content';
import { ChevronLeft, ChevronRight, CheckCircle2, ShieldAlert, HelpCircle } from 'lucide-react';

interface ScreeningProps {
  childId: string;
  onSuccess: (session: ScreeningSession) => void;
  onCancel: () => void;
}

export const Screening: React.FC<ScreeningProps> = ({ childId, onSuccess, onCancel }) => {
  const [childName, setChildName] = useState('');
  const [ageInMonths, setAgeInMonths] = useState(0);
  const [matchedAgeGroup, setMatchedAgeGroup] = useState(6);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [qId: string]: 'ya' | 'belum' | 'kadang' }>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const data = await apiService.getScreeningQuestions(childId);
        setChildName(data.childName);
        setAgeInMonths(data.ageInMonths);
        setMatchedAgeGroup(data.matchedAgeGroup);
        setQuestions(data.questions);
        
        // Initialize default answers to empty
        const initialAnswers: typeof answers = {};
        data.questions.forEach(q => {
          initialAnswers[q.id] = 'belum';
        });
        // We do not force default so user explicitly answers or default to 'belum'
      } catch (err: any) {
        setError(err.message || 'Gagal memuat pertanyaan screening.');
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, [childId]);

  const handleOptionSelect = (option: 'ya' | 'kadang' | 'belum') => {
    const qId = questions[currentIndex].id;
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleNext = () => {
    // Check if answered
    const currentQId = questions[currentIndex].id;
    if (!answers[currentQId]) {
      // Prompt user or assume they choose 'belum'
      setAnswers(prev => ({ ...prev, [currentQId]: 'belum' }));
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const result = await apiService.submitScreening(childId, answers);
      onSuccess(result);
    } catch (err: any) {
      setError(err.message || 'Gagal mengirim jawaban. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-xl mx-auto my-12 p-12 text-center bg-white rounded-3xl border border-outline-variant/30 shadow-lg">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4"></div>
        <p className="text-outline">Memuat kuesioner screening perkembangan...</p>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto my-12 p-8 text-center bg-white rounded-3xl border border-error/20 shadow-lg">
        <div className="text-error mb-4"><ShieldAlert className="w-12 h-12 mx-auto" /></div>
        <p className="text-on-surface font-semibold mb-4">{error}</p>
        <button onClick={onCancel} className="px-6 py-2 bg-primary text-white rounded-xl">Kembali</button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;
  const currentAnswer = answers[currentQuestion?.id];

  return (
    <div className="max-w-2xl mx-auto my-12 p-8 bg-white rounded-3xl shadow-xl border border-outline-variant/20 relative">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-display font-extrabold text-primary">Smart Screening</h2>
          <p className="text-xs text-outline">
            Menilai perkembangan {childName} ({ageInMonths} Bulan) • Set Soal {matchedAgeGroup} Bulan
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 bg-teal-muted text-primary rounded-full">
          Soal {currentIndex + 1} dari {questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-surface-container rounded-full h-2 mb-8 overflow-hidden">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/30 mb-8 min-h-[160px] flex flex-col justify-between relative group">
        <div>
          <span className="inline-block px-2.5 py-1 bg-primary-fixed-dim/40 text-primary text-xs font-bold rounded-md uppercase tracking-wider mb-3">
            Domain: {currentQuestion.domain}
          </span>
          <h3 className="text-lg font-semibold text-on-surface leading-relaxed font-display">
            {currentQuestion.questionText}
          </h3>
        </div>

        {currentQuestion.tooltipText && (
          <div className="mt-4 flex gap-2 items-start text-xs text-outline bg-white p-3 rounded-lg border border-outline-variant/10">
            <HelpCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>{currentQuestion.tooltipText}</span>
          </div>
        )}
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          type="button"
          onClick={() => handleOptionSelect('ya')}
          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
            currentAnswer === 'ya'
              ? 'border-success-green bg-success-green/10 text-success-green scale-[1.02]'
              : 'border-outline-variant hover:border-outline text-outline bg-white'
          }`}
        >
          <span className="text-base font-bold">Ya</span>
          <span className="text-xxs opacity-75 mt-1 text-center">Melakukan secara konsisten</span>
        </button>

        <button
          type="button"
          onClick={() => handleOptionSelect('kadang')}
          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
            currentAnswer === 'kadang'
              ? 'border-growth-orange bg-growth-orange/10 text-growth-orange scale-[1.02]'
              : 'border-outline-variant hover:border-outline text-outline bg-white'
          }`}
        >
          <span className="text-base font-bold">Kadang-kadang</span>
          <span className="text-xxs opacity-75 mt-1 text-center">Baru mulai / butuh pemicu</span>
        </button>

        <button
          type="button"
          onClick={() => handleOptionSelect('belum')}
          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
            currentAnswer === 'belum'
              ? 'border-error bg-error/10 text-error scale-[1.02]'
              : 'border-outline-variant hover:border-outline text-outline bg-white'
          }`}
        >
          <span className="text-base font-bold">Belum</span>
          <span className="text-xxs opacity-75 mt-1 text-center">Sama sekali belum bisa</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error/10 border-l-4 border-error text-error text-sm rounded-r-xl">
          {error}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8 pt-4 border-t border-outline-variant/10">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-5 py-3 border border-outline-variant text-outline hover:text-primary hover:border-primary rounded-xl text-sm font-semibold transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Sebelumnya
        </button>

        {currentIndex < questions.length - 1 ? (
          <button
            onClick={handleNext}
            disabled={!currentAnswer}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white hover:bg-surface-tint rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Berikutnya
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting || !currentAnswer}
            className="flex items-center gap-2 px-8 py-3.5 bg-success-green text-white hover:bg-success-green/90 rounded-xl text-sm font-bold shadow-lg shadow-success-green/20 transition-all cursor-pointer disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            {submitting ? 'Menyimpan...' : 'Kirim & Lihat Hasil'}
          </button>
        )}
      </div>

      {/* Disclaimer */}
      <div className="mt-8 p-4 bg-surface-container rounded-xl text-xxs text-outline leading-relaxed border border-outline-variant/20 flex gap-2">
        <ShieldAlert className="w-4 h-4 text-growth-orange shrink-0 mt-0.5" />
        <span>
          <strong>PENTING:</strong> Kuesioner ini dirancang berdasarkan pedoman umum milestone bicara (CDC/WHO) untuk mendeteksi kecenderungan awal. Ini <em>bukan</em> diagnosis medis resmi. Segala keputusan rujukan medis wajib dikonsultasikan kembali dengan dokter anak Anda.
        </span>
      </div>
    </div>
  );
};
