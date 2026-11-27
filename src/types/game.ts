/**
 * Tipe data utama untuk gim edukasi Petualangan Lima Sila: Misi Nusantara Digital.
 */

export type ScreenId =
  | 'HOME'
  | 'PRETEST'
  | 'MAP'
  | 'MISSION'
  | 'MINIGAME'
  | 'QUIZ'
  | 'DIARY_ENTRY'
  | 'FINAL_MISSION'
  | 'POSTTEST'
  | 'CLOSING'
  | 'DIARY'
  | 'BADGES'
  | 'TEACHER_RECAP';

export type FontSizeOption = 'normal' | 'large' | 'xlarge';

export type AvatarId = 'elok' | 'bagas' | 'naira' | 'tama';

export type SilaNumber = 1 | 2 | 3 | 4 | 5;

export interface ChoiceOption {
  id: string;
  delta: number; // +20, 0, atau -10
  text: string;
  feedback: string;
}

export interface MissionSituation {
  id: string;
  npcName: string;
  npcRole: string;
  dialogue: string;
  choices: ChoiceOption[];
}

export interface RegionMission {
  id: string;
  sila: SilaNumber;
  silaName: string;
  silaSymbol: string;
  regionName: string;
  title: string;
  themeColor: string;
  themeSoftBg: string;
  themeBorder: string;
  mapPos: { x: number; y: number }; // Koordinat di SVG Peta Nusantara
  situations: MissionSituation[];
}

export interface FinalDilemma {
  id: string;
  silaLabel: string;
  npcName: string;
  dialogue: string;
  choices: ChoiceOption[];
}

export interface QuizQuestion {
  id: number;
  sila: SilaNumber;
  isPrePost: boolean; // Soal bertanda (T) untuk Pra-tes & Pasca-tes
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface MinigameCard {
  id: string;
  text: string;
  correctSila: SilaNumber;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  symbol: string;
  accentColor: string;
}

export interface DiaryReflection {
  missionId: string;
  missionTitle: string;
  sila: SilaNumber;
  answers: {
    q1: string;
    q2: string;
    q3: string;
  };
  actionCard: string;
  savedAt: string;
}

export interface UserSettings {
  fontSize: FontSizeOption;
  soundEnabled: boolean;
  reduceMotion: boolean;
}

export interface GameProgress {
  playerName: string;
  avatar: AvatarId;
  pretestDone: boolean;
  pretestScore: number | null;
  posttestDone: boolean;
  posttestScore: number | null;
  surveyAnswers: Record<string, number>;
  completedMissions: string[]; // 'sila-1' .. 'sila-5'
  collectedPieces: SilaNumber[]; // Kepingan 1..5 yang sudah diraih
  finalMissionDone: boolean;
  missionAttempts: Record<string, number>;
  points: number;
  awardedPointKeys: string[]; // Mencegah poin ganda saat mengulang
  badges: string[];
  reflections: Record<string, DiaryReflection>;
  settings: UserSettings;
  lastUpdated: string;
}
