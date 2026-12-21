'use client';

import { useState } from 'react';
import {
  drawImagemAcaoCard,
  getImagemAcaoMeta,
  type ImagemAcaoCard,
  type ImagemAcaoCategoryId,
} from '@/game';
import { useCountdown } from '@/lib/useCountdown';
import { useHideOnBackground } from '@/lib/useHideOnBackground';
import { usePersistedSnapshot } from '@/lib/usePersistedSnapshot';
import { useScrollTopOn } from '@/lib/useScrollTopOn';
import { useWakeLock } from '@/lib/useWakeLock';
import { playScoreChime, playVictoryFanfare } from '@/lib/sound';
import { RoomShell } from '@/components/games/RoomShell';
import { RoundTimer } from '@/components/games/RoundTimer';
import { CardStage } from './CardStage';
import { Scoreboard } from './Scoreboard';
import { SetupPanel } from './SetupPanel';
import { VictoryBanner } from './VictoryBanner';
import {
  ALL_CATEGORY_IDS,
  DEFAULT_TEAMS,
  type GamePhase,
  type RoundHistoryItem,
  type Team,
  type TurnStage,
} from './types';

const { categories } = getImagemAcaoMeta();

export function ImagemAcaoRoom() {
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [teams, setTeams] = useState<Team[]>(DEFAULT_TEAMS);
  const [targetScore, setTargetScore] = useState<number>(10);
  const [roundDuration, setRoundDuration] = useState<number>(60);
  const [selectedCategories, setSelectedCategories] =
    useState<ImagemAcaoCategoryId[]>(ALL_CATEGORY_IDS);

  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [roundNumber, setRoundNumber] = useState(1);
  const [turnStage, setTurnStage] = useState<TurnStage>('ready');
  const [turnCategoryOverride, setTurnCategoryOverride] = useState<
    'random' | ImagemAcaoCategoryId
  >('random');

  const [currentCard, setCurrentCard] = useState<ImagemAcaoCard | null>(null);
  const [wordVisible, setWordVisible] = useState(false);
  const [usedCardIds, setUsedCardIds] = useState<string[]>([]);

  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [history, setHistory] = useState<RoundHistoryItem[]>([]);
  const [winner, setWinner] = useState<Team | null>(null);

  const ready = usePersistedSnapshot(
    'imagem-e-acao',
    {
      phase, teams, targetScore, roundDuration, selectedCategories, currentTeamIndex, roundNumber,
      turnStage, turnCategoryOverride, currentCard, usedCardIds, timeLeft,
      soundEnabled, history, winner,
    },
    (saved) =>
      Array.isArray(saved.teams) &&
      saved.teams.length >= 2 &&
      Array.isArray(saved.selectedCategories) &&
      Array.isArray(saved.usedCardIds) &&
      Array.isArray(saved.history),
    (saved) => {
      // Palavra e cronômetro ficam de fora: a partida volta com a palavra oculta e o tempo pausado.
      setPhase(saved.phase);
      setTeams(saved.teams);
      setTargetScore(saved.targetScore);
      setRoundDuration(saved.roundDuration);
      setSelectedCategories(saved.selectedCategories);
      setCurrentTeamIndex(saved.currentTeamIndex);
      setRoundNumber(saved.roundNumber);
      setTurnStage(saved.turnStage);
      setTurnCategoryOverride(saved.turnCategoryOverride);
      setCurrentCard(saved.currentCard);
      setUsedCardIds(saved.usedCardIds);
      setTimeLeft(saved.timeLeft);
      setSoundEnabled(saved.soundEnabled);
      setHistory(saved.history);
      setWinner(saved.winner);
    },
  );

  useCountdown({
    active: timerRunning,
    timeLeft,
    soundEnabled,
    onChange: setTimeLeft,
    onExpire: () => {
      setTimerRunning(false);
      setTurnStage((stage) => (stage === 'card_drawn' ? 'time_up' : stage));
    },
  });
  useWakeLock(phase === 'playing');
  useHideOnBackground(() => setWordVisible(false));
  useScrollTopOn(`${phase}-${turnStage === 'ready'}`);

  function handleToggleCategory(id: ImagemAcaoCategoryId) {
    setSelectedCategories((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  }

  function resetMatchState(newTeams: Team[]) {
    setTeams(newTeams);
    setCurrentTeamIndex(0);
    setRoundNumber(1);
    setTurnStage('ready');
    setTurnCategoryOverride('random');
    setCurrentCard(null);
    setWordVisible(false);
    setTimeLeft(roundDuration);
    setTimerRunning(false);
    setHistory([]);
    setWinner(null);
  }

  function handleStartMatch() {
    const sanitizedTeams = teams.map((team, idx) => ({
      ...team,
      name: team.name.trim() || `Equipe ${idx + 1}`,
      score: 0,
    }));
    resetMatchState(sanitizedTeams);
    setPhase('playing');
  }

  function handlePlayAgain() {
    const resetTeams = teams.map((team) => ({ ...team, score: 0 }));
    resetMatchState(resetTeams);
    setPhase('playing');
  }

  function handleBackToSetup() {
    setTimerRunning(false);
    setPhase('setup');
  }

  function handleDrawCard() {
    const requestCategories =
      turnCategoryOverride !== 'random' && selectedCategories.includes(turnCategoryOverride)
        ? [turnCategoryOverride]
        : selectedCategories;

    const response = drawImagemAcaoCard({
      categories: requestCategories,
      excludeIds: usedCardIds,
    });

    setCurrentCard(response.card);
    setWordVisible(false);
    setTurnStage('card_drawn');
    setTimeLeft(roundDuration);
    setTimerRunning(false);

    setUsedCardIds((prev) =>
      response.deckReshuffled ? [response.card.id] : [...prev, response.card.id],
    );
  }

  function advanceTurn(scored: boolean) {
    const activeTeam = teams[currentTeamIndex];
    setTimerRunning(false);

    if (currentCard) {
      setHistory((prev) => [
        {
          id: `${Date.now()}-${roundNumber}`,
          roundNumber,
          teamName: activeTeam.name,
          word: currentCard.word,
          scored,
        },
        ...prev,
      ]);
    }

    if (scored) {
      const updatedTeams = teams.map((team, idx) =>
        idx === currentTeamIndex ? { ...team, score: team.score + 1 } : team,
      );
      setTeams(updatedTeams);

      const newLeader = updatedTeams[currentTeamIndex];
      if (newLeader.score >= targetScore) {
        setWinner(newLeader);
        setPhase('finished');
        if (soundEnabled) {
          playVictoryFanfare();
        }
        return;
      }

      if (soundEnabled) {
        playScoreChime();
      }
    }

    setCurrentTeamIndex((prev) => (prev + 1) % teams.length);
    setRoundNumber((prev) => prev + 1);
    setTurnStage('ready');
    setCurrentCard(null);
    setWordVisible(false);
    setTimeLeft(roundDuration);
  }

  function handleAdjustScore(teamId: string, delta: number) {
    setTeams((prev) => {
      const updated = prev.map((team) =>
        team.id === teamId ? { ...team, score: Math.max(0, team.score + delta) } : team,
      );
      const reachedGoal = updated.find((team) => team.score >= targetScore);
      if (reachedGoal) {
        setTimerRunning(false);
        setWinner(reachedGoal);
        setPhase('finished');
        if (soundEnabled) {
          playVictoryFanfare();
        }
      }
      return updated;
    });
  }

  function handleResetTimer() {
    setTimerRunning(false);
    setTimeLeft(roundDuration);
    if (turnStage === 'time_up') setTurnStage('card_drawn');
  }

  if (!ready) {
    return <div aria-busy="true" className="min-h-[70dvh]" />;
  }

  if (phase === 'setup') {
    return (
      <SetupPanel
        teams={teams}
        onTeamsChange={setTeams}
        targetScore={targetScore}
        onTargetScoreChange={setTargetScore}
        roundDuration={roundDuration}
        onRoundDurationChange={setRoundDuration}
        categories={categories}
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
        onStartMatch={handleStartMatch}
      />
    );
  }

  if (phase === 'finished' && winner) {
    return (
      <VictoryBanner
        winner={winner}
        teams={teams}
        totalRounds={history.length}
        onPlayAgain={handlePlayAgain}
        onOpenSetup={handleBackToSetup}
      />
    );
  }

  const activeTeam = teams[currentTeamIndex] ?? teams[0];

  const card = turnStage === 'ready' ? null : currentCard;

  return (
    <RoomShell
      status={`Rodada ${roundNumber}`}
      confirmMessage="Sair da partida? O placar volta a zero quando outra começar."
      onOpenSetup={handleBackToSetup}
    >
      {card && (
        <RoundTimer
          timeLeft={timeLeft}
          totalDuration={roundDuration}
          isRunning={timerRunning}
          soundEnabled={soundEnabled}
          onToggleRun={() => setTimerRunning((prev) => !prev)}
          onReset={handleResetTimer}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
        />
      )}

      <CardStage
        team={activeTeam}
        card={card}
        wordVisible={wordVisible}
        categories={categories.filter((cat) => selectedCategories.includes(cat.id))}
        turnCategory={turnCategoryOverride}
        onTurnCategoryChange={setTurnCategoryOverride}
        canStartTimer={!timerRunning && turnStage === 'card_drawn'}
        onStartTimer={() => setTimerRunning(true)}
        onDrawCard={handleDrawCard}
        onToggleWord={() => setWordVisible((prev) => !prev)}
        onScored={() => advanceTurn(true)}
        onMissed={() => advanceTurn(false)}
      />

      <Scoreboard
        teams={teams}
        currentTeamIndex={currentTeamIndex}
        targetScore={targetScore}
        onAdjustScore={handleAdjustScore}
      />

      {history.length > 0 && (
        <details>
          <summary className="flex min-h-11 items-center text-base font-semibold">
            Palavras já jogadas ({history.length})
          </summary>
          <ul className="divide-y divide-surface">
            {history.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-4 py-2.5">
                <span className="text-base">
                  {item.word}
                  <span className="block text-sm text-muted">{item.teamName}</span>
                </span>
                <span className={`text-sm ${item.scored ? 'text-accent' : 'text-muted'}`}>
                  {item.scored ? 'Acertou' : 'Não acertou'}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </RoomShell>
  );
}
