import { useEffect, useMemo, useState } from 'react';
import { BUILTIN_PASSAGES } from './data/passages';
import type { Passage, Question, StudentProgress } from './types/curriculum';
import {
  createInitialProgress,
  evaluateNewlyEarnedBadges,
  loadProgress,
  saveProgress,
  touchDailyStreak,
} from './utils/storage';
import { playSound } from './utils/sound';
import { HeaderBar, type AppTab } from './components/HeaderBar';
import { WeeklyBoard } from './components/WeeklyBoard';
import { MissionPlayer } from './components/MissionPlayer';
import { StrategyDojo } from './components/StrategyDojo';
import { MistakeVault } from './components/MistakeVault';
import { AiStudio } from './components/AiStudio';
import { ParentCorner } from './components/ParentCorner';
import type { SolvedQuestionSummary } from './components/CaseReport';

export function App() {
  const [progress, setProgress] = useState<StudentProgress>(() =>
    touchDailyStreak(loadProgress()),
  );
  const [activeTab, setActiveTab] = useState<AppTab>('weekly');
  const [activeMission, setActiveMission] = useState<{
    passage: Passage;
    initialQuestionIndex: number;
  } | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const allPassages = useMemo(
    () => [...BUILTIN_PASSAGES, ...progress.customPassages],
    [progress.customPassages],
  );

  const handleSound = (
    effect: 'clue' | 'correct' | 'tryAgain' | 'fanfare' | 'click',
  ) => {
    playSound(effect, progress.preferences.soundMuted);
  };

  const handleUpdatePreferences = (
    patch: Partial<StudentProgress['preferences']>,
  ) => {
    setProgress((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  };

  const handleStartPassage = (passage: Passage, initialQuestionIndex = 0) => {
    handleSound('click');
    setActiveMission({ passage, initialQuestionIndex });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordPredictionBonus = () => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + 10,
      coins: prev.coins + 3,
    }));
  };

  const handleRecordSharpEyesBadge = () => {
    setProgress((prev) => {
      if (prev.unlockedBadges.includes('sharp-eyes')) return prev;
      return {
        ...prev,
        xp: prev.xp + 15,
        unlockedBadges: [...prev.unlockedBadges, 'sharp-eyes'],
      };
    });
  };

  const handleRecordQuestionResult = (
    passage: Passage,
    question: Question,
    hadWrongAttempt: boolean,
  ) => {
    setProgress((prev) => {
      const prevSkill = prev.skillStats[question.skill];
      const nextSkillStats = {
        ...prev.skillStats,
        [question.skill]: {
          correct: prevSkill.correct + (hadWrongAttempt ? 0 : 1),
          total: prevSkill.total + 1,
        },
      };

      const vault = [...prev.mistakeVault];
      const existingIdx = vault.findIndex(
        (m) => m.passageId === passage.id && m.questionId === question.id,
      );

      let bonusXp = 0;
      if (hadWrongAttempt) {
        if (existingIdx >= 0) {
          vault[existingIdx] = {
            ...vault[existingIdx],
            wrongCount: vault[existingIdx].wrongCount + 1,
            lastAttemptAt: new Date().toISOString(),
            redeemed: false,
          };
        } else {
          vault.unshift({
            id: `${passage.id}:${question.id}`,
            passageId: passage.id,
            passageTitle: passage.title,
            questionId: question.id,
            skill: question.skill,
            skillLabel: question.skillLabel,
            wrongCount: 1,
            lastAttemptAt: new Date().toISOString(),
            redeemed: false,
          });
        }
      } else if (existingIdx >= 0 && !vault[existingIdx].redeemed) {
        vault[existingIdx] = {
          ...vault[existingIdx],
          redeemed: true,
          lastAttemptAt: new Date().toISOString(),
        };
        bonusXp = 20;
      }

      const next: StudentProgress = {
        ...prev,
        xp: prev.xp + bonusXp,
        skillStats: nextSkillStats,
        mistakeVault: vault,
      };
      next.unlockedBadges = evaluateNewlyEarnedBadges(next, allPassages);
      return next;
    });
  };

  const handleCompleteMission = (
    passage: Passage,
    results: SolvedQuestionSummary[],
  ) => {
    const totalStars = results.reduce((sum, r) => sum + r.starsEarned, 0);
    const maxStars = passage.questions.length * 3;
    const xpEarned = 30 + totalStars * 6;
    const coinsEarned = 8 + Math.round(totalStars / 2);

    let newlyUnlockedBadges: string[] = [];

    setProgress((prev) => {
      const prevComp = prev.completions[passage.id];
      const nextCompletions = {
        ...prev.completions,
        [passage.id]: {
          passageId: passage.id,
          bestStars: prevComp ? Math.max(prevComp.bestStars, totalStars) : totalStars,
          maxStars,
          completedAt: new Date().toISOString(),
          attempts: (prevComp?.attempts || 0) + 1,
        },
      };

      const nextStoryCards = prev.unlockedStoryCards.includes(passage.id)
        ? prev.unlockedStoryCards
        : [...prev.unlockedStoryCards, passage.id];

      const draft: StudentProgress = {
        ...prev,
        xp: prev.xp + xpEarned,
        coins: prev.coins + coinsEarned,
        completions: nextCompletions,
        unlockedStoryCards: nextStoryCards,
      };

      const evaluatedBadges = evaluateNewlyEarnedBadges(draft, allPassages);
      newlyUnlockedBadges = evaluatedBadges.filter(
        (b) => !prev.unlockedBadges.includes(b),
      );
      draft.unlockedBadges = evaluatedBadges;
      return draft;
    });

    return { xpEarned, coinsEarned, newlyUnlockedBadges };
  };

  const handleCompleteDrill = (drillId: string) => {
    setProgress((prev) => {
      if (prev.completedDrills.includes(drillId)) return prev;
      const next: StudentProgress = {
        ...prev,
        xp: prev.xp + 15,
        coins: prev.coins + 5,
        completedDrills: [...prev.completedDrills, drillId],
      };
      next.unlockedBadges = evaluateNewlyEarnedBadges(next, allPassages);
      return next;
    });
  };

  const handlePassageCreated = (passage: Passage) => {
    setProgress((prev) => {
      const next: StudentProgress = {
        ...prev,
        xp: prev.xp + 20,
        coins: prev.coins + 8,
        customPassages: [...prev.customPassages, passage],
      };
      next.unlockedBadges = evaluateNewlyEarnedBadges(next, [
        ...allPassages,
        passage,
      ]);
      return next;
    });
  };

  const currentMissionIdx = activeMission
    ? allPassages.findIndex((p) => p.id === activeMission.passage.id)
    : -1;
  const nextPassage =
    currentMissionIdx >= 0 && currentMissionIdx + 1 < allPassages.length
      ? allPassages[currentMissionIdx + 1]
      : null;

  return (
    <div className="app-shell">
      <HeaderBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          handleSound('click');
          setActiveMission(null);
          setActiveTab(tab);
        }}
        progress={progress}
        onToggleSound={() =>
          handleUpdatePreferences({ soundMuted: !progress.preferences.soundMuted })
        }
      />

      <main className="main-container">
        {activeMission ? (
          <MissionPlayer
            key={activeMission.passage.id + ':' + activeMission.initialQuestionIndex}
            passage={activeMission.passage}
            initialQuestionIndex={activeMission.initialQuestionIndex}
            progress={progress}
            hasNextPassage={Boolean(nextPassage)}
            onUpdatePreferences={handleUpdatePreferences}
            onRecordPredictionBonus={handleRecordPredictionBonus}
            onRecordSharpEyesBadge={handleRecordSharpEyesBadge}
            onRecordQuestionResult={handleRecordQuestionResult}
            onCompleteMission={handleCompleteMission}
            onNextPassage={() => {
              if (nextPassage) handleStartPassage(nextPassage, 0);
            }}
            onExit={() => setActiveMission(null)}
            onSound={handleSound}
          />
        ) : activeTab === 'weekly' ? (
          <WeeklyBoard
            passages={allPassages}
            progress={progress}
            onStartPassage={(p) => handleStartPassage(p, 0)}
            onOpenStudio={() => setActiveTab('studio')}
            onOpenDojo={() => setActiveTab('dojo')}
          />
        ) : activeTab === 'dojo' ? (
          <StrategyDojo
            completedDrills={progress.completedDrills}
            onCompleteDrill={handleCompleteDrill}
            onSound={handleSound}
          />
        ) : activeTab === 'vault' ? (
          <MistakeVault
            mistakes={progress.mistakeVault}
            passages={allPassages}
            onRetryMistake={(p, qIdx) => handleStartPassage(p, qIdx)}
          />
        ) : activeTab === 'studio' ? (
          <AiStudio
            nextWeekNumber={allPassages.length + 1}
            customGeminiKey={progress.preferences.customGeminiKey}
            onPassageCreated={handlePassageCreated}
            onLaunchPassage={(p) => handleStartPassage(p, 0)}
          />
        ) : (
          <ParentCorner
            progress={progress}
            onUpdateDetectiveName={(name) =>
              setProgress((prev) => ({ ...prev, detectiveName: name }))
            }
            onSaveCustomGeminiKey={(key) =>
              handleUpdatePreferences({ customGeminiKey: key })
            }
            onImportProgress={(jsonText) => {
              try {
                const parsed = JSON.parse(jsonText) as Partial<StudentProgress>;
                if (!parsed || typeof parsed.xp !== 'number') return false;
                const base = createInitialProgress();
                setProgress({
                  ...base,
                  ...parsed,
                  skillStats: { ...base.skillStats, ...(parsed.skillStats || {}) },
                  preferences: { ...base.preferences, ...(parsed.preferences || {}) },
                });
                return true;
              } catch {
                return false;
              }
            }}
            onResetProgress={() => setProgress(createInitialProgress())}
          />
        )}
      </main>
    </div>
  );
}

export default App;
