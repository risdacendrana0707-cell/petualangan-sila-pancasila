import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MINIGAME_CARDS, SILA_COLUMNS } from '../data/minigame';
import { MinigameCard, RegionMission, SilaNumber } from '../types/game';
import { shuffleArray } from '../utils/shuffle';

interface MinigameViewProps {
  mission: RegionMission;
  onContinueToQuiz: () => void;
  onPlayClick: () => void;
  onPlaySuccess: () => void;
}

/**
 * Mini-game Mencocokkan 5 Kartu Perilaku ke Sila yang Tepat.
 * Mendukung seret-lepas (drag-and-drop) di laptop serta ketuk-pilih untuk HP.
 */
export const MinigameView: React.FC<MinigameViewProps> = ({
  mission,
  onContinueToQuiz,
  onPlayClick,
  onPlaySuccess,
}) => {
  const [roundSeed, setRoundSeed] = useState(0);

  // Pilih 5 kartu acak dari 10 kartu (upayakan menyertakan minimal 1 kartu sila wilayah ini)
  const cards: MinigameCard[] = useMemo(() => {
    const matching = MINIGAME_CARDS.filter((c) => c.correctSila === mission.sila);
    const others = shuffleArray(
      MINIGAME_CARDS.filter((c) => c.correctSila !== mission.sila)
    );
    const picked = [matching[0], ...others.slice(0, 4)].filter(Boolean);
    return shuffleArray(picked);
  }, [mission.sila, roundSeed]);

  const [placements, setPlacements] = useState<Record<string, SilaNumber>>({});
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const unassignedCards = cards.filter((c) => !placements[c.id]);
  const allPlaced = Object.keys(placements).length === cards.length;

  const assignCardToSila = (cardId: string, sila: SilaNumber) => {
    if (checked) return;
    onPlayClick();
    setPlacements((prev) => ({ ...prev, [cardId]: sila }));
    setActiveCardId(null);
  };

  const removeCardFromSila = (cardId: string) => {
    if (checked) return;
    onPlayClick();
    setPlacements((prev) => {
      const copy = { ...prev };
      delete copy[cardId];
      return copy;
    });
  };

  const handleCheck = () => {
    setChecked(true);
    onPlaySuccess();
  };

  const handleShuffleAgain = () => {
    onPlayClick();
    setPlacements({});
    setActiveCardId(null);
    setChecked(false);
    setRoundSeed((s) => s + 1);
  };

  const correctCount = cards.filter(
    (c) => placements[c.id] === c.correctSila
  ).length;

  return (
    <section className="max-w-5xl mx-auto px-4 py-5 sm:py-8 space-y-5 animate-screen">
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] p-5 sm:p-7 space-y-6 shadow-sm">
        <div className="space-y-1.5">
          <p className="text-sm font-bold text-[#B5382C]">
            Mini-game Wilayah · {mission.regionName}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2A20]">
            Cocokkan Kartu Perilaku ke Sila yang Tepat
          </h1>
          <p className="text-base text-[#5C4638]">
            Seret kartu ke kotak Sila, atau ketuk sebuah kartu lalu ketuk kotak Sila tujuannya.
          </p>
        </div>

        {/* Rak Kartu Belum Ditempatkan */}
        <div className="p-4 rounded-2xl bg-[#FFF4E0] border border-[#E7D8BF] space-y-3">
          <p className="text-sm font-bold text-[#3B2A20]">
            Kartu Perilaku ({unassignedCards.length} tersisa)
          </p>
          {unassignedCards.length === 0 ? (
            <p className="text-sm font-semibold text-[#2F7D4F]">
              Semua kartu sudah ditempatkan. Tekan “Periksa Jawaban” di bawah!
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {unassignedCards.map((card) => {
                const isSelected = activeCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    draggable={!checked}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', card.id);
                      setActiveCardId(card.id);
                    }}
                    onClick={() => {
                      onPlayClick();
                      setActiveCardId(isSelected ? null : card.id);
                    }}
                    aria-pressed={isSelected}
                    className={`min-h-[56px] p-3.5 rounded-xl border text-left font-bold text-sm sm:text-base transition-all cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-[#FEF9E7] border-2 border-[#B5382C] shadow-sm'
                        : 'bg-[#FFFDF8] border-[#DFCEB2] hover:border-[#B5382C]'
                    }`}
                  >
                    {card.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 5 Kolom Tujuan Sila */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SILA_COLUMNS.map((col) => {
            const droppedHere = cards.filter((c) => placements[c.id] === col.sila);
            const canDropByTap = Boolean(activeCardId) && !checked;

            return (
              <div
                key={col.sila}
                onDragOver={(e) => {
                  if (!checked) e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const cardId = e.dataTransfer.getData('text/plain');
                  if (cardId) assignCardToSila(cardId, col.sila);
                }}
                className={`rounded-2xl border p-3 flex flex-col gap-2.5 min-h-[140px] transition-colors ${
                  canDropByTap
                    ? 'bg-[#FEF9E7] border-2 border-dashed border-[#B5382C]'
                    : 'bg-[#FFFDF8] border-[#DFCEB2]'
                }`}
              >
                <button
                  type="button"
                  disabled={!canDropByTap}
                  onClick={() => {
                    if (activeCardId) assignCardToSila(activeCardId, col.sila);
                  }}
                  className="text-left flex items-center gap-2 pb-2 border-b border-[#EFE3CE] min-h-[44px] disabled:cursor-default"
                >
                  <span className="text-xl" aria-hidden="true">
                    {col.symbol}
                  </span>
                  <span className="text-sm font-extrabold text-[#3B2A20] leading-snug">
                    {col.label}
                  </span>
                </button>

                <div className="space-y-2 flex-1">
                  {droppedHere.length === 0 ? (
                    <p className="text-xs text-[#7D6655] italic">
                      {canDropByTap ? 'Ketuk judul di atas untuk taruh di sini' : 'Belum ada kartu'}
                    </p>
                  ) : (
                    droppedHere.map((card) => {
                      const isCorrect = card.correctSila === col.sila;
                      return (
                        <div
                          key={card.id}
                          className={`p-2.5 rounded-xl border text-xs sm:text-sm font-semibold space-y-1.5 ${
                            !checked
                              ? 'bg-[#FFF4E0] border-[#DFCEB2]'
                              : isCorrect
                              ? 'bg-[#EEF8F2] border-[#4CA671]'
                              : 'bg-[#FDF2F0] border-[#D9776C]'
                          }`}
                        >
                          <p className="text-[#3B2A20]">{card.text}</p>
                          {checked ? (
                            <div className="flex items-center gap-1 font-bold">
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-[#2F7D4F] shrink-0" />
                                  <span className="text-[#2F7D4F]">Tepat</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-[#B5382C] shrink-0" />
                                  <span className="text-[#B5382C]">
                                    Seharusnya Sila {card.correctSila}
                                  </span>
                                </>
                              )}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => removeCardFromSila(card.id)}
                              className="text-xs font-bold text-[#B5382C] underline"
                            >
                              Keluarkan
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Umpan Balik & Tombol Aksi */}
        {checked ? (
          <div className="rounded-2xl bg-[#EEF8F2] border border-[#4CA671] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-lg font-extrabold text-[#3B2A20] tabular-nums">
                Skor Mini-game: {correctCount} / {cards.length} tepat!
              </p>
              <p className="text-sm text-[#3B2A20]">
                Hebat! Sekarang ayo jawab 3 soal kuis wilayah untuk meraih Kepingan Sila {mission.sila}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleShuffleAgain}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-[#3B2A20] font-bold inline-flex items-center gap-2 hover:bg-[#FFF4E0]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Mainkan Lagi</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  onContinueToQuiz();
                }}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F7D4F] hover:bg-[#25653F] text-white font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Lanjut ke Kuis Wilayah</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleShuffleAgain}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFF4E0] border border-[#DFCEB2] text-[#3B2A20] font-bold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Acak Ulang Kartu</span>
            </button>
            <button
              type="button"
              disabled={!allPlaced}
              onClick={handleCheck}
              className="min-h-[52px] px-7 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-base inline-flex items-center gap-2 transition-colors"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Periksa Jawaban</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
