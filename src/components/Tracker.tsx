import React, { useState, useEffect } from 'react';
import { apiService, TrackerData, Child } from '../services/api';
import { TrendingUp, Award, Calendar, CheckSquare, Sparkles, Activity } from 'lucide-react';

interface TrackerProps {
  child: Child;
}

export const Tracker: React.FC<TrackerProps> = ({ child }) => {
  const [data, setData] = useState<TrackerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTracker = async () => {
      try {
        const res = await apiService.getTrackerData(child.id);
        setData(res);
      } catch (err: any) {
        setError(err.message || 'Gagal memuat data tracker.');
      } finally {
        setLoading(false);
      }
    };
    fetchTracker();
  }, [child.id]);

  if (loading) {
    return (
      <div className="p-12 text-center bg-white rounded-3xl border border-outline-variant/30 shadow-lg">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4"></div>
        <p className="text-outline">Memuat data perkembangan anak...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl border border-error/20 shadow-lg">
        <p className="text-error font-semibold mb-4">{error || 'Gagal memuat data'}</p>
      </div>
    );
  }

  const { screeningTrend, activitySummary, milestoneSummary } = data;
  const hasHistory = screeningTrend.length > 0;

  // Render SVG custom chart lines
  // Dimensions
  const chartWidth = 500;
  const chartHeight = 220;
  const padding = 35;
  const graphWidth = chartWidth - padding * 2;
  const graphHeight = chartHeight - padding * 2;

  // Draw points
  const points = {
    reseptif: [] as [number, number][],
    ekspresif: [] as [number, number][],
    sosial: [] as [number, number][],
    artikulasi: [] as [number, number][]
  };

  if (hasHistory) {
    const totalPoints = screeningTrend.length;
    screeningTrend.forEach((session, idx) => {
      const x = padding + (idx / Math.max(1, totalPoints - 1)) * graphWidth;
      
      // y is inverted in SVG (0 is top, height is bottom)
      // score of 100% -> y = padding
      // score of 0% -> y = padding + graphHeight
      const getValY = (score: number) => padding + graphHeight - (score / 100) * graphHeight;

      points.reseptif.push([x, getValY(session.scores.reseptif)]);
      points.ekspresif.push([x, getValY(session.scores.ekspresif)]);
      points.sosial.push([x, getValY(session.scores.sosial)]);
      if (session.scores.artikulasi !== null) {
        points.artikulasi.push([x, getValY(session.scores.artikulasi)]);
      }
    });
  }

  const getPathD = (pts: [number, number][]) => {
    if (pts.length < 2) return '';
    return pts.reduce((acc, pt, i) => (i === 0 ? `M ${pt[0]} ${pt[1]}` : `${acc} L ${pt[0]} ${pt[1]}`), '');
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Milestone Card */}
        <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-teal-muted text-primary rounded-2xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-outline font-semibold">Milestone Tercapai</p>
            <h4 className="text-2xl font-display font-extrabold text-on-surface mt-0.5">
              {milestoneSummary.tercapai} <span className="text-xs font-normal text-outline">kemampuan</span>
            </h4>
            <p className="text-xxs text-outline mt-1">
              {milestoneSummary.proses} proses • {milestoneSummary.belum} belum tercapai
            </p>
          </div>
        </div>

        {/* Stimulation Activity Card */}
        <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-growth-orange/10 text-growth-orange rounded-2xl">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-outline font-semibold">Aktivitas Stimulasi</p>
            <h4 className="text-2xl font-display font-extrabold text-on-surface mt-0.5">
              {activitySummary.completed} <span className="text-xs font-normal text-outline">selesai</span>
            </h4>
            <p className="text-xxs text-outline mt-1">
              Konsistensi tingkat penyelesaian: {activitySummary.completionRate}%
            </p>
          </div>
        </div>

        {/* Screening Count Card */}
        <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary-fixed-dim/40 text-primary rounded-2xl">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-outline font-semibold">Total Sesi Screening</p>
            <h4 className="text-2xl font-display font-extrabold text-on-surface mt-0.5">
              {screeningTrend.length} <span className="text-xs font-normal text-outline">sesi</span>
            </h4>
            <p className="text-xxs text-outline mt-1">
              Screening berkala setiap 4-6 minggu disarankan.
            </p>
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-display font-extrabold text-base text-on-surface flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Tren Skor Perkembangan Per Domain
            </h3>
            <p className="text-xs text-outline mt-0.5">
              Grafik persentase skor tercapai berdasarkan riwayat screening
            </p>
          </div>

          {/* Color Legends */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xxs font-semibold">
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-primary rounded"></span>Reseptif</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-growth-orange rounded"></span>Ekspresif</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-success-green rounded"></span>Sosial-pragmatik</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-purple-500 rounded"></span>Artikulasi</span>
          </div>
        </div>

        {!hasHistory ? (
          <div className="py-16 text-center border-2 border-dashed border-outline-variant/50 rounded-2xl space-y-4">
            <div className="inline-flex p-3 bg-teal-muted rounded-full text-primary">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <h4 className="font-bold text-on-surface text-sm">Grafik Tren Belum Tersedia</h4>
            <p className="text-xs text-outline max-w-sm mx-auto">
              Silakan lakukan screening awal terlebih dahulu untuk mulai memvisualisasikan grafik tren skor kemampuan bicara anak Anda.
            </p>
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <div className="min-w-[500px]">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
                {/* Horizontal gridlines */}
                {[0, 25, 50, 75, 100].map((val) => {
                  const y = padding + graphHeight - (val / 100) * graphHeight;
                  return (
                    <g key={val}>
                      <line
                        x1={padding}
                        y1={y}
                        x2={chartWidth - padding}
                        y2={y}
                        stroke="#ebefee"
                        strokeWidth="1"
                        strokeDasharray={val === 0 || val === 100 ? '0' : '4 4'}
                      />
                      <text
                        x={padding - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="9"
                        fontWeight="600"
                        fill="#6e7979"
                      >
                        {val}%
                      </text>
                    </g>
                  );
                })}

                {/* X-Axis labels (dates) */}
                {screeningTrend.map((session, idx) => {
                  const x = padding + (idx / Math.max(1, screeningTrend.length - 1)) * graphWidth;
                  return (
                    <g key={idx}>
                      <line
                        x1={x}
                        y1={padding}
                        x2={x}
                        y2={padding + graphHeight}
                        stroke="#ebefee"
                        strokeWidth="0.5"
                      />
                      <text
                        x={x}
                        y={padding + graphHeight + 16}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="600"
                        fill="#6e7979"
                      >
                        {session.date.split('-').slice(1).join('/')}
                      </text>
                      <text
                        x={x}
                        y={padding + graphHeight + 28}
                        textAnchor="middle"
                        fontSize="8"
                        fontWeight="bold"
                        fill="#006767"
                      >
                        {session.ageInMonths} Bln
                      </text>
                    </g>
                  );
                })}

                {/* Draw lines */}
                {screeningTrend.length >= 2 && (
                  <>
                    <path d={getPathD(points.reseptif)} fill="none" stroke="#006767" strokeWidth="2.5" />
                    <path d={getPathD(points.ekspresif)} fill="none" stroke="#E76F51" strokeWidth="2.5" />
                    <path d={getPathD(points.sosial)} fill="none" stroke="#588157" strokeWidth="2.5" />
                    {points.artikulasi.length >= 2 && (
                      <path d={getPathD(points.artikulasi)} fill="none" stroke="#a855f7" strokeWidth="2.5" />
                    )}
                  </>
                )}

                {/* Draw dots */}
                {points.reseptif.map((pt, i) => (
                  <circle key={`res-${i}`} cx={pt[0]} cy={pt[1]} r="4" fill="#006767" stroke="white" strokeWidth="1.5" />
                ))}
                {points.ekspresif.map((pt, i) => (
                  <circle key={`exp-${i}`} cx={pt[0]} cy={pt[1]} r="4" fill="#E76F51" stroke="white" strokeWidth="1.5" />
                ))}
                {points.sosial.map((pt, i) => (
                  <circle key={`sos-${i}`} cx={pt[0]} cy={pt[1]} r="4" fill="#588157" stroke="white" strokeWidth="1.5" />
                ))}
                {points.artikulasi.map((pt, i) => (
                  <circle key={`art-${i}`} cx={pt[0]} cy={pt[1]} r="4" fill="#a855f7" stroke="white" strokeWidth="1.5" />
                ))}
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Sesi Screening History */}
      <div className="bg-white p-6 rounded-3xl border border-outline-variant/30 shadow-sm">
        <h3 className="font-display font-extrabold text-base text-on-surface mb-4">Riwayat Hasil Screening</h3>
        {screeningTrend.length === 0 ? (
          <p className="text-xs text-outline py-4 text-center">Belum ada riwayat screening.</p>
        ) : (
          <div className="divide-y divide-outline-variant/20">
            {screeningTrend.slice().reverse().map((session, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-on-surface">Screening Usia {session.ageInMonths} Bulan</span>
                    <span
                      className={`text-xxs px-2 py-0.5 rounded font-bold uppercase ${
                        session.overallStatus === 'Red Flag'
                          ? 'bg-error/15 text-error'
                          : session.overallStatus === 'Perlu Dipantau'
                          ? 'bg-growth-orange/15 text-growth-orange'
                          : 'bg-success-green/15 text-success-green'
                      }`}
                    >
                      {session.overallStatus}
                    </span>
                  </div>
                  <span className="text-[10px] text-outline block mt-0.5">Dilakukan tanggal: {session.date}</span>
                </div>
                <div className="flex gap-4 text-xxs font-semibold text-outline text-right">
                  <div>
                    <span className="block text-on-surface font-bold">{session.scores.reseptif}%</span>
                    <span>Reseptif</span>
                  </div>
                  <div>
                    <span className="block text-on-surface font-bold">{session.scores.ekspresif}%</span>
                    <span>Ekspresif</span>
                  </div>
                  <div>
                    <span className="block text-on-surface font-bold">{session.scores.sosial}%</span>
                    <span>Sosial</span>
                  </div>
                  {session.scores.artikulasi !== null && (
                    <div>
                      <span className="block text-on-surface font-bold">{session.scores.artikulasi}%</span>
                      <span>Artikulasi</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
