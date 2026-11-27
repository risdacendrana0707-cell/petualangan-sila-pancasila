import { useEffect, useState } from 'react';
import { AssessmentView } from './components/AssessmentView';
import { BadgesView } from './components/BadgesView';
import { ClosingView } from './components/ClosingView';
import { DiaryView } from './components/DiaryView';
import { HomeView } from './components/HomeView';
import { MapView } from './components/MapView';
import { MinigameView } from './components/MinigameView';
import { MissionView } from './components/MissionView';
import {
  CreditsModal,
  HowToPlayModal,
  SettingsModal,
} from './components/Modals';
import { NavigationBar } from './components/NavigationBar';
import { QuizView } from './components/QuizView';
import { TeacherRecapView } from './components/TeacherRecapView';
import { CONFIG } from './data/config';
import { MISSIONS } from './data/missions';
import {
  AvatarId,
  DiaryReflection,
  GameProgress,
  RegionMission,
  ScreenId,
  UserSettings,
} from './types/game';
import { playClick, playGentleCue, playSuccess } from './utils/audio';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';

/**
 * Komponen utama aplikasi gim edukasi Petualangan Lima Sila: Misi Nusantara Digital.
 */
export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenId>('HOME');
  const [activeMission, setActiveMission] = useState<RegionMission>(MISSIONS[0]);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  // Simpan progres ke localStorage setiap kali berubah
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Terapkan pengaturan ukuran huruf dan kurangi animasi pada root dokumen
  useEffect(() => {
    const sizeMap = {
      normal: '16px',
      large: '18px',
      xlarge: '20px',
    };
    document.documentElement.style.setProperty(
      '--base-font-size',
      sizeMap[progress.settings.fontSize]
    );

    if (progress.settings.reduceMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [progress.settings]);

  // Gulir ke atas setiap berpindah layar agar nyaman di HP
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  const soundOn = progress.settings.soundEnabled;
  const triggerClick = () => playClick(soundOn);
  const triggerSuccess = () => playSuccess(soundOn);
  const triggerCue = () => playGentleCue(soundOn);

  const handleStartOrContinue = (name: string, avatar: AvatarId) => {
    setProgress((prev) => ({
      ...prev,
      playerName: name,
      avatar,
    }));
    if (!progress.pretestDone) {
      setScreen('PRETEST');
    } else {
      setScreen('MAP');
    }
  };

  const handleCompletePretest = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      pretestDone: true,
      pretestScore: score,
    }));
    setScreen('MAP');
  };

  const handleRecordAttempt = (missionId: string): number => {
    let nextCount = 1;
    setProgress((prev) => {
      const current = prev.missionAttempts[missionId] ?? 0;
      nextCount = current + 1;
      return {
        ...prev,
        missionAttempts: {
          ...prev.missionAttempts,
          [missionId]: nextCount,
        },
      };
    });
    return (progress.missionAttempts[missionId] ?? 0) + 1;
  };

  const handleAwardPointKey = (key: string, amount: number) => {
    setProgress((prev) => {
      if (prev.awardedPointKeys.includes(key)) return prev;
      return {
        ...prev,
        points: prev.points + amount,
        awardedPointKeys: [...prev.awardedPointKeys, key],
      };
    });
  };

  const handleMissionSuccess = (
    missionId: string,
    attemptNumber: number,
    isFinal: boolean
  ) => {
    setProgress((prev) => {
      const nextBadges = [...prev.badges];
      let nextPoints = prev.points;
      const nextAwarded = [...prev.awardedPointKeys];

      const completeKey = `mission-complete-${missionId}`;
      if (!nextAwarded.includes(completeKey)) {
        nextPoints += CONFIG.POINTS_MISSION_COMPLETE;
        nextAwarded.push(completeKey);
      }

      if (missionId === 'sila-2' && attemptNumber === 1) {
        if (!nextBadges.includes('badge-penolong-sesama')) {
          nextBadges.push('badge-penolong-sesama');
        }
      }
      if (missionId === 'sila-4' && attemptNumber === 1) {
        if (!nextBadges.includes('badge-penengah-bijak')) {
          nextBadges.push('badge-penengah-bijak');
        }
      }
      if (isFinal) {
        if (!nextBadges.includes('badge-petualang-garuda')) {
          nextBadges.push('badge-petualang-garuda');
        }
      }

      return {
        ...prev,
        finalMissionDone: isFinal ? true : prev.finalMissionDone,
        badges: nextBadges,
        points: nextPoints,
        awardedPointKeys: nextAwarded,
      };
    });

    if (isFinal) {
      setScreen(progress.posttestDone ? 'CLOSING' : 'POSTTEST');
    } else {
      setScreen('MINIGAME');
    }
  };

  const handleUnlockPiece = (mission: RegionMission) => {
    setProgress((prev) => {
      const nextCompleted = prev.completedMissions.includes(mission.id)
        ? prev.completedMissions
        : [...prev.completedMissions, mission.id];
      const nextPieces = prev.collectedPieces.includes(mission.sila)
        ? prev.collectedPieces
        : [...prev.collectedPieces, mission.sila].sort((a, b) => a - b);
      const badgeId = `badge-sila-${mission.sila}`;
      const nextBadges = prev.badges.includes(badgeId)
        ? prev.badges
        : [...prev.badges, badgeId];

      return {
        ...prev,
        completedMissions: nextCompleted,
        collectedPieces: nextPieces,
        badges: nextBadges,
      };
    });
  };

  const handleSaveReflection = (reflection: DiaryReflection) => {
    setProgress((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [reflection.missionId]: reflection,
      },
    }));
    setScreen('MAP');
  };

  const handleCompletePosttest = (
    score: number,
    survey: Record<string, number>
  ) => {
    setProgress((prev) => ({
      ...prev,
      posttestDone: true,
      posttestScore: score,
      surveyAnswers: survey,
    }));
    setScreen('CLOSING');
  };

  const handleUpdateSettings = (nextSettings: UserSettings) => {
    setProgress((prev) => ({
      ...prev,
      settings: nextSettings,
    }));
  };

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setScreen('HOME');
  };

  return (
    <div className="min-h-dvh batik-pattern text-[#3B2A20] flex flex-col">
      <NavigationBar
        currentScreen={screen}
        showMapLink={progress.pretestDone}
        onNavigate={(target) => {
          triggerClick();
          setScreen(target);
        }}
        onOpenSettings={() => {
          triggerClick();
          setShowSettings(true);
        }}
      />

      {/* Konten Utama (berikan ruang bawah ekstra pada HP agar tidak tertutup bilah navigasi bawah) */}
      <main className="flex-1 pb-24 md:pb-10">
        {screen === 'HOME' && (
          <HomeView
            progress={progress}
            onStartOrContinue={handleStartOrContinue}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onOpenSettings={() => setShowSettings(true)}
            onOpenTeacherRecap={() => setScreen('TEACHER_RECAP')}
            onPlayClick={triggerClick}
          />
        )}

        {screen === 'PRETEST' && (
          <AssessmentView
            mode="pretest"
            playerName={progress.playerName || 'Petualang'}
            onCompletePretest={handleCompletePretest}
            onCompletePosttest={handleCompletePosttest}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
          />
        )}

        {screen === 'MAP' && (
          <MapView
            progress={progress}
            onStartMission={(mission) => {
              setActiveMission(mission);
              setScreen('MISSION');
            }}
            onStartFinalMission={() => setScreen('FINAL_MISSION')}
            onGoToPosttest={() =>
              setScreen(progress.posttestDone ? 'CLOSING' : 'POSTTEST')
            }
            onPlayClick={triggerClick}
          />
        )}

        {screen === 'MISSION' && (
          <MissionView
            key={`mission-${activeMission.id}`}
            mode="regional"
            mission={activeMission}
            previousAttempts={progress.missionAttempts[activeMission.id] ?? 0}
            onRecordAttempt={handleRecordAttempt}
            onAwardFirstTryBestChoice={(key) =>
              handleAwardPointKey(key, CONFIG.POINTS_BEST_FIRST_TRY)
            }
            onMissionSuccess={handleMissionSuccess}
            onBackToMap={() => setScreen('MAP')}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
            onPlayCue={triggerCue}
          />
        )}

        {screen === 'MINIGAME' && (
          <MinigameView
            key={`minigame-${activeMission.id}`}
            mission={activeMission}
            onContinueToQuiz={() => setScreen('QUIZ')}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
          />
        )}

        {screen === 'QUIZ' && (
          <QuizView
            key={`quiz-${activeMission.id}`}
            mission={activeMission}
            collectedPieces={progress.collectedPieces}
            onAwardQuizCorrect={(key) =>
              handleAwardPointKey(key, CONFIG.POINTS_QUIZ_CORRECT)
            }
            onUnlockPiece={handleUnlockPiece}
            onGoToDiaryEntry={() => setScreen('DIARY_ENTRY')}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
            onPlayCue={triggerCue}
          />
        )}

        {screen === 'DIARY_ENTRY' && (
          <DiaryView
            mode="entry"
            mission={activeMission}
            progress={progress}
            onSaveReflection={handleSaveReflection}
            onBackToMap={() => setScreen('MAP')}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
          />
        )}

        {screen === 'FINAL_MISSION' && (
          <MissionView
            key="final-gerbang-garuda"
            mode="final"
            previousAttempts={progress.missionAttempts['gerbang-garuda'] ?? 0}
            onRecordAttempt={handleRecordAttempt}
            onAwardFirstTryBestChoice={(key) =>
              handleAwardPointKey(key, CONFIG.POINTS_BEST_FIRST_TRY)
            }
            onMissionSuccess={handleMissionSuccess}
            onBackToMap={() => setScreen('MAP')}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
            onPlayCue={triggerCue}
          />
        )}

        {screen === 'POSTTEST' && (
          <AssessmentView
            mode="posttest"
            playerName={progress.playerName || 'Petualang'}
            onCompletePretest={handleCompletePretest}
            onCompletePosttest={handleCompletePosttest}
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
          />
        )}

        {screen === 'CLOSING' && (
          <ClosingView
            progress={progress}
            onPlayAgain={handleResetProgress}
            onBackToMap={() => setScreen('MAP')}
            onOpenCredits={() => setShowCredits(true)}
            onPlayClick={triggerClick}
          />
        )}

        {screen === 'DIARY' && (
          <DiaryView
            mode="archive"
            progress={progress}
            onSaveReflection={handleSaveReflection}
            onBackToMap={() =>
              setScreen(progress.pretestDone ? 'MAP' : 'HOME')
            }
            onPlayClick={triggerClick}
            onPlaySuccess={triggerSuccess}
          />
        )}

        {screen === 'BADGES' && (
          <BadgesView
            progress={progress}
            onBack={() => setScreen(progress.pretestDone ? 'MAP' : 'HOME')}
            onPlayClick={triggerClick}
          />
        )}

        {screen === 'TEACHER_RECAP' && (
          <TeacherRecapView
            progress={progress}
            onBack={() => setScreen(progress.pretestDone ? 'MAP' : 'HOME')}
            onPlayClick={triggerClick}
          />
        )}
      </main>

      {/* Footer ringan pada desktop */}
      <footer className="hidden md:block border-t border-[#E7D8BF] bg-[#FFFDF8]/80 py-3 px-6 text-center text-xs text-[#5C4638]">
        Petualangan Lima Sila: Misi Nusantara Digital ·{' '}
        <button
          type="button"
          onClick={() => {
            triggerClick();
            setShowCredits(true);
          }}
          className="underline font-bold text-[#B5382C] hover:opacity-80"
        >
          Kredit &amp; Catatan Kurasi
        </button>
      </footer>

      {/* Modal */}
      <HowToPlayModal
        open={showHowToPlay}
        onClose={() => setShowHowToPlay(false)}
      />
      <SettingsModal
        open={showSettings}
        settings={progress.settings}
        onUpdateSettings={handleUpdateSettings}
        onResetProgress={handleResetProgress}
        onClose={() => setShowSettings(false)}
      />
      <CreditsModal open={showCredits} onClose={() => setShowCredits(false)} />
    </div>
  );
}
