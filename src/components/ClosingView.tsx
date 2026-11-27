import React from 'react';
import { Award, Info, RotateCcw, Sparkles } from 'lucide-react';
import { BADGES } from '../data/diary';
import { DiaryReflection, GameProgress } from '../types/game';
import { AvatarIcon, GarudaCircleEmblem } from './SvgArtwork';

interface ClosingViewProps {
  progress: GameProgress;
  onPlayAgain: () => void;
  onBackToMap: () => void;
  onOpenCredits: () => void;
  onPlayClick: () => void;
}

export const ClosingView: React.FC<ClosingViewProps> = ({
  progress,
  onPlayAgain,
  onBackToMap,
  onOpenCredits,
  onPlayClick,
}) => {
  const pre = progress.pretestScore ?? 0;
  const post = progress.posttestScore ?? 0;
  const diff = post - pre;
  const unlockedBadges = BADGES.filter((b) => progress.badges.includes(b.id));
  const actionList = (Object.values(progress.reflections) as DiaryReflection[]).map(
    (r) => r.actionCard
  );

  return (
    <section className="max-w-4xl mx-auto px-4 py-6 sm:py-10 animate-screen">
      <div className="rounded-3xl bg-[#FFFDF8] border-2 border-[#E0A526] p-6 sm:p-10 space-y-7 shadow-sm">
        {/* Kepala Kemenangan */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-4">
            <AvatarIcon avatarId={progress.avatar} size={68} />
            <GarudaCircleEmblem
              collectedPieces={progress.collectedPieces}
              size={112}
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-bold text-[#2F7D4F] inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Petualangan Nusantara Selesai!</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#3B2A20]">
              Selamat, {progress.playerName || 'Petualang Muda'}!
            </h1>
            <p className="text-base sm:text-lg text-[#5C4638] max-w-2xl">
              Kelima Kepingan Lambang telah kembali bersatu berkat pilihan bijakmu. Terus jaga semangat toleransi, kemanusiaan, persatuan, musyawarah, dan keadilan sosial di sekolah maupun rumah!
            </p>
          </div>
        </div>

        {/* Ringkasan Perjalanan */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] text-center">
            <p className="text-sm font-bold text-[#5C4638]">
              Perkembangan Skor
            </p>
            <p className="text-2xl font-extrabold text-[#B5382C] tabular-nums mt-1">
              {pre} → {post} / 10
            </p>
            <p className="text-xs font-bold text-[#2F7D4F] tabular-nums mt-0.5">
              {diff > 0
                ? `Naik +${diff} poin`
                : diff === 0
                ? 'Skor stabil'
                : 'Tetap semangat belajar!'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] text-center">
            <p className="text-sm font-bold text-[#5C4638]">Poin Karakter</p>
            <p className="text-2xl font-extrabold text-[#3B2A20] tabular-nums mt-1">
              {progress.points} Poin
            </p>
            <p className="text-xs font-semibold text-[#5C4638] tabular-nums mt-0.5">
              {progress.completedMissions.length} / 5 Wilayah Selesai
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] text-center">
            <p className="text-sm font-bold text-[#5C4638]">Lencana Diraih</p>
            <p className="text-2xl font-extrabold text-[#2F7D4F] tabular-nums mt-1">
              {unlockedBadges.length} / {BADGES.length}
            </p>
            <p className="text-xs font-semibold text-[#5C4638] mt-0.5">
              Lencana Petualang
            </p>
          </div>
        </div>

        {/* Daftar Lencana & Aksi Nyata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#FFF4E0]/60 border border-[#E7D8BF] space-y-2.5">
            <h2 className="font-extrabold text-[#3B2A20] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#E0A526]" />
              <span>Lencana yang Kamu Raih</span>
            </h2>
            {unlockedBadges.length === 0 ? (
              <p className="text-sm text-[#5C4638]">Belum ada lencana.</p>
            ) : (
              <ul className="space-y-1.5 text-sm font-semibold text-[#3B2A20]">
                {unlockedBadges.map((b) => (
                  <li key={b.id}>
                    {b.symbol} {b.title}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-5 rounded-2xl bg-[#EEF8F2] border border-[#4CA671] space-y-2.5">
            <h2 className="font-extrabold text-[#3B2A20]">
              Rencana Aksi Nyatamu
            </h2>
            {actionList.length === 0 ? (
              <p className="text-sm text-[#5C4638]">
                Belum ada kartu aksi nyata dipilih.
              </p>
            ) : (
              <ul className="space-y-1.5 text-sm font-semibold text-[#3B2A20] list-disc pl-5">
                {Array.from(new Set(actionList)).map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Tombol Aksi Penutup */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onPlayAgain();
            }}
            className="w-full sm:w-auto min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Main Lagi dari Awal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onBackToMap();
            }}
            className="w-full sm:w-auto min-h-[52px] px-6 py-3 rounded-xl bg-[#FFF4E0] border border-[#DFCEB2] hover:bg-[#FCE8C3] text-[#3B2A20] font-bold"
          >
            Kembali ke Peta
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onOpenCredits();
            }}
            className="w-full sm:w-auto min-h-[52px] px-5 py-3 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] hover:bg-[#FFF4E0] text-[#3B2A20] font-bold inline-flex items-center justify-center gap-2"
          >
            <Info className="w-4 h-4 text-[#1D5B79]" />
            <span>Kredit</span>
          </button>
        </div>
      </div>
    </section>
  );
};
