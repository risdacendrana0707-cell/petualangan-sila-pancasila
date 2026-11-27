import React from 'react';
import { ArrowLeft, Award, CheckCircle2, Lock } from 'lucide-react';
import { BADGES } from '../data/diary';
import { GameProgress } from '../types/game';
import { GarudaCircleEmblem } from './SvgArtwork';

interface BadgesViewProps {
  progress: GameProgress;
  onBack: () => void;
  onPlayClick: () => void;
}

export const BadgesView: React.FC<BadgesViewProps> = ({
  progress,
  onBack,
  onPlayClick,
}) => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-5 animate-screen">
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-5 border-b border-[#EFE3CE]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#B5382C] font-bold">
              <Award className="w-5 h-5" />
              <span>Koleksi Pencapaian</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              Lencana &amp; Poin Karakter
            </h1>
            <p className="text-base text-[#5C4638]">
              Kumpulkan poin dari pilihan terbaik, kuis wilayah, dan selesaikan misi untuk membuka semua lencana.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#FFF4E0] border border-[#E7D8BF] rounded-2xl p-4 shrink-0">
            <GarudaCircleEmblem
              collectedPieces={progress.collectedPieces}
              size={76}
            />
            <div>
              <p className="text-xs font-bold text-[#5C4638]">Poin Karakter</p>
              <p className="text-3xl font-extrabold text-[#B5382C] tabular-nums">
                {progress.points}
              </p>
              <p className="text-xs font-bold text-[#2F7D4F] tabular-nums">
                {progress.badges.length} / {BADGES.length} Lencana
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlocked = progress.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                  unlocked
                    ? 'bg-[#FFFDF8] border-[#E0A526] shadow-xs'
                    : 'bg-[#F4EEE3] border-[#DDD2C0] opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{
                      backgroundColor: unlocked ? '#FEF9E7' : '#E5DDD0',
                      border: `1.5px solid ${unlocked ? badge.accentColor : '#C8BCA8'}`,
                    }}
                    aria-hidden="true"
                  >
                    {unlocked ? badge.symbol : '🔒'}
                  </span>
                  {unlocked ? (
                    <CheckCircle2
                      className="w-5 h-5 text-[#2F7D4F]"
                      aria-label="Terbuka"
                    />
                  ) : (
                    <Lock className="w-4 h-4 text-[#7D6655]" aria-label="Terkunci" />
                  )}
                </div>

                <div className="space-y-1">
                  <h2 className="font-extrabold text-base text-[#3B2A20]">
                    {badge.title}
                  </h2>
                  <p className="text-sm text-[#5C4638]">{badge.description}</p>
                </div>

                <p
                  className={`text-xs font-bold ${
                    unlocked ? 'text-[#2F7D4F]' : 'text-[#7D6655]'
                  }`}
                >
                  {unlocked ? 'Sudah diraih' : 'Belum terbuka'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
