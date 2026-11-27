import React, { useState } from 'react';
import { HelpCircle, Play, Settings, Table } from 'lucide-react';
import { AvatarId, GameProgress } from '../types/game';
import { AVATAR_LIST, AvatarIcon, GarudaCircleEmblem } from './SvgArtwork';

interface HomeViewProps {
  progress: GameProgress;
  onStartOrContinue: (name: string, avatar: AvatarId) => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
  onOpenTeacherRecap: () => void;
  onPlayClick: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onStartOrContinue,
  onOpenHowToPlay,
  onOpenSettings,
  onOpenTeacherRecap,
  onPlayClick,
}) => {
  const [name, setName] = useState(progress.playerName);
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarId>(progress.avatar);
  const [nameError, setNameError] = useState('');

  const hasSavedProgress =
    progress.pretestDone ||
    progress.completedMissions.length > 0 ||
    progress.points > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setNameError('Tuliskan nama panggilanmu terlebih dahulu ya.');
      return;
    }
    setNameError('');
    onPlayClick();
    onStartOrContinue(cleaned, selectedAvatar);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-screen">
      <div className="rounded-3xl bg-[#FFFDF8] border border-[#DFCEB2] shadow-sm p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Kolom Kiri: Logo & Sinopsis */}
          <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left space-y-4">
            <GarudaCircleEmblem collectedPieces={progress.collectedPieces} size={156} />
            <div className="space-y-2">
              <p className="text-sm font-bold text-[#B5382C] tracking-wide">
                Pendidikan Pancasila · SMP Fase D
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#3B2A20] leading-tight">
                Petualangan Lima Sila: Misi Nusantara Digital
              </h1>
              <p className="text-base text-[#5C4638]">
                Lima Kepingan Lambang Garuda tercerai di Nusantara. Bantu kami mengumpulkannya dengan tindakan yang bijak!
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Profil Petualang & Tombol Aksi */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-6 bg-[#FFF4E0]/65 rounded-2xl border border-[#E7D8BF] p-5 sm:p-6"
          >
            <div>
              <label
                htmlFor="nickname-input"
                className="block font-bold text-[#3B2A20] mb-2"
              >
                Nama Panggilan Petualang
              </label>
              <input
                id="nickname-input"
                type="text"
                maxLength={24}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError('');
                }}
                placeholder="Contoh: Bintang, Rara, Adi"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#D4C0A1] text-[#3B2A20] text-base font-semibold placeholder:text-[#8E7766]"
              />
              {nameError && (
                <p role="alert" className="mt-1.5 text-sm font-bold text-[#B5382C]">
                  {nameError}
                </p>
              )}
              <p className="mt-1.5 text-xs text-[#5C4638]">
                Cukup gunakan nama panggilan. Progres hanya tersimpan di perangkat ini.
              </p>
            </div>

            <div>
              <p className="font-bold text-[#3B2A20] mb-2.5">Pilih Avatar</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {AVATAR_LIST.map((av) => {
                  const active = selectedAvatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        onPlayClick();
                        setSelectedAvatar(av.id);
                      }}
                      aria-pressed={active}
                      className={`min-h-[96px] p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        active
                          ? 'bg-[#FFFDF8] border-2 border-[#B5382C] shadow-sm'
                          : 'bg-[#FFFDF8]/75 border-[#DFCEB2] hover:bg-[#FFFDF8]'
                      }`}
                    >
                      <AvatarIcon avatarId={av.id} size={52} />
                      <span className="font-bold text-sm text-[#3B2A20]">
                        {av.name}
                      </span>
                      <span className="text-xs text-[#5C4638] leading-tight">
                        {av.tagline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tombol Mulai Petualangan */}
            <div className="space-y-3 pt-1">
              <button
                type="submit"
                className="w-full min-h-[54px] px-6 py-3 rounded-xl bg-[#B5382C] hover:bg-[#9B2D22] active:scale-[0.99] text-white font-bold text-lg flex items-center justify-center gap-2.5 shadow-sm transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {hasSavedProgress
                    ? 'Lanjutkan Petualangan'
                    : 'Mulai Petualangan'}
                </span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onOpenHowToPlay();
                  }}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] hover:bg-[#FCE8C3] text-[#3B2A20] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <HelpCircle className="w-4 h-4 text-[#B5382C]" />
                  <span>Cara Bermain</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onOpenSettings();
                  }}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] hover:bg-[#FCE8C3] text-[#3B2A20] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Settings className="w-4 h-4 text-[#1D5B79]" />
                  <span>Pengaturan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onOpenTeacherRecap();
                  }}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] hover:bg-[#FCE8C3] text-[#3B2A20] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Table className="w-4 h-4 text-[#2F7D4F]" />
                  <span>Rekap Guru</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
