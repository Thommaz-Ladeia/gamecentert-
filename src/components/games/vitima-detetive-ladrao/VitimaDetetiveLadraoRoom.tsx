'use client';

import { useState } from 'react';
import { startVdlRound, type VdlRole, type VdlStartRoundResponse } from '@/game';
import { playScoreChime, playVictoryFanfare } from '@/lib/sound';
import { useCountdown } from '@/lib/useCountdown';
import { useHideOnBackground } from '@/lib/useHideOnBackground';
import { usePersistedSnapshot } from '@/lib/usePersistedSnapshot';
import { useScrollTopOn } from '@/lib/useScrollTopOn';
import { useWakeLock } from '@/lib/useWakeLock';
import { ResultStage } from '@/components/games/ResultStage';
import { RevealStage } from '@/components/games/RevealStage';
import { RoomShell } from '@/components/games/RoomShell';
import { PlayingStage } from './PlayingStage';
import { SetupPanel } from './SetupPanel';
import { DEFAULT_PLAYERS, type VdlOutcome, type VdlPhase } from './types';

const OUTCOME_TITLES: Record<VdlOutcome, string> = {
  detective_won: 'O detetive venceu!',
  thief_won: 'O ladrão venceu!',
  revealed: 'Papéis revelados',
};

const CARD_TITLES: Record<VdlRole, string> = {
  detetive: 'Você é detetive',
  ladrao: 'Você é ladrão',
  vitima: 'Você é vítima',
};

export function VitimaDetetiveLadraoRoom() {
  const [phase, setPhase] = useState<VdlPhase>('setup');
  const [players, setPlayers] = useState<string[]>(DEFAULT_PLAYERS);
  const [detectiveCount, setDetectiveCount] = useState<number>(1);
  const [thiefCount, setThiefCount] = useState<number>(1);
  const [roundDuration, setRoundDuration] = useState<number>(300);

  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [roundData, setRoundData] = useState<VdlStartRoundResponse | null>(null);
  const [revealIndex, setRevealIndex] = useState<number>(0);
  const [cardVisible, setCardVisible] = useState<boolean>(false);

  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [caughtIndices, setCaughtIndices] = useState<number[]>([]);
  const [wrongAccusations, setWrongAccusations] = useState<number>(0);
  const [falseAlarmIndex, setFalseAlarmIndex] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<VdlOutcome>('revealed');

  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const ready = usePersistedSnapshot(
    'vitima-detetive-ladrao',
    {
      phase, players, detectiveCount, thiefCount, roundDuration, roundNumber, roundData,
      revealIndex, eliminatedIndices, caughtIndices, wrongAccusations, outcome, timeLeft,
      soundEnabled,
    },
    (saved) =>
      Array.isArray(saved.players) &&
      saved.players.length >= 3 &&
      Array.isArray(saved.eliminatedIndices) &&
      Array.isArray(saved.caughtIndices) &&
      (saved.phase === 'setup' || Array.isArray(saved.roundData?.assignments)),
    (saved) => {
      // Carta e cronômetro ficam de fora: a partida volta com o papel oculto e o tempo pausado.
      setPhase(saved.phase);
      setPlayers(saved.players);
      setDetectiveCount(saved.detectiveCount);
      setThiefCount(saved.thiefCount);
      setRoundDuration(saved.roundDuration);
      setRoundNumber(saved.roundNumber);
      setRoundData(saved.roundData);
      setRevealIndex(saved.revealIndex);
      setEliminatedIndices(saved.eliminatedIndices);
      setCaughtIndices(saved.caughtIndices);
      setWrongAccusations(saved.wrongAccusations);
      setOutcome(saved.outcome);
      setTimeLeft(saved.timeLeft);
      setSoundEnabled(saved.soundEnabled);
    },
  );

  useCountdown({
    active: timerRunning && phase === 'playing' && roundDuration > 0,
    timeLeft,
    soundEnabled,
    onChange: setTimeLeft,
    onExpire: () => setTimerRunning(false),
  });
  useWakeLock(phase === 'reveal' || phase === 'playing');
  useHideOnBackground(() => setCardVisible(false));
  useScrollTopOn(phase);

  function launchRound(incrementRound: boolean) {
    const sanitizedPlayers = players.map(
      (name, idx) => name.trim() || `Jogador ${idx + 1}`,
    );
    setPlayers(sanitizedPlayers);

    const data = startVdlRound({
      playerNames: sanitizedPlayers,
      detectiveCount,
      thiefCount,
    });

    setRoundData(data);
    if (incrementRound) {
      setRoundNumber((prev) => prev + 1);
    } else {
      setRoundNumber(1);
    }

    setRevealIndex(0);
    setCardVisible(false);
    setEliminatedIndices([]);
    setCaughtIndices([]);
    setWrongAccusations(0);
    setFalseAlarmIndex(null);
    setTimeLeft(roundDuration);
    setTimerRunning(false);
    setPhase('reveal');
  }

  function handleNextReveal() {
    if (!roundData) return;
    if (revealIndex + 1 < roundData.assignments.length) {
      setRevealIndex((prev) => prev + 1);
      setCardVisible(false);
      return;
    }
    setPhase('playing');
    if (roundDuration > 0) {
      setTimerRunning(true);
    }
  }

  function handleToggleEliminated(playerIndex: number) {
    setEliminatedIndices((prev) =>
      prev.includes(playerIndex)
        ? prev.filter((idx) => idx !== playerIndex)
        : [...prev, playerIndex],
    );
  }

  function handleAccusePlayer(playerIndex: number) {
    if (!roundData) return;
    const target = roundData.assignments.find((p) => p.playerIndex === playerIndex);
    if (!target) return;

    if (target.role === 'ladrao') {
      const nextCaught = caughtIndices.includes(playerIndex)
        ? caughtIndices
        : [...caughtIndices, playerIndex];
      setCaughtIndices(nextCaught);
      setFalseAlarmIndex(null);

      if (nextCaught.length >= roundData.thiefCount) {
        setTimerRunning(false);
        setOutcome('detective_won');
        setPhase('result');
        if (soundEnabled) {
          playVictoryFanfare();
        }
        return;
      }

      if (soundEnabled) {
        playScoreChime();
      }
      return;
    }

    setWrongAccusations((prev) => prev + 1);
    setFalseAlarmIndex(playerIndex);
  }

  function handleFinishRound(selectedOutcome: VdlOutcome) {
    setTimerRunning(false);
    setOutcome(selectedOutcome);
    setPhase('result');
    if (selectedOutcome === 'detective_won' && soundEnabled) {
      playVictoryFanfare();
    }
  }

  function handleBackToSetup() {
    setTimerRunning(false);
    setPhase('setup');
  }

  function handleResetTimer() {
    setTimerRunning(false);
    setTimeLeft(roundDuration);
  }

  if (!ready) {
    return <div aria-busy="true" className="min-h-[70dvh]" />;
  }

  if (phase === 'setup') {
    return (
      <SetupPanel
        players={players}
        onPlayersChange={setPlayers}
        detectiveCount={detectiveCount}
        onDetectiveCountChange={setDetectiveCount}
        thiefCount={thiefCount}
        onThiefCountChange={setThiefCount}
        roundDuration={roundDuration}
        onRoundDurationChange={setRoundDuration}
        onStartRound={() => launchRound(false)}
      />
    );
  }

  if (!roundData) return null;

  const namesOf = (role: VdlRole) =>
    roundData.assignments
      .filter((player) => player.role === role)
      .map((player) => player.playerName)
      .join(', ');

  return (
    <RoomShell
      status={`Rodada ${roundNumber}`}
      confirmMessage={phase === 'result' ? null : 'Sair desta rodada e voltar à configuração?'}
      onOpenSetup={handleBackToSetup}
    >
      {phase === 'reveal' && (
        <RevealStage
          cards={roundData.assignments.map((player) => ({
            playerName: player.playerName,
            label: 'Seu papel',
            title: CARD_TITLES[player.role],
            detail: null,
            hint: player.objective,
          }))}
          currentIndex={revealIndex}
          cardVisible={cardVisible}
          startLabel="Ocultar e começar"
          onRevealCard={() => setCardVisible(true)}
          onNextPlayer={handleNextReveal}
        />
      )}

      {phase === 'playing' && (
        <PlayingStage
          assignments={roundData.assignments}
          eliminatedIndices={eliminatedIndices}
          caughtIndices={caughtIndices}
          wrongAccusations={wrongAccusations}
          falseAlarmIndex={falseAlarmIndex}
          timer={
            roundDuration > 0
              ? {
                  timeLeft,
                  totalDuration: roundDuration,
                  isRunning: timerRunning,
                  soundEnabled,
                  onToggleRun: () => setTimerRunning((prev) => !prev),
                  onReset: handleResetTimer,
                  onToggleSound: () => setSoundEnabled((prev) => !prev),
                }
              : null
          }
          onToggleEliminated={handleToggleEliminated}
          onAccusePlayer={handleAccusePlayer}
          onFinishRound={handleFinishRound}
        />
      )}

      {phase === 'result' && (
        <ResultStage
          title={OUTCOME_TITLES[outcome]}
          facts={[
            { label: roundData.detectiveCount === 1 ? 'Detetive' : 'Detetives', value: namesOf('detetive') },
            { label: roundData.thiefCount === 1 ? 'Ladrão' : 'Ladrões', value: namesOf('ladrao') },
          ]}
          players={roundData.assignments.map((player) => ({
            name: player.playerName,
            role: player.roleLabel,
            note: caughtIndices.includes(player.playerIndex)
              ? 'Foi preso'
              : eliminatedIndices.includes(player.playerIndex)
                ? 'Caiu'
                : undefined,
            highlight: player.role === 'ladrao',
          }))}
          onPlayAgain={() => launchRound(true)}
          onOpenSetup={handleBackToSetup}
        />
      )}
    </RoomShell>
  );
}
