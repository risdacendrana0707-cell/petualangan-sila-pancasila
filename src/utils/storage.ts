import { CONFIG } from '../data/config';
import { GameProgress } from '../types/game';

/**
 * Membuat status progres awal yang bersih.
 */
export function createInitialProgress(): GameProgress {
  return {
    playerName: '',
    avatar: 'elok',
    pretestDone: false,
    pretestScore: null,
    posttestDone: false,
    posttestScore: null,
    surveyAnswers: {},
    completedMissions: [],
    collectedPieces: [],
    finalMissionDone: false,
    missionAttempts: {},
    points: 0,
    awardedPointKeys: [],
    badges: [],
    reflections: {},
    settings: {
      fontSize: 'normal',
      soundEnabled: false,
      reduceMotion: false,
    },
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Memuat progres dari localStorage dengan pembungkus try/catch.
 */
export function loadProgress(): GameProgress {
  const fallback = createInitialProgress();
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(CONFIG.STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...(parsed.settings ?? {}),
      },
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions
        : [],
      collectedPieces: Array.isArray(parsed.collectedPieces)
        ? parsed.collectedPieces
        : [],
      awardedPointKeys: Array.isArray(parsed.awardedPointKeys)
        ? parsed.awardedPointKeys
        : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      missionAttempts: parsed.missionAttempts ?? {},
      reflections: parsed.reflections ?? {},
      surveyAnswers: parsed.surveyAnswers ?? {},
    };
  } catch {
    return fallback;
  }
}

/**
 * Menyimpan progres ke localStorage secara aman.
 */
export function saveProgress(progress: GameProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      CONFIG.STORAGE_KEY,
      JSON.stringify({
        ...progress,
        lastUpdated: new Date().toISOString(),
      })
    );
  } catch {
    // Aplikasi tetap berjalan normal meski localStorage tidak tersedia
  }
}

/**
 * Menghapus progres tersimpan untuk memulai ulang petualangan.
 */
export function clearProgress(): GameProgress {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(CONFIG.STORAGE_KEY);
    }
  } catch {
    // Abaikan bila gagal menghapus
  }
  return createInitialProgress();
}
