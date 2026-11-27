import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { RegionMission, SilaNumber } from '../types/game';
import { shuffleArray } from '../utils/shuffle';
import { GarudaCircleEmblem } from './SvgArtwork';

interface QuizViewProps {
  mission: RegionMission;
  collectedPieces: SilaNumber[];
  onAwardQuizCorrect: (key: string) => void;
  onUnlockPiece: (mission: RegionMission) => void;
  onGoToDiaryEntry: () => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
  onPlayCue: () => void;
}

/**
 * Kuis Wilayah (3 soal untuk sila wilayah terkait).
 * Menampilkan penjelasan singkat setelah menjawab setiap soal,
 * lalu menganugerahkan Kepingan Lambang Garuda.
 */
export const QuizView: React.FC<QuizViewProps> = ({
  mission,
  collectedPieces,
  onAwardQuizCorrect,
  onUnlockPiece,
  onGoToDiaryEntry,
  onPlayClick,
  onPlaySuccess,
  onPlayCue,
}) => {
  const questions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => q.sila === mission.sila).map((q) => ({
      ...q,
      shuffledOptions: shuffleArray(q.options),
    }));
  }, [mission.sila]);

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQ = questions[stepIdx];
  const chosenOption = currentQ.shuffledOptions.find(
    (o) => o.id === selectedOptId
  );

  const handleSelectOption = (optId: string, isCorrect: boolean) => {
    if (selectedOptId) return;
    setSelectedOptId(optId);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      onPlaySuccess();
      onAwardQuizCorrect(`quiz-${currentQ.id}`);
    } else {
      onPlayCue();
    }
  };

  const handleNext = () => {
    onPlayClick();
    if (stepIdx < questions.length - 1) {
      setStepIdx((i) => i + 1);
      setSelectedOptId(null);
    } else {
      setCompleted(true);
      onPlaySuccess();
      onUnlockPiece(mission);
    }
  };

  if (completed) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-8 animate-screen">
        <div className="rounded-3xl bg-[#FFFDF8] border-2 border-[#E0A526] p-6 sm:p-8 text-center space-y-5 shadow-sm">
          <div className="flex justify-center">
            <GarudaCircleEmblem
              collectedPieces={collectedPieces}
              size={148}
              highlightPiece={mission.sila}
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-bold text-[#2F7D4F]">
              Kepingan Sila {mission.sila} Terbuka!
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              Selamat! Kamu Meraih Kepingan {mission.silaSymbol}
            </h1>
            <p className="text-base text-[#5C4638]">
              Skor Kuis Wilayah {mission.regionName}:{' '}
              <strong className="tabular-nums text-[#3B2A20]">
                {correctCount} / {questions.length}
              </strong>
              . Mari catat refleksi singkatmu di Buku Harian Petualang.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onGoToDiaryEntry();
            }}
            className="w-full sm:w-auto min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Tulis Buku Harian &amp; Aksi Nyata</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-6 sm:py-8 animate-screen">
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-bold text-[#B5382C]">
            Kuis Sila {mission.sila} · {mission.regionName}
          </span>
          <span className="text-sm font-bold text-[#5C4638] tabular-nums">
            Soal {stepIdx + 1} dari {questions.length}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-[#3B2A20]">
          {currentQ.question}
        </h1>

        <div className="space-y-3">
          {currentQ.shuffledOptions.map((opt, idx) => {
            const isPicked = selectedOptId === opt.id;
            const revealed = selectedOptId !== null;
            const letter = ['A', 'B', 'C', 'D'][idx];

            let style =
              'bg-[#FFFDF8] border-[#DFCEB2] hover:bg-[#FFF4E0]';
            if (revealed) {
              if (opt.isCorrect) {
                style = 'bg-[#EEF8F2] border-2 border-[#2F7D4F]';
              } else if (isPicked) {
                style = 'bg-[#FDF2F0] border-2 border-[#B5382C]';
              } else {
                style = 'bg-[#F6EFE2] border-[#E5DAC6] opacity-65';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={revealed}
                onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                className={`w-full min-h-[54px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${style}`}
              >
                <span className="w-9 h-9 rounded-xl bg-[#FFF4E0] border border-[#DFCEB2] font-bold flex items-center justify-center shrink-0 text-[#3B2A20]">
                  {letter}
                </span>
                <span className="text-base font-semibold text-[#3B2A20] flex-1">
                  {opt.text}
                </span>
                {revealed && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#2F7D4F] shrink-0" />
                )}
                {revealed && isPicked && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-[#B5382C] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            role="status"
            className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
              chosenOption.isCorrect
                ? 'bg-[#EEF8F2] border-[#4CA671]'
                : 'bg-[#FEF9E7] border-[#E0A526]'
            }`}
          >
            <p className="font-extrabold text-[#3B2A20]">
              {chosenOption.isCorrect
                ? 'Benar! (+5 Poin Karakter)'
                : 'Yuk kita cermati bersama:'}
            </p>
            <p className="text-base text-[#3B2A20]">{currentQ.explanation}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>
                  {stepIdx < questions.length - 1
                    ? 'Soal Berikutnya'
                    : 'Ambil Kepingan Lambang'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
