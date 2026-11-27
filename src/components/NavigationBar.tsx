import React from 'react';
import { Award, BookOpen, Compass, Home, Settings, Table } from 'lucide-react';
import { ScreenId } from '../types/game';

interface NavigationBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenSettings: () => void;
  showMapLink: boolean;
}

/**
 * Bilah navigasi responsif:
 * - Desktop: bilah atas 3 zona bersih (Nama Gim — 4 tautan — Pengaturan).
 * - HP (layar sempit): bilah bawah ergonomis setinggi ≤ 64 px untuk ibu jari.
 */
export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentScreen,
  onNavigate,
  onOpenSettings,
  showMapLink,
}) => {
  const navItems: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
    {
      id: showMapLink ? 'MAP' : 'HOME',
      label: showMapLink ? 'Peta' : 'Beranda',
      icon: showMapLink ? <Compass className="w-5 h-5" /> : <Home className="w-5 h-5" />,
    },
    {
      id: 'DIARY',
      label: 'Buku Harian',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'BADGES',
      label: 'Lencana',
      icon: <Award className="w-5 h-5" />,
    },
    {
      id: 'TEACHER_RECAP',
      label: 'Rekap',
      icon: <Table className="w-5 h-5" />,
    },
    {
      id: 'HOME',
      label: 'Beranda',
      icon: <Home className="w-5 h-5" />,
    },
  ];

  // Hilangkan duplikasi Beranda bila pra-tes belum selesai
  const uniqueItems = showMapLink ? navItems : navItems.slice(0, 4);

  return (
    <>
      {/* Bilah Atas Desktop & Header Ringkas HP */}
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur-sm border-b border-[#E7D8BF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate(showMapLink ? 'MAP' : 'HOME')}
            className="font-display font-bold text-lg text-[#B5382C] whitespace-nowrap shrink-0 text-left hover:opacity-85 transition-opacity"
          >
            Petualangan Lima Sila
          </button>

          {/* Tautan navigasi desktop */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#3B2A20]"
          >
            {uniqueItems.map((item) => {
              const active = currentScreen === item.id;
              return (
                <button
                  key={`${item.id}-${item.label}`}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-[#B5382C] text-[#B5382C]'
                      : 'border-transparent text-[#5C4638] hover:text-[#3B2A20]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Aksi utama kanan: Pengaturan */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Buka Pengaturan"
              className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border border-[#DFCEB2] bg-[#FFF4E0] hover:bg-[#FCE8C3] text-[#3B2A20] text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <Settings className="w-4 h-4 text-[#B5382C]" />
              <span className="hidden sm:inline">Pengaturan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Bilah Bawah HP (hanya tampil pada layar < md) */}
      <nav
        aria-label="Navigasi bawah seluler"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFDF8]/95 backdrop-blur-sm border-t border-[#E7D8BF]"
      >
        <div
          className={`grid ${
            uniqueItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          } h-16 max-w-lg mx-auto`}
        >
          {uniqueItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={`mobile-${item.id}-${item.label}`}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active ? 'text-[#B5382C] font-bold' : 'text-[#5C4638]'
                }`}
              >
                {item.icon}
                <span className="text-[11px] leading-tight whitespace-nowrap truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
