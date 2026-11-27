import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { SURVEY_ITEMS } from '../data/diary';
import { shuffleArray } from '../utils/shuffle';

interface AssessmentViewProps {
  mode: 'pretest' | 'posttest';
  playerName: string;
  onCompletePretest: (score: number) => void;
  onCompletePosttest: (score: number, survey: Record<string, number>) => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
}

/**
 * Layar Pra-tes (10 soal bertanda T, tanpa menampilkan benar/salah per soal)
 * dan Pasca-tes + Angket Kebermanfaatan (4 butir skala 1–5).
 */
export const AssessmentView: React.FC<AssessmentViewProps> = ({
  mode,
  playerName,
  onCompletePretest,
  onCompletePosttest,
  onPlayClick,
  onPlaySuccess,
}) => {
  // Ambil 10 soal bertanda (T) dan acak urutan opsinya pada setiap tampil
  const questions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => q.isPrePost).map((q) => ({
      ...q,
      shuffledOptions: shuffleArray(q.options),
    }));
  }, [mode]);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [phase, setPhase] = useState<'questions' | 'survey' | 'summary'>('questions');
  const [survey, setSurvey] = useState<Record<string, number>>({});
  const [finalScore, setFinalScore] = useState(0);

  const currentQuestion = questions[stepIndex];
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;

  const calculateScore = (ans: Record<number, string>): number => {
    let correct = 0;
    for (const q of questions) {
      const chosen = q.shuffledOptions.find((o) => o.id === ans[q.id]);
      if (chosen?.isCorrect) correct += 1;
    }
    return correct;
  };

  const handleNextQuestion = () => {
    if (!selectedOptionId) return;
    onPlayClick();
    if (stepIndex < questions.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      const score = calculateScore(answers);
      setFinalScore(score);
      if (mode === 'pretest') {
        onPlaySuccess();
        setPhase('summary');
      } else {
        setPhase('survey');
      }
    }
  };

  const allSurveyAnswered = SURVEY_ITEMS.every(
    (item) => typeof survey[item.id] === 'number'
  );

  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allSurveyAnswered) return;
    onPlaySuccess();
    onCompletePosttest(finalScore, survey);
  };

  if (phase === 'summary' && mode === 'pretest') {
    return (
      <section className="max-w-2xl mx-auto px-4 py-8 animate-screen">
        <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-6 sm:p-8 text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#EEF8F2] border border-[#4CA671] text-[#2F7D4F] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
            Pra-tes Selesai, {playerName}!
          </h1>
          <p className="text-base text-[#5C4638]">
            Terima kasih sudah menjawab dengan jujur. Pemanasan ini membantu kita melihat perkembangan belajarmu nanti.
          </p>
          <div className="py-5 px-6 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] inline-block">
            <p className="text-sm font-bold text-[#5C4638]">Skor Awal Kamu</p>
            <p className="text-4xl font-extrabold text-[#B5382C] tabular-nums mt-1">
              {finalScore} / {questions.length}
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                onCompletePretest(finalScore);
              }}
              className="w-full sm:w-auto min-h-[52px] px-8 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold text-lg inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Buka Peta Nusantara</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (phase === 'survey' && mode === 'posttest') {
    const scaleLabels = [
      { value: 1, label: '1 · Sangat Tidak Setuju' },
      { value: 2, label: '2 · Kurang Setuju' },
      { value: 3, label: '3 · Cukup Setuju' },
      { value: 4, label: '4 · Setuju' },
      { value: 5, label: '5 · Sangat Setuju' },
    ];

    return (
      <section className="max-w-3xl mx-auto px-4 py-6 sm:py-8 animate-screen">
        <form
          onSubmit={handleSubmitSurvey}
          className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm"
        >
          <div>
            <p className="text-sm font-bold text-[#B5382C]">
              Langkah Terakhir · Angket Kebermanfaatan
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20] mt-1">
              Bagaimana Pengalaman Bermainmu?
            </h1>
            <p className="text-base text-[#5C4638] mt-1">
              Pilih angka 1 sampai 5 sesuai pendapatmu untuk membantu guru menyempurnakan media belajar ini.
            </p>
          </div>

          <div className="space-y-5">
            {SURVEY_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#FFF4E0]/70 border border-[#E7D8BF] space-y-3"
              >
                <p className="font-bold text-[#3B2A20]">
                  {idx + 1}. {item.text}
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {scaleLabels.map((sc) => {
                    const active = survey[item.id] === sc.value;
                    return (
                      <button
                        key={sc.value}
                        type="button"
                        onClick={() => {
                          onPlayClick();
                          setSurvey((prev) => ({
                            ...prev,
                            [item.id]: sc.value,
                          }));
                        }}
                        aria-label={`${item.text} — ${sc.label}`}
                        aria-pressed={active}
                        className={`min-h-[52px] rounded-xl border font-bold flex flex-col items-center justify-center transition-colors ${
                          active
                            ? 'bg-[#B5382C] text-white border-[#B5382C]'
                            : 'bg-[#FFFDF8] text-[#3B2A20] border-[#DFCEB2] hover:bg-[#FCE8C3]'
                        }`}
                      >
                        <span className="text-lg tabular-nums">{sc.value}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs font-semibold text-[#5C4638]">
                  <span>1 = Sangat tidak setuju</span>
                  <span>5 = Sangat setuju</span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={!allSurveyAnswered}
            className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-[#2F7D4F] hover:bg-[#25653F] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg flex items-center justify-center gap-2 transition-colors"
          >
            <span>Lihat Ringkasan Perjalanan</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-6 sm:py-8 animate-screen">
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm">
        {/* Header Progres */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-bold text-[#B5382C]">
              {mode === 'pretest' ? 'Pra-tes Pemanasan' : 'Pasca-tes Akhir'}
            </span>
            <span className="text-sm font-bold text-[#5C4638] tabular-nums">
              Soal {stepIndex + 1} dari {questions.length}
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#EFE3CE] overflow-hidden">
            <div
              className="h-full bg-[#E0A526] transition-all duration-200"
              style={{ width: `${((stepIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Pertanyaan */}
        <h1 className="text-xl sm:text-2xl font-bold text-[#3B2A20]">
          {currentQuestion.question}
        </h1>

        {/* Pilihan Jawaban */}
        <div className="space-y-3">
          {currentQuestion.shuffledOptions.map((opt, idx) => {
            const active = selectedOptionId === opt.id;
            const letter = ['A', 'B', 'C', 'D'][idx];
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onPlayClick();
                  setAnswers((prev) => ({
                    ...prev,
                    [currentQuestion.id]: opt.id,
                  }));
                }}
                aria-pressed={active}
                className={`w-full min-h-[54px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                  active
                    ? 'bg-[#FEF9E7] border-2 border-[#B5382C] shadow-xs'
                    : 'bg-[#FFFDF8] border-[#DFCEB2] hover:bg-[#FFF4E0]'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl font-bold flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#B5382C] text-white'
                      : 'bg-[#FFF4E0] text-[#3B2A20] border border-[#DFCEB2]'
                  }`}
                >
                  {letter}
                </span>
                <span className="text-base font-semibold text-[#3B2A20]">
                  {opt.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tombol Lanjut */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleNextQuestion}
            disabled={!selectedOptionId}
            className="w-full sm:w-auto min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>
              {stepIndex < questions.length - 1
                ? 'Soal Berikutnya'
                : mode === 'pretest'
                ? 'Selesai Pra-tes'
                : 'Lanjut ke Angket'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
