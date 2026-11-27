import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, Lock, Sparkles } from 'lucide-react';
import { FINAL_MISSION, MISSIONS } from '../data/missions';
import { GameProgress, RegionMission } from '../types/game';
import { AvatarIcon, GarudaCircleEmblem, NusantaraMapSvg } from './SvgArtwork';

interface MapViewProps {
  progress: GameProgress;
  onStartMission: (mission: RegionMission) => void;
  onStartFinalMission: () => void;
  onGoToPosttest: () => void;
  onPlayClick: () => void;
}

export const MapView: React.FC<MapViewProps> = ({
  progress,
  onStartMission,
  onStartFinalMission,
  onGoToPosttest,
  onPlayClick,
}) => {
  const [lockedHint, setLockedHint] = useState<string | null>(null);

  // Wilayah terbuka bertahap: Sila 1 terbuka awal; Sila n terbuka bila Sila (n-1) selesai
  const unlockedSilaLimit = Math.min(5, progress.collectedPieces.length + 1);
  const allFiveCollected = progress.collectedPieces.length >= 5;

  const handleLockedClick = (mission: RegionMission) => {
    onPlayClick();
    const prevSila = mission.sila - 1;
    const prevMission = MISSIONS.find((m) => m.sila === prevSila);
    setLockedHint(
      `Wilayah ${mission.regionName} (Sila ${mission.sila}) masih terkunci. Selesaikan dulu Misi Sila ${prevSila}${
        prevMission ? ` di ${prevMission.regionName}` : ''
      } untuk membukanya!`
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 animate-screen">
      {/* Bilah Profil & Progres Lima Kepingan */}
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <AvatarIcon avatarId={progress.avatar} size={60} />
            <div>
              <p className="text-sm font-bold text-[#B5382C]">
                Petualang Muda
              </p>
              <h1 className="text-2xl font-extrabold text-[#3B2A20]">
                Halo, {progress.playerName || 'Petualang'}!
              </h1>
              <p className="text-sm text-[#5C4638] tabular-nums">
                Poin Karakter: <strong>{progress.points}</strong> · Lencana:{' '}
                <strong>{progress.badges.length}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-[#FFF4E0] border border-[#E7D8BF] rounded-2xl p-3 sm:px-5">
            <GarudaCircleEmblem
              collectedPieces={progress.collectedPieces}
              size={84}
            />
            <div className="space-y-1">
              <p className="font-bold text-[#3B2A20]">
                Kepingan Lambang ({progress.collectedPieces.length}/5)
              </p>
              <p className="text-sm text-[#5C4638]">
                {allFiveCollected
                  ? 'Semua kepingan lengkap! Gerbang Garuda di Jakarta telah terbuka.'
                  : `Lanjutkan petualangan ke Sila ${unlockedSilaLimit} untuk mengumpulkan kepingan berikutnya.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Petunjuk wilayah terkunci */}
      {lockedHint && (
        <div
          role="status"
          className="rounded-2xl bg-[#FEF9E7] border border-[#E0A526] p-4 flex items-start gap-3 text-[#3B2A20]"
        >
          <Info className="w-5 h-5 text-[#A16207] shrink-0 mt-0.5" />
          <p className="text-base font-semibold flex-1">{lockedHint}</p>
          <button
            type="button"
            onClick={() => setLockedHint(null)}
            className="text-sm font-bold text-[#B5382C] underline shrink-0 px-2 py-1"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Peta Nusantara Interaktif */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#3B2A20]">
            Peta Petualangan Nusantara
          </h2>
          <p className="text-sm text-[#5C4638]">
            Ketuk wilayah pada peta atau pilih kartu di bawahnya.
          </p>
        </div>

        <NusantaraMapSvg
          missions={MISSIONS}
          completedMissions={progress.completedMissions}
          unlockedSilaLimit={unlockedSilaLimit}
          finalUnlocked={allFiveCollected}
          finalDone={progress.finalMissionDone}
          onSelectMission={(m) => {
            onPlayClick();
            setLockedHint(null);
            onStartMission(m);
          }}
          onSelectLocked={handleLockedClick}
          onSelectFinal={() => {
            onPlayClick();
            onStartFinalMission();
          }}
        />
      </div>

      {/* Kartu Gerbang Garuda (Misi Pamungkas) & Pasca-tes */}
      {allFiveCollected && (
        <div className="rounded-3xl bg-[#FEF9E7] border-2 border-[#E0A526] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#B5382C]">
              Misi Pamungkas · {FINAL_MISSION.location}
            </p>
            <h3 className="text-xl font-extrabold text-[#3B2A20]">
              {FINAL_MISSION.title}
            </h3>
            <p className="text-base text-[#5C4638]">
              {progress.finalMissionDone
                ? 'Kamu telah menuntaskan Gerbang Garuda! Sekarang selesaikan Pasca-tes dan Angket.'
                : 'Lima Kepingan sudah terkumpul. Uji kebijaksanaanmu menghadapi tiga dilema gabungan di Jakarta!'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                onStartFinalMission();
              }}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {progress.finalMissionDone
                  ? 'Ulangi Gerbang Garuda'
                  : 'Masuk Gerbang Garuda'}
              </span>
            </button>
            {progress.finalMissionDone && (
              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  onGoToPosttest();
                }}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#2F7D4F] hover:bg-[#25653F] text-white font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{progress.posttestDone ? 'Lihat Penutup' : 'Kerjakan Pasca-tes'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Daftar Kartu 5 Wilayah (memudahkan akses di HP 360px & keyboard) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MISSIONS.map((m) => {
          const isCompleted = progress.completedMissions.includes(m.id);
          const isUnlocked = m.sila <= unlockedSilaLimit;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                if (isUnlocked) {
                  onPlayClick();
                  setLockedHint(null);
                  onStartMission(m);
                } else {
                  handleLockedClick(m);
                }
              }}
              className={`text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all ${
                isCompleted
                  ? 'bg-[#EEF8F2] border-[#4CA671] hover:bg-[#E2F3E9]'
                  : isUnlocked
                  ? 'bg-[#FFFDF8] border-[#DFCEB2] hover:border-[#B5382C] shadow-xs'
                  : 'bg-[#EFE9DE] border-[#D3C8B8] opacity-85'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{
                      backgroundColor: isUnlocked ? m.themeSoftBg : '#E2DDD5',
                      border: `1.5px solid ${isUnlocked ? m.themeBorder : '#BDB5A8'}`,
                    }}
                    aria-hidden="true"
                  >
                    {isUnlocked ? m.silaSymbol : '🔒'}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#5C4638]">
                      Sila {m.sila} · {m.regionName}
                    </p>
                    <h3 className="text-lg font-extrabold text-[#3B2A20]">
                      {m.title}
                    </h3>
                  </div>
                </div>

                {isCompleted ? (
                  <CheckCircle2
                    className="w-6 h-6 text-[#2F7D4F] shrink-0"
                    aria-label="Misi selesai"
                  />
                ) : !isUnlocked ? (
                  <Lock
                    className="w-5 h-5 text-[#6B5B4E] shrink-0"
                    aria-label="Terkunci"
                  />
                ) : null}
              </div>

              <p className="text-sm text-[#5C4638] line-clamp-2">{m.silaName}</p>

              <div className="pt-1 flex items-center justify-between text-sm font-bold">
                <span
                  style={{
                    color: isCompleted
                      ? '#2F7D4F'
                      : isUnlocked
                      ? '#B5382C'
                      : '#6B5B4E',
                  }}
                >
                  {isCompleted
                    ? 'Selesai · Mainkan Ulang'
                    : isUnlocked
                    ? 'Mulai Misi'
                    : `Buka setelah Sila ${m.sila - 1}`}
                </span>
                {isUnlocked && <ArrowRight className="w-4 h-4 text-[#B5382C]" />}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
