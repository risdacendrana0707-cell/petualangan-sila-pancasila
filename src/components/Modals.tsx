import React, { useState } from 'react';
import { HelpCircle, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { FontSizeOption, UserSettings } from '../types/game';

export const HowToPlayModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A20]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cara-bermain-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FFFDF8] border border-[#DFCEB2] shadow-xl p-6 max-h-[88dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-[#B5382C] shrink-0" />
            <h2 id="cara-bermain-title" className="text-2xl font-bold text-[#3B2A20]">
              Cara Bermain
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela Cara Bermain"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#DFCEB2] hover:bg-[#FFF4E0]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ol className="space-y-3 text-base text-[#3B2A20] list-decimal pl-5">
          <li>
            <strong>Kenalan &amp; Pra-tes:</strong> Masukkan nama panggilanmu, pilih avatar, lalu jawab 10 soal singkat sebagai pemanasan.
          </li>
          <li>
            <strong>Jelajahi Peta Nusantara:</strong> Wilayah dibuka bertahap mulai dari Sila 1 (Jawa) hingga Sila 5 (Nusa Tenggara).
          </li>
          <li>
            <strong>Jaga Meter Harmoni:</strong> Pada setiap misi, pilih tindakan paling bijak. Misi berhasil bila Meter Harmoni mencapai minimal <strong>60</strong>. Kamu boleh mencoba lagi tanpa batas!
          </li>
          <li>
            <strong>Mini-game, Kuis, &amp; Buku Harian:</strong> Selesaikan permainan mencocokkan perilaku, jawab 3 soal kuis wilayah untuk meraih Kepingan Lambang, lalu catat refleksimu.
          </li>
          <li>
            <strong>Gerbang Garuda:</strong> Setelah 5 kepingan terkumpul, selesaikan Misi Pamungkas di Jakarta dan kerjakan Pasca-tes.
          </li>
        </ol>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#B5382C] text-white font-bold hover:bg-[#9B2D22] transition-colors"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};

export const SettingsModal: React.FC<{
  open: boolean;
  settings: UserSettings;
  onUpdateSettings: (next: UserSettings) => void;
  onResetProgress: () => void;
  onClose: () => void;
}> = ({ open, settings, onUpdateSettings, onResetProgress, onClose }) => {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const fontOptions: { value: FontSizeOption; label: string }[] = [
    { value: 'normal', label: 'Normal (16px)' },
    { value: 'large', label: 'Besar (18px)' },
    { value: 'xlarge', label: 'Sangat Besar (20px)' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A20]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pengaturan-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FFFDF8] border border-[#DFCEB2] shadow-xl p-6 max-h-[88dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <h2 id="pengaturan-title" className="text-2xl font-bold text-[#3B2A20]">
            Pengaturan
          </h2>
          <button
            type="button"
            onClick={() => {
              setConfirmReset(false);
              onClose();
            }}
            aria-label="Tutup Pengaturan"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#DFCEB2] hover:bg-[#FFF4E0]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Ukuran Huruf */}
          <div>
            <p className="font-bold text-[#3B2A20] mb-2">Ukuran Huruf</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {fontOptions.map((opt) => {
                const active = settings.fontSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ ...settings, fontSize: opt.value })
                    }
                    className={`min-h-[48px] px-3 py-2 rounded-xl border text-sm font-bold transition-colors ${
                      active
                        ? 'bg-[#B5382C] text-white border-[#B5382C]'
                        : 'bg-[#FFF4E0] text-[#3B2A20] border-[#DFCEB2] hover:bg-[#FCE8C3]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Suara */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#EFE3CE]">
            <div>
              <p className="font-bold text-[#3B2A20]">Efek Suara</p>
              <p className="text-sm text-[#5C4638]">
                Bunyi klik dan berhasil (mati secara bawaan)
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  soundEnabled: !settings.soundEnabled,
                })
              }
              aria-pressed={settings.soundEnabled}
              className={`min-h-[48px] px-4 py-2 rounded-xl border font-bold flex items-center gap-2 shrink-0 transition-colors ${
                settings.soundEnabled
                  ? 'bg-[#2F7D4F] text-white border-[#2F7D4F]'
                  : 'bg-[#FFF4E0] text-[#3B2A20] border-[#DFCEB2]'
              }`}
            >
              {settings.soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Nyala</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Mati</span>
                </>
              )}
            </button>
          </div>

          {/* Kurangi Animasi */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#EFE3CE]">
            <div>
              <p className="font-bold text-[#3B2A20]">Kurangi Animasi</p>
              <p className="text-sm text-[#5C4638]">
                Mematikan transisi gerak agar lebih tenang
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  reduceMotion: !settings.reduceMotion,
                })
              }
              aria-pressed={settings.reduceMotion}
              className={`min-h-[48px] px-4 py-2 rounded-xl border font-bold shrink-0 transition-colors ${
                settings.reduceMotion
                  ? 'bg-[#1D5B79] text-white border-[#1D5B79]'
                  : 'bg-[#FFF4E0] text-[#3B2A20] border-[#DFCEB2]'
              }`}
            >
              {settings.reduceMotion ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>

          {/* Mulai Ulang Progres */}
          <div className="pt-4 border-t border-[#EFE3CE]">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-[#B5382C] text-[#B5382C] font-bold hover:bg-[#FDF2F0] flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Mulai Ulang Progres</span>
              </button>
            ) : (
              <div className="p-4 rounded-xl bg-[#FDF2F0] border border-[#D9776C] space-y-3">
                <p className="text-sm font-semibold text-[#3B2A20]">
                  Yakin ingin menghapus semua progres, kepingan, lencana, dan catatan buku harian di perangkat ini?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetProgress();
                      onClose();
                    }}
                    className="flex-1 min-h-[48px] px-4 py-2 rounded-xl bg-[#B5382C] text-white font-bold hover:bg-[#9B2D22]"
                  >
                    Ya, Mulai Ulang
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 min-h-[48px] px-4 py-2 rounded-xl bg-[#FFFDF8] border border-[#DFCEB2] text-[#3B2A20] font-bold"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CreditsModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A20]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kredit-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FFFDF8] border border-[#DFCEB2] shadow-xl p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 id="kredit-title" className="text-2xl font-bold text-[#3B2A20]">
            Kredit &amp; Catatan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Kredit"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#DFCEB2] hover:bg-[#FFF4E0]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-[#3B2A20]">
          <p className="font-bold text-[#B5382C]">
            Petualangan Lima Sila: Misi Nusantara Digital
          </p>
          <p>
            Media pembelajaran interaktif Pendidikan Pancasila Fase D (SMP/MTs kelas VII–IX).
          </p>
          <p className="p-3.5 rounded-xl bg-[#FFF4E0] border border-[#DFCEB2] text-sm font-semibold">
            Gim ini adalah draf media pembelajaran; seluruh isi telah dikurasi guru.
          </p>
          <p className="text-sm text-[#5C4638]">
            Seluruh ilustrasi dibuat secara vektor ramah anak tanpa aset eksternal dan tanpa pengumpulan data pribadi ke peladen luar.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#B5382C] text-white font-bold hover:bg-[#9B2D22]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
