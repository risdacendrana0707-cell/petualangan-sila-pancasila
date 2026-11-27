import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  RotateCcw,
} from 'lucide-react';
import { CONFIG } from '../data/config';
import { FINAL_MISSION } from '../data/missions';
import { ChoiceOption, RegionMission } from '../types/game';
import { NpcPortrait, RegionBackdrop } from './SvgArtwork';

interface MissionViewProps {
  mode: 'regional' | 'final';
  mission?: RegionMission;
  previousAttempts: number;
  onRecordAttempt: (missionId: string) => number; // Mengembalikan nomor percobaan saat ini
  onAwardFirstTryBestChoice: (key: string) => void;
  onMissionSuccess: (
    missionId: string,
    attemptNumber: number,
    isFinal: boolean
  ) => void;
  onBackToMap: () => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
  onPlayCue: () => void;
}

export const MissionView: React.FC<MissionViewProps> = ({
  mode,
  mission,
  previousAttempts,
  onRecordAttempt,
  onAwardFirstTryBestChoice,
  onMissionSuccess,
  onBackToMap,
  onPlayClick,
  onPlaySuccess,
  onPlayCue,
}) => {
  const isFinal = mode === 'final';
  const missionId = isFinal ? FINAL_MISSION.id : mission!.id;

  const scenes = isFinal
    ? FINAL_MISSION.dilemmas.map((d) => ({
        id: d.id,
        subtitle: d.silaLabel,
        npcName: d.npcName,
        npcRole: FINAL_MISSION.npcRole,
        dialogue: d.dialogue,
        choices: d.choices,
      }))
    : mission!.situations.map((s, idx) => ({
        id: s.id,
        subtitle: `Situasi ${idx + 1} dari ${mission!.situations.length}`,
        npcName: s.npcName,
        npcRole: s.npcRole,
        dialogue: s.dialogue,
        choices: s.choices,
      }));

  const [attemptNum, setAttemptNum] = useState<number>(() =>
    previousAttempts === 0 ? 1 : previousAttempts + 1
  );
  const [hasRecordedAttempt, setHasRecordedAttempt] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [harmony, setHarmony] = useState<number>(CONFIG.INITIAL_HARMONY);
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(null);
  const [finished, setFinished] = useState(false);

  const currentScene = scenes[sceneIdx];

  const handleChoose = (choice: ChoiceOption) => {
    if (selectedChoice) return;

    let activeAttempt = attemptNum;
    if (!hasRecordedAttempt) {
      activeAttempt = onRecordAttempt(missionId);
      setAttemptNum(activeAttempt);
      setHasRecordedAttempt(true);
    }

    const nextHarmony = Math.max(0, Math.min(100, harmony + choice.delta));
    setHarmony(nextHarmony);
    setSelectedChoice(choice);

    if (choice.delta > 0) {
      onPlaySuccess();
      if (activeAttempt === 1) {
        onAwardFirstTryBestChoice(`${missionId}-${currentScene.id}`);
      }
    } else {
      onPlayCue();
    }
  };

  const handleNext = () => {
    onPlayClick();
    if (sceneIdx < scenes.length - 1) {
      setSceneIdx((idx) => idx + 1);
      setSelectedChoice(null);
    } else {
      setFinished(true);
      if (harmony >= CONFIG.PASS_HARMONY) {
        onPlaySuccess();
      } else {
        onPlayCue();
      }
    }
  };

  const handleRetry = () => {
    onPlayClick();
    const nextAttempt = onRecordAttempt(missionId);
    setAttemptNum(nextAttempt);
    setHasRecordedAttempt(true);
    setSceneIdx(0);
    setHarmony(CONFIG.INITIAL_HARMONY);
    setSelectedChoice(null);
    setFinished(false);
  };

  const passed = harmony >= CONFIG.PASS_HARMONY;

  return (
    <section className="max-w-3xl mx-auto px-4 py-5 sm:py-8 space-y-5 animate-screen">
      {/* Tombol kembali */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onPlayClick();
            onBackToMap();
          }}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-sm font-bold text-[#3B2A20] inline-flex items-center gap-2 hover:bg-[#FFF4E0]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Peta</span>
        </button>

        <span className="text-sm font-bold text-[#5C4638] tabular-nums">
          Percobaan ke-{attemptNum}
        </span>
      </div>

      {/* Kartu Utama Misi */}
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-7 space-y-5 shadow-sm">
        {/* Judul Wilayah & Latar SVG */}
        <div className="space-y-3">
          <div>
            <p className="text-sm font-bold text-[#B5382C]">
              {isFinal
                ? `Misi Pamungkas · ${FINAL_MISSION.location}`
                : `Sila ${mission!.sila} · ${mission!.regionName}`}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              {isFinal ? FINAL_MISSION.title : mission!.title}
            </h1>
          </div>

          <RegionBackdrop missionId={missionId} />
        </div>

        {/* Meter Harmoni (0 - 100) */}
        <div className="p-4 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-[#3B2A20]">
              <HeartHandshake className="w-5 h-5 text-[#B5382C]" />
              <span>Meter Harmoni</span>
            </div>
            <span className="font-extrabold text-[#3B2A20] tabular-nums">
              {harmony} / 100{' '}
              <span className="text-sm font-semibold text-[#5C4638]">
                (Target ≥ {CONFIG.PASS_HARMONY})
              </span>
            </span>
          </div>
          <div
            className="w-full h-3.5 rounded-full bg-[#EFE3CE] overflow-hidden"
            role="progressbar"
            aria-valuenow={harmony}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Meter Harmoni"
          >
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${harmony}%`,
                backgroundColor:
                  harmony >= CONFIG.PASS_HARMONY
                    ? '#2F7D4F'
                    : harmony >= 40
                    ? '#E0A526'
                    : '#B5382C',
              }}
            />
          </div>
        </div>

        {/* Layar Akhir Misi (Berhasil / Coba Lagi) */}
        {finished ? (
          <div
            className={`rounded-2xl p-6 border text-center space-y-4 ${
              passed
                ? 'bg-[#EEF8F2] border-[#4CA671]'
                : 'bg-[#FEF9E7] border-[#E0A526]'
            }`}
          >
            <div className="text-4xl" aria-hidden="true">
              {passed ? '🌟' : '💪'}
            </div>
            <h2 className="text-2xl font-extrabold text-[#3B2A20]">
              {passed
                ? 'Misi Berhasil Diselesaikan!'
                : 'Hampir Berhasil! Yuk Coba Lagi'}
            </h2>
            <p className="text-base text-[#3B2A20] max-w-lg mx-auto">
              {passed
                ? `Meter Harmoni kamu mencapai ${harmony}. Pilihan bijakmu membawa kedamaian di ${
                    isFinal ? FINAL_MISSION.location : mission!.regionName
                  }.`
                : `Meter Harmoni kamu saat ini ${harmony} (minimal ${CONFIG.PASS_HARMONY}). Tidak apa-apa, belajar menjadi bijak memang butuh latihan!`}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              {passed ? (
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onMissionSuccess(missionId, attemptNum, isFinal);
                  }}
                  className="min-h-[52px] px-7 py-3 rounded-xl bg-[#2F7D4F] hover:bg-[#25653F] text-white font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>
                    {isFinal
                      ? 'Lanjut ke Pasca-tes'
                      : 'Lanjut ke Mini-game Wilayah'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Coba Lagi</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Layar Situasi RPG */
          <div className="space-y-5">
            <div className="flex items-center justify-between text-sm font-bold text-[#5C4638]">
              <span>{currentScene.subtitle}</span>
              <span className="tabular-nums">
                Langkah {sceneIdx + 1}/{scenes.length}
              </span>
            </div>

            {/* Balon Dialog Tokoh */}
            <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-[#FFF4E0]/85 border border-[#E7D8BF]">
              <NpcPortrait npcName={currentScene.npcName} size={64} />
              <div className="space-y-1 flex-1">
                <p className="font-extrabold text-[#3B2A20]">
                  {currentScene.npcName}{' '}
                  <span className="text-sm font-semibold text-[#5C4638]">
                    · {currentScene.npcRole}
                  </span>
                </p>
                <p className="text-base sm:text-lg text-[#3B2A20] leading-relaxed">
                  “{currentScene.dialogue}”
                </p>
              </div>
            </div>

            {/* Pilihan Tindakan */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-[#5C4638]">
                Pilih tindakanmu:
              </p>
              {currentScene.choices.map((ch) => {
                const isPicked = selectedChoice?.id === ch.id;
                const locked = selectedChoice !== null;

                let btnStyle =
                  'bg-[#FFFDF8] border-[#DFCEB2] hover:border-[#B5382C] hover:bg-[#FFF4E0]';
                if (isPicked) {
                  btnStyle =
                    ch.delta > 0
                      ? 'bg-[#EEF8F2] border-2 border-[#2F7D4F]'
                      : ch.delta === 0
                      ? 'bg-[#FEF9E7] border-2 border-[#E0A526]'
                      : 'bg-[#FDF2F0] border-2 border-[#B5382C]';
                } else if (locked) {
                  btnStyle = 'bg-[#F6EFE2] border-[#E5DAC6] opacity-65';
                }

                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={locked}
                    onClick={() => handleChoose(ch)}
                    className={`w-full min-h-[56px] p-4 rounded-2xl border text-left font-semibold text-[#3B2A20] flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                  >
                    <span className="text-base">{ch.text}</span>
                    {isPicked && (
                      <span
                        className={`text-sm font-extrabold tabular-nums shrink-0 ${
                          ch.delta > 0
                            ? 'text-[#2F7D4F]'
                            : ch.delta === 0
                            ? 'text-[#A16207]'
                            : 'text-[#B5382C]'
                        }`}
                      >
                        {ch.delta > 0 ? `+${ch.delta}` : ch.delta}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Umpan Balik Setelah Memilih */}
            {selectedChoice && (
              <div
                role="status"
                className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                  selectedChoice.delta > 0
                    ? 'bg-[#EEF8F2] border-[#4CA671]'
                    : selectedChoice.delta === 0
                    ? 'bg-[#FEF9E7] border-[#E0A526]'
                    : 'bg-[#FDF2F0] border-[#D9776C]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="text-xl" aria-hidden="true">
                    {selectedChoice.delta > 0
                      ? '✅'
                      : selectedChoice.delta === 0
                      ? '💡'
                      : '⚠️'}
                  </span>
                  <p className="text-base font-bold text-[#3B2A20]">
                    {selectedChoice.feedback}
                  </p>
                </div>

                <div className="flex flex-wrap justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="min-h-[48px] px-4 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-[#3B2A20] font-bold text-sm hover:bg-[#FFF4E0] inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Coba Lagi</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[48px] px-6 py-2 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <span>
                      {sceneIdx < scenes.length - 1
                        ? 'Lanjut'
                        : 'Lihat Hasil Misi'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
