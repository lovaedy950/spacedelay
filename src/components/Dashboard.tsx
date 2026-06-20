import React, { useState, useEffect } from 'react';
import { apiService, Child, ScreeningSession } from '../services/api';
import { Milestone, StimulationActivity } from '../../server/content';
import { 
  Plus, Sparkles, AlertTriangle, CheckCircle, HelpCircle, 
  BookOpen, Smile, Volume2, Flame, RefreshCw, Layers 
} from 'lucide-react';

interface DashboardProps {
  child: Child;
  userId: string;
  onNavigate: (view: 'dashboard' | 'screening' | 'ai-assistant' | 'tracker' | 'referrals') => void;
  onChildChange: (child: Child) => void;
  onAddChild: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  child, 
  userId, 
  onNavigate, 
  onChildChange,
  onAddChild
}) => {
  const [childrenList, setChildrenList] = useState<Child[]>([]);
  const [screeningHistory, setScreeningHistory] = useState<ScreeningSession[]>([]);
  const [dailyActivity, setDailyActivity] = useState<StimulationActivity | null>(null);
  const [activityLogStatus, setActivityLogStatus] = useState<'selesai' | 'lewati' | 'ulangi' | null>(null);
  const [milestones, setMilestones] = useState<(Milestone & { status: string; updatedAt: string | null })[]>([]);
  const [milestoneDomainFilter, setMilestoneDomainFilter] = useState<'all' | 'reseptif' | 'ekspresif' | 'sosial' | 'artikulasi'>('all');
  const [userPackage, setUserPackage] = useState<'trial' | 'starter' | 'premium'>('trial');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch children list, latest screening session, daily activity, and milestones checklist
  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      setError('');
      try {
        const u = await apiService.getUser(userId);
        setUserPackage(u.activePackage);

        const kids = await apiService.getChildren(userId);
        setChildrenList(kids);

        const history = await apiService.getScreeningHistory(child.id);
        setScreeningHistory(history);

        // Load daily activity
        try {
          const actData = await apiService.getDailyActivity(child.id);
          setDailyActivity(actData.activity);
          setActivityLogStatus(actData.log ? actData.log.status : null);
        } catch (actErr) {
          console.warn('Failed to load daily activity:', actErr);
        }

        // Load milestones
        const milesData = await apiService.getMilestones(child.id);
        setMilestones(milesData.milestones);

      } catch (err: any) {
        setError(err.message || 'Gagal memuat data dashboard.');
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, [child.id, userId]);

  const handleChildSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = childrenList.find(k => k.id === e.target.value);
    if (selected) {
      onChildChange(selected);
    }
  };

  const handleActivityAction = async (status: 'selesai' | 'lewati' | 'ulangi') => {
    if (!dailyActivity) return;
    try {
      await apiService.logActivity(child.id, dailyActivity.id, status, userId);
      setActivityLogStatus(status);
    } catch (err) {
      console.error('Failed to log activity status:', err);
    }
  };

  const handleMilestoneStatusChange = async (milestoneId: string, currentStatus: string, newStatus: 'tercapai' | 'belum' | 'proses') => {
    try {
      await apiService.updateMilestone(child.id, milestoneId, newStatus);
      
      // Update local state list
      setMilestones(prev => 
        prev.map(m => m.id === milestoneId ? { ...m, status: newStatus, updatedAt: new Date().toISOString() } : m)
      );
    } catch (err) {
      console.error('Failed to update milestone status:', err);
    }
  };

  const handlePackageToggle = async (pkg: 'trial' | 'starter' | 'premium') => {
    try {
      const u = await apiService.updatePackage(userId, pkg);
      setUserPackage(u.activePackage);
    } catch (err) {
      console.error('Failed to update package:', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto my-12 p-12 text-center bg-white rounded-3xl border border-outline-variant/30 shadow-lg">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4"></div>
        <p className="text-outline">Memuat data dashboard {child.name}...</p>
      </div>
    );
  }

  const latestSession = screeningHistory[0];
  const overallStatus = latestSession ? latestSession.overallStatus : 'Belum Pernah';
  
  // Filtered milestones
  const filteredMilestones = milestones.filter(m => {
    if (milestoneDomainFilter === 'all') return true;
    return m.domain === milestoneDomainFilter;
  });

  return (
    <div className="max-w-6xl mx-auto my-8 space-y-8">
      {/* Profil Header & Pilihan Anak */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-fixed-dim/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-display font-extrabold text-on-surface">Dashboard Utama</h2>
            <div className="flex items-center gap-2 text-xs text-outline font-semibold">
              <span>Profil Aktif: <strong className="text-primary">{child.name}</strong></span>
              <span>•</span>
              <span>Usia: {child.ageInMonths} Bulan</span>
              {child.gender && (
                <>
                  <span>•</span>
                  <span>Kelamin: {child.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={child.id}
              onChange={handleChildSelect}
              className="px-3.5 py-2 rounded-xl border border-outline-variant text-xs font-bold bg-surface text-on-surface focus:outline-none"
            >
              {childrenList.map(k => (
                <option key={k.id} value={k.id}>{k.name}</option>
              ))}
            </select>
            <button
              onClick={onAddChild}
              className="p-2 bg-primary hover:bg-surface-tint text-white rounded-xl transition-all cursor-pointer flex items-center justify-center"
              title="Tambah Anak Lain"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Package Upgrade Toggle */}
        <div className="flex flex-wrap items-center gap-2 bg-surface-container p-2 rounded-2xl border border-outline-variant/30">
          <span className="text-[10px] font-bold text-outline uppercase px-2">Paket:</span>
          {(['trial', 'starter', 'premium'] as const).map(pkg => (
            <button
              key={pkg}
              onClick={() => handlePackageToggle(pkg)}
              className={`px-3 py-1.5 rounded-xl text-xxs font-bold uppercase transition-all cursor-pointer ${
                userPackage === pkg
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              {pkg}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Screening Results & Daily Stimulation */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Kolom Kiri: Status Perkembangan & Riwayat Screening */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
            <h3 className="font-display font-extrabold text-base text-on-surface mb-4">Hasil Screening Terakhir</h3>
            
            <div className="flex items-center justify-between p-4 bg-surface-container rounded-2xl border border-outline-variant/20 mb-6">
              <div>
                <span className="text-[10px] text-outline font-bold uppercase">Status Tumbuh Kembang</span>
                <h4 className="text-xl font-display font-extrabold text-on-surface mt-0.5">{overallStatus}</h4>
              </div>
              
              <div className={`p-2.5 rounded-xl ${
                overallStatus === 'Red Flag'
                  ? 'bg-error/10 text-error animate-pulse'
                  : overallStatus === 'Perlu Dipantau'
                  ? 'bg-growth-orange/10 text-growth-orange'
                  : overallStatus === 'Sesuai Usia'
                  ? 'bg-success-green/10 text-success-green'
                  : 'bg-outline-variant/10 text-outline'
              }`}>
                {overallStatus === 'Red Flag' ? (
                  <AlertTriangle className="w-8 h-8" />
                ) : (
                  <CheckCircle className="w-8 h-8" />
                )}
              </div>
            </div>

            {/* Score Breakdowns if screening available */}
            {latestSession ? (
              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Pemahaman (Reseptif)</span>
                    <span>{latestSession.scores.reseptif.score}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${latestSession.scores.reseptif.score}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Pengucapan (Ekspresif)</span>
                    <span>{latestSession.scores.ekspresif.score}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-1.5 overflow-hidden">
                    <div className="bg-growth-orange h-1.5 rounded-full" style={{ width: `${latestSession.scores.ekspresif.score}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Sosial & Interaksi</span>
                    <span>{latestSession.scores.sosial.score}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-1.5 overflow-hidden">
                    <div className="bg-success-green h-1.5 rounded-full" style={{ width: `${latestSession.scores.sosial.score}%` }}></div>
                  </div>
                </div>

                {latestSession.scores.artikulasi && (
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Kejelasan Suara (Artikulasi)</span>
                      <span>{latestSession.scores.artikulasi.score}%</span>
                    </div>
                    <div className="w-full bg-surface-container-low rounded-full h-1.5 overflow-hidden">
                      <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${latestSession.scores.artikulasi.score}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-teal-muted/40 rounded-2xl text-center border border-primary-fixed-dim/20 mb-6">
                <p className="text-xs text-outline leading-relaxed">
                  Lakukan screening berkala 5-7 menit untuk menilai status kemampuan bicara anak secara objektif.
                </p>
              </div>
            )}

            <button
              onClick={() => onNavigate('screening')}
              className="w-full py-3 bg-primary hover:bg-surface-tint text-white font-display font-bold text-xs rounded-xl shadow-lg shadow-primary/10 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              {latestSession ? 'Mulai Ulang Screening' : 'Mulai Screening Pertama'}
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Aktivitas Stimulasi Harian */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between h-full min-h-[350px]">
            {/* Header tag */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-growth-orange/10 text-growth-orange text-[10px] font-bold rounded-full uppercase">
                    <Flame className="w-3.5 h-3.5" />
                    Stimulasi Harian
                  </div>
                  {userPackage === 'trial' && (
                    <span className="text-[9px] font-bold text-outline bg-surface-container px-2 py-0.5 rounded-md ml-2 inline-block">
                      Paket Terbatas
                    </span>
                  )}
                </div>
                {dailyActivity && (
                  <span className="text-xxs text-outline font-semibold">
                    Durasi: {dailyActivity.durationMinutes} menit
                  </span>
                )}
              </div>

              {dailyActivity ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xl font-display font-extrabold text-on-surface leading-tight">
                      {dailyActivity.title}
                    </h4>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-teal-muted text-primary text-xxs font-bold rounded">
                      Konteks: {dailyActivity.context}
                    </span>
                  </div>

                  {/* Instructions List */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-on-surface">Instruksi Pelaksanaan:</p>
                    <ol className="list-decimal pl-5 space-y-1.5 text-xs text-on-surface-variant">
                      {dailyActivity.instructions.map((inst, index) => (
                        <li key={index}>{inst}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Conversation Script Box (Premium features) */}
                  {userPackage === 'premium' ? (
                    <div className="bg-teal-muted/40 p-4 rounded-2xl border-l-4 border-primary text-xs leading-relaxed text-primary-container italic font-body">
                      <p className="font-bold not-italic text-primary mb-1 uppercase tracking-wider text-[9px]">Skrip Percakapan Orangtua:</p>
                      {dailyActivity.conversationScript}
                    </div>
                  ) : (
                    <div className="bg-surface-container p-4 rounded-2xl border border-outline-variant/30 text-center relative group overflow-hidden">
                      <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10 backdrop-blur-[1px]">
                        <button
                          onClick={() => handlePackageToggle('premium')}
                          className="px-4 py-2 bg-primary text-white text-xxs font-bold uppercase rounded-lg hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
                        >
                          Unlock Skrip Percakapan (Upgrade Premium)
                        </button>
                      </div>
                      <p className="blur-[3px] text-xs select-none">Ini adalah skrip percakapan contoh yang sangat bermanfaat untuk ditiru orangtua.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-8 text-center border-2 border-dashed border-outline-variant/50 rounded-2xl">
                  <p className="text-xs text-outline">Tidak ada rekomendasi stimulasi untuk rentang usia ini.</p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            {dailyActivity && (
              <div className="mt-8 pt-4 border-t border-outline-variant/10 flex flex-wrap gap-3 items-center justify-between">
                <div className="text-xxs text-outline font-semibold">
                  {activityLogStatus ? (
                    <span className="flex items-center gap-1 text-success-green">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Status: {activityLogStatus.toUpperCase()} hari ini
                    </span>
                  ) : (
                    <span>Apakah sudah dicoba?</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleActivityAction('lewati')}
                    className={`px-4 py-2 border rounded-xl text-xxs font-semibold transition-all cursor-pointer ${
                      activityLogStatus === 'lewati'
                        ? 'border-outline text-outline bg-surface-container'
                        : 'border-outline-variant text-outline hover:text-on-surface'
                    }`}
                  >
                    Lewati
                  </button>
                  <button
                    onClick={() => handleActivityAction('ulangi')}
                    className={`px-4 py-2 border rounded-xl text-xxs font-semibold transition-all cursor-pointer ${
                      activityLogStatus === 'ulangi'
                        ? 'border-growth-orange text-growth-orange bg-growth-orange/10'
                        : 'border-outline-variant text-outline hover:text-on-surface'
                    }`}
                  >
                    Ulangi Besok
                  </button>
                  <button
                    onClick={() => handleActivityAction('selesai')}
                    className={`px-5 py-2.5 bg-success-green text-white hover:bg-success-green/90 rounded-xl text-xxs font-bold transition-all shadow-md shadow-success-green/10 cursor-pointer ${
                      activityLogStatus === 'selesai' ? 'opacity-70 scale-95' : 'active:scale-95'
                    }`}
                  >
                    Tandai Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Milestone Checklist Section */}
      <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-outline-variant/20">
          <div>
            <h3 className="font-display font-extrabold text-base text-on-surface">Milestone Checklist</h3>
            <p className="text-xs text-outline mt-0.5">
              Daftar kemampuan perkembangan bicara yang terpantau pada {child.name}
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'reseptif', 'ekspresif', 'sosial', 'artikulasi'] as const).map(dom => (
              <button
                key={dom}
                onClick={() => setMilestoneDomainFilter(dom)}
                className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase transition-all cursor-pointer ${
                  milestoneDomainFilter === dom
                    ? 'bg-teal-muted text-primary border border-primary/20'
                    : 'text-outline hover:text-on-surface bg-surface-container-low border border-transparent'
                }`}
              >
                {dom === 'all' ? 'Semua' : dom}
              </button>
            ))}
          </div>
        </div>

        {/* Milestone items grid */}
        {filteredMilestones.length === 0 ? (
          <p className="text-xs text-outline py-8 text-center">Tidak ada milestone untuk kategori ini.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMilestones.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-surface-container-low border border-outline-variant/30 rounded-2xl flex items-center justify-between hover:scale-[1.005] hover:border-outline-variant transition-all"
              >
                <div className="flex items-center gap-3">
                  {/* Domain indicator icon */}
                  <div className={`p-2 rounded-xl shrink-0 ${
                    item.domain === 'reseptif'
                      ? 'bg-primary/10 text-primary'
                      : item.domain === 'ekspresif'
                      ? 'bg-growth-orange/10 text-growth-orange'
                      : item.domain === 'sosial'
                      ? 'bg-success-green/10 text-success-green'
                      : 'bg-purple-100 text-purple-600'
                  }`}>
                    {item.domain === 'reseptif' && <BookOpen className="w-4 h-4" />}
                    {item.domain === 'ekspresif' && <Smile className="w-4 h-4" />}
                    {item.domain === 'sosial' && <Smile className="w-4 h-4" />}
                    {item.domain === 'artikulasi' && <Volume2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-outline uppercase">
                      {item.domain} • Set {item.ageGroup} Bulan
                    </span>
                    <p className="text-xs font-semibold text-on-surface mt-0.5">{item.description}</p>
                  </div>
                </div>

                {/* Checklist options */}
                <div className="flex items-center gap-1">
                  {(['belum', 'proses', 'tercapai'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => handleMilestoneStatusChange(item.id, item.status, st)}
                      className={`px-2.5 py-1.5 rounded-lg text-xxs font-bold transition-all cursor-pointer border ${
                        item.status === st
                          ? st === 'tercapai'
                            ? 'bg-success-green text-white border-success-green'
                            : st === 'proses'
                            ? 'bg-growth-orange text-white border-growth-orange'
                            : 'bg-error text-white border-error'
                          : 'bg-white text-outline hover:text-on-surface border-outline-variant/30'
                      }`}
                    >
                      {st === 'tercapai' ? 'Sudah' : st === 'proses' ? 'Proses' : 'Belum'}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
