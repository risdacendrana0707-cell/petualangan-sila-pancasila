import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { CONFIG } from '../data/config';
import { MISSIONS } from '../data/missions';
import { DiaryReflection, GameProgress } from '../types/game';

interface TeacherRecapViewProps {
  progress: GameProgress;
  onBack: () => void;
  onPlayClick: () => void;
}

export const TeacherRecapView: React.FC<TeacherRecapViewProps> = ({
  progress,
  onBack,
  onPlayClick,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState('');
  const [copied, setCopied] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    if (pinInput.trim() === CONFIG.TEACHER_PIN) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('PIN tidak cocok. Periksa kembali PIN pada berkas konfigurasi.');
    }
  };

  const pre = progress.pretestScore;
  const post = progress.posttestScore;
  const gain =
    pre !== null && post !== null ? post - pre : null;

  const attemptsSummary = MISSIONS.map(
    (m) => `S${m.sila}: ${progress.missionAttempts[m.id] ?? 0}x`
  ).join(' | ');

  const reflectionsList = (
    Object.values(progress.reflections) as DiaryReflection[]
  ).sort((a, b) => a.sila - b.sila);

  const buildPlainTextSummary = () => {
    const lines = [
      '=== REKAP PETUALANGAN LIMA SILA ===',
      `Nama Panggilan: ${progress.playerName || '-'}`,
      `Skor Pra-tes: ${pre !== null ? `${pre}/10` : 'Belum'}`,
      `Skor Pasca-tes: ${post !== null ? `${post}/10` : 'Belum'}`,
      `Kenaikan: ${gain !== null ? (gain >= 0 ? `+${gain}` : `${gain}`) : '-'}`,
      `Misi Selesai: ${progress.completedMissions.length}/5 (Gerbang Garuda: ${
        progress.finalMissionDone ? 'Selesai' : 'Belum'
      })`,
      `Percobaan Misi: ${attemptsSummary}`,
      `Poin Karakter: ${progress.points}`,
      `Lencana (${progress.badges.length}): ${progress.badges.join(', ') || '-'}`,
      '',
      '--- Refleksi & Aksi Nyata ---',
      ...reflectionsList.map(
        (r) =>
          `Sila ${r.sila} (${r.missionTitle}) | Aksi Nyata: ${r.actionCard}\n  1) ${r.answers.q1}\n  2) ${r.answers.q2}\n  3) ${r.answers.q3}`
      ),
    ];
    return lines.join('\n');
  };

  const handleCopyText = async () => {
    onPlayClick();
    const text = buildPlainTextSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback sederhana jika clipboard API dibatasi
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadCsv = () => {
    onPlayClick();
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const headers = [
      'Nama Panggilan',
      'Pra-tes',
      'Pasca-tes',
      'Kenaikan',
      'Misi Selesai',
      'Percobaan Misi',
      'Lencana',
      'Poin',
      'Refleksi & Aksi Nyata',
    ];

    const reflectionText = reflectionsList
      .map(
        (r) =>
          `Sila ${r.sila} [${r.actionCard}]: 1)${r.answers.q1} 2)${r.answers.q2} 3)${r.answers.q3}`
      )
      .join(' ; ');

    const row = [
      progress.playerName || '-',
      pre !== null ? pre : '-',
      post !== null ? post : '-',
      gain !== null ? gain : '-',
      `${progress.completedMissions.length}/5`,
      attemptsSummary,
      progress.badges.join('; ') || '-',
      progress.points,
      reflectionText || '-',
    ];

    const csvContent =
      '\uFEFF' +
      [headers.map(escapeCsv).join(','), row.map(escapeCsv).join(',')].join(
        '\n'
      );

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `rekap-lima-sila-${(progress.playerName || 'murid')
        .toLowerCase()
        .replace(/\s+/g, '-')}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <section className="max-w-md mx-auto px-4 py-8 animate-screen">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onBack();
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-sm font-bold text-[#3B2A20] inline-flex items-center gap-2 hover:bg-[#FFF4E0]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>
        </div>

        <form
          onSubmit={handlePinSubmit}
          className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] flex items-center justify-center text-[#B5382C]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#3B2A20]">
                Rekap Guru
              </h1>
              <p className="text-sm text-[#5C4638]">
                Masukkan PIN guru untuk melihat ringkasan progres lokal.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="teacher-pin" className="block font-bold text-[#3B2A20] mb-2">
              PIN Guru
            </label>
            <input
              id="teacher-pin"
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                if (pinError) setPinError('');
              }}
              placeholder="Masukkan PIN (bawaan: 1945)"
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFF4E0]/50 border border-[#D4C0A1] text-[#3B2A20] font-bold tracking-widest"
            />
            {pinError && (
              <p role="alert" className="mt-2 text-sm font-bold text-[#B5382C]">
                {pinError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] px-6 py-2.5 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold transition-colors"
          >
            Buka Rekap Guru
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-5 animate-screen">
      <div>
        <button
          type="button"
          onClick={() => {
            onPlayClick();
            onBack();
          }}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-sm font-bold text-[#3B2A20] inline-flex items-center gap-2 hover:bg-[#FFF4E0]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
      </div>

      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#B5382C]">
              Data Lokal Perangkat Murid
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              Rekap Progres &amp; Refleksi
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#2F7D4F] hover:bg-[#25653F] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Unduh CSV</span>
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFF4E0] border border-[#DFCEB2] hover:bg-[#FCE8C3] text-[#3B2A20] font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#2F7D4F]" />
                  <span>Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin sebagai Teks</span>
                </>
              )}
            </button>
            {CONFIG.GOOGLE_FORM_URL.trim() !== '' && (
              <a
                href={CONFIG.GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#1D5B79] hover:bg-[#16465E] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Kirim ke Google Form</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Tabel Ringkasan */}
        <div className="overflow-x-auto rounded-2xl border border-[#E7D8BF]">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="bg-[#FFF4E0] text-[#3B2A20] border-b border-[#E7D8BF]">
                <th className="p-3.5 font-extrabold">Nama Panggilan</th>
                <th className="p-3.5 font-extrabold">Pra-tes</th>
                <th className="p-3.5 font-extrabold">Pasca-tes</th>
                <th className="p-3.5 font-extrabold">Kenaikan</th>
                <th className="p-3.5 font-extrabold">Misi Selesai</th>
                <th className="p-3.5 font-extrabold">Percobaan Tiap Misi</th>
                <th className="p-3.5 font-extrabold">Lencana</th>
                <th className="p-3.5 font-extrabold">Poin</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-[#FFFDF8] text-[#3B2A20]">
                <td className="p-3.5 font-bold">
                  {progress.playerName || '(Belum diisi)'}
                </td>
                <td className="p-3.5 tabular-nums">
                  {pre !== null ? `${pre}/10` : '-'}
                </td>
                <td className="p-3.5 tabular-nums">
                  {post !== null ? `${post}/10` : '-'}
                </td>
                <td className="p-3.5 tabular-nums font-bold text-[#2F7D4F]">
                  {gain !== null ? (gain >= 0 ? `+${gain}` : gain) : '-'}
                </td>
                <td className="p-3.5 tabular-nums">
                  {progress.completedMissions.length}/5
                  {progress.finalMissionDone ? ' + Pamungkas' : ''}
                </td>
                <td className="p-3.5 text-xs sm:text-sm tabular-nums">
                  {attemptsSummary}
                </td>
                <td className="p-3.5 tabular-nums">
                  {progress.badges.length}
                </td>
                <td className="p-3.5 tabular-nums font-bold">
                  {progress.points}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Jawaban Refleksi */}
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#3B2A20]">
            Jawaban Refleksi &amp; Kartu Aksi Nyata
          </h2>
          {reflectionsList.length === 0 ? (
            <p className="text-sm text-[#5C4638]">
              Belum ada catatan refleksi yang tersimpan.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {reflectionsList.map((r) => (
                <div
                  key={r.missionId}
                  className="p-4 rounded-2xl bg-[#FFF4E0]/60 border border-[#E7D8BF] space-y-2 text-sm"
                >
                  <p className="font-extrabold text-[#3B2A20]">
                    Sila {r.sila} · {r.missionTitle}
                  </p>
                  <p className="font-bold text-[#2F7D4F]">
                    Aksi Nyata: {r.actionCard}
                  </p>
                  <p>
                    <strong>1:</strong> {r.answers.q1}
                  </p>
                  <p>
                    <strong>2:</strong> {r.answers.q2}
                  </p>
                  <p>
                    <strong>3:</strong> {r.answers.q3}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
