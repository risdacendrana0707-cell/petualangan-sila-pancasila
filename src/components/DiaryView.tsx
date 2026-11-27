import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, SkipForward } from 'lucide-react';
import { ACTION_CARDS, REFLECTION_PROMPTS } from '../data/diary';
import { DiaryReflection, GameProgress, RegionMission } from '../types/game';

interface DiaryViewProps {
  mode: 'entry' | 'archive';
  mission?: RegionMission;
  progress: GameProgress;
  onSaveReflection: (reflection: DiaryReflection) => void;
  onBackToMap: () => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
}

export const DiaryView: React.FC<DiaryViewProps> = ({
  mode,
  mission,
  progress,
  onSaveReflection,
  onBackToMap,
  onPlayClick,
  onPlaySuccess,
}) => {
  const existing = mission ? progress.reflections[mission.id] : undefined;
  const [answers, setAnswers] = useState({
    q1: existing?.answers.q1 ?? '',
    q2: existing?.answers.q2 ?? '',
    q3: existing?.answers.q3 ?? '',
  });
  const [actionCard, setActionCard] = useState<string>(
    existing?.actionCard ?? ACTION_CARDS[0]
  );

  if (mode === 'entry' && mission) {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onPlaySuccess();
      onSaveReflection({
        missionId: mission.id,
        missionTitle: `${mission.regionName}: ${mission.title}`,
        sila: mission.sila,
        answers,
        actionCard,
        savedAt: new Date().toISOString(),
      });
    };

    const handleSkip = () => {
      onPlayClick();
      onSaveReflection({
        missionId: mission.id,
        missionTitle: `${mission.regionName}: ${mission.title}`,
        sila: mission.sila,
        answers: {
          q1: answers.q1 || '(Dilewati)',
          q2: answers.q2 || '(Dilewati)',
          q3: answers.q3 || '(Dilewati)',
        },
        actionCard,
        savedAt: new Date().toISOString(),
      });
    };

    return (
      <section className="max-w-3xl mx-auto px-4 py-6 sm:py-8 animate-screen">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm"
        >
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#B5382C]">
              Buku Harian Petualang · Sila {mission.sila}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              Refleksi &amp; Rencana Aksi Nyata
            </h1>
            <p className="text-base text-[#5C4638]">
              Tuliskan pemikiranmu dengan singkat setelah menyelesaikan misi di {mission.regionName}. Isian refleksi boleh dilewati bila ingin langsung lanjut.
            </p>
          </div>

          <div className="space-y-4">
            {REFLECTION_PROMPTS.map((prompt) => (
              <div key={prompt.key} className="space-y-1.5">
                <label
                  htmlFor={`ref-${prompt.key}`}
                  className="block font-bold text-[#3B2A20]"
                >
                  {prompt.label}
                </label>
                <textarea
                  id={`ref-${prompt.key}`}
                  rows={2}
                  value={answers[prompt.key]}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [prompt.key]: e.target.value,
                    }))
                  }
                  placeholder={prompt.placeholder}
                  className="w-full p-3.5 rounded-xl bg-[#FFF4E0]/60 border border-[#D4C0A1] text-[#3B2A20] text-base placeholder:text-[#8E7766]"
                />
              </div>
            ))}
          </div>

          {/* Pilihan 1 Kartu Aksi Nyata Pancasila */}
          <div className="space-y-2.5">
            <p className="font-bold text-[#3B2A20]">
              Pilih 1 Kartu Aksi Nyata Pancasila untuk minggu ini:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ACTION_CARDS.map((card) => {
                const active = actionCard === card;
                return (
                  <button
                    key={card}
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setActionCard(card);
                    }}
                    aria-pressed={active}
                    className={`min-h-[52px] p-3.5 rounded-xl border text-left font-bold text-sm sm:text-base flex items-center gap-2.5 transition-colors ${
                      active
                        ? 'bg-[#EEF8F2] border-2 border-[#2F7D4F] text-[#3B2A20]'
                        : 'bg-[#FFFDF8] border-[#DFCEB2] text-[#3B2A20] hover:bg-[#FFF4E0]'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        active ? 'text-[#2F7D4F]' : 'text-[#C8B8A2]'
                      }`}
                    />
                    <span>{card}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-[#5C4638] font-bold inline-flex items-center justify-center gap-2 hover:bg-[#FFF4E0]"
            >
              <SkipForward className="w-4 h-4" />
              <span>Lewati &amp; Kembali ke Peta</span>
            </button>

            <button
              type="submit"
              className="min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan &amp; Kembali ke Peta</span>
            </button>
          </div>
        </form>
      </section>
    );
  }

  // Mode Arsip Buku Harian
  const entries = (Object.values(progress.reflections) as DiaryReflection[]).sort(
    (a, b) => a.sila - b.sila
  );

  return (
    <section className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-5 animate-screen">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            onPlayClick();
            onBackToMap();
          }}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-sm font-bold text-[#3B2A20] inline-flex items-center gap-2 hover:bg-[#FFF4E0]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
      </div>

      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3">
          <BookOpen className="w-7 h-7 text-[#B5382C]" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
              Buku Harian Petualang
            </h1>
            <p className="text-base text-[#5C4638]">
              Catatan refleksi dan rencana Aksi Nyata Pancasila milik {progress.playerName || 'Petualang'}.
            </p>
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] text-center space-y-2">
            <p className="font-bold text-[#3B2A20]">
              Buku harianmu masih kosong.
            </p>
            <p className="text-sm text-[#5C4638]">
              Selesaikan misi wilayah dan kuis untuk menulis refleksi dan memilih Kartu Aksi Nyata!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <article
                key={entry.missionId}
                className="p-5 rounded-2xl bg-[#FFF4E0]/70 border border-[#E7D8BF] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E7D8BF]">
                  <h2 className="text-lg font-extrabold text-[#3B2A20]">
                    Sila {entry.sila} · {entry.missionTitle}
                  </h2>
                  <span className="text-sm font-bold text-[#2F7D4F]">
                    Aksi Nyata: {entry.actionCard}
                  </span>
                </div>
                <dl className="space-y-2 text-sm sm:text-base text-[#3B2A20]">
                  <div>
                    <dt className="font-bold text-[#5C4638]">
                      1. Pilihan &amp; alasan:
                    </dt>
                    <dd>{entry.answers.q1 || '(Belum diisi)'}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#5C4638]">
                      2. Perasaan tokoh:
                    </dt>
                    <dd>{entry.answers.q2 || '(Belum diisi)'}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#5C4638]">
                      3. Rencana minggu ini:
                    </dt>
                    <dd>{entry.answers.q3 || '(Belum diisi)'}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
