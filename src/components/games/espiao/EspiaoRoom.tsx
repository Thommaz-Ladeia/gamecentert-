'use client';

import { useState } from 'react';
import {
  getEspiaoMeta,
  startEspiaoRound,
  type EspiaoStartRoundResponse,
  type EspiaoThemeId,
} from '@/game';
import { useCountdown } from '@/lib/useCountdown';
import { useHideOnBackground } from '@/lib/useHideOnBackground';
import { usePersistedSnapshot } from '@/lib/usePersistedSnapshot';
import { useScrollTopOn } from '@/lib/useScrollTopOn';
import { useWakeLock } from '@/lib/useWakeLock';
import { ResultStage } from '@/components/games/ResultStage';
import { RevealStage } from '@/components/games/RevealStage';
import { RoomShell } from '@/components/games/RoomShell';
import { DiscussionStage } from './DiscussionStage';
import { SetupPanel } from './SetupPanel';
import {
  ALL_THEME_IDS,
  DEFAULT_PLAYERS,
  type EspiaoOutcome,
  type EspiaoPhase,
} from './types';

const { themes } = getEspiaoMeta();

const OUTCOME_TITLES: Record<EspiaoOutcome, string> = {
  group_won: 'O grupo encontrou o espião!',
  spy_won: 'O espião venceu!',
  revealed: 'Cartas na mesa',
};

export function EspiaoRoom() {
  const [phase, setPhase] = useState<EspiaoPhase>('setup');
  const [players, setPlayers] = useState<string[]>(DEFAULT_PLAYERS);
  const [spyCount, setSpyCount] = useState<number>(1);
  const [roundDuration, setRoundDuration] = useState<number>(300);
  const [assignRoles, setAssignRoles] = useState<boolean>(true);
  const [selectedThemes, setSelectedThemes] = useState<EspiaoThemeId[]>(ALL_THEME_IDS);

  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [usedLocationIds, setUsedLocationIds] = useState<string[]>([]);
  const [roundData, setRoundData] = useState<EspiaoStartRoundResponse | null>(null);
  const [revealIndex, setRevealIndex] = useState<number>(0);
  const [cardVisible, setCardVisible] = useState<boolean>(false);
  const [crossedLocations, setCrossedLocations] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<EspiaoOutcome>('revealed');

  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const ready = usePersistedSnapshot(
    'espiao',
    {
      phase, players, spyCount, roundDuration, assignRoles, selectedThemes, roundNumber,
      usedLocationIds, roundData, revealIndex, crossedLocations, outcome, timeLeft, soundEnabled,
    },
    (saved) =>
      Array.isArray(saved.players) &&
      saved.players.length >= 3 &&
      Array.isArray(saved.selectedThemes) &&
      Array.isArray(saved.usedLocationIds) &&
      Array.isArray(saved.crossedLocations) &&
      (saved.phase === 'setup' || Array.isArray(saved.roundData?.assignments)),
    (saved) => {
      // Carta e cronômetro ficam de fora: a partida volta com a carta oculta e o tempo pausado.
      setPhase(saved.phase);
      setPlayers(saved.players);
      setSpyCount(saved.spyCount);
      setRoundDuration(saved.roundDuration);
      setAssignRoles(saved.assignRoles);
      setSelectedThemes(saved.selectedThemes);
      setRoundNumber(saved.roundNumber);
      setUsedLocationIds(saved.usedLocationIds);
      setRoundData(saved.roundData);
      setRevealIndex(saved.revealIndex);
      setCrossedLocations(saved.crossedLocations);
      setOutcome(saved.outcome);
      setTimeLeft(saved.timeLeft);
      setSoundEnabled(saved.soundEnabled);
    },
  );

  useCountdown({
    active: timerRunning && phase === 'discussion',
    timeLeft,
    soundEnabled,
    onChange: setTimeLeft,
    onExpire: () => setTimerRunning(false),
  });
  useWakeLock(phase === 'reveal' || phase === 'discussion');
  useHideOnBackground(() => setCardVisible(false));
  useScrollTopOn(phase);

  function handleToggleTheme(id: EspiaoThemeId) {
    setSelectedThemes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function launchRound(incrementRound: boolean) {
    const sanitizedPlayers = players.map(
      (name, idx) => name.trim() || `Jogador ${idx + 1}`,
    );
    setPlayers(sanitizedPlayers);

    const data = startEspiaoRound({
      playerNames: sanitizedPlayers,
      spyCount,
      themes: selectedThemes,
      excludeLocationIds: usedLocationIds,
      assignRoles,
    });

    setRoundData(data);
    setUsedLocationIds((prev) =>
      data.deckReshuffled ? [data.location.id] : [...prev, data.location.id],
    );
    if (incrementRound) {
      setRoundNumber((prev) => prev + 1);
    } else {
      setRoundNumber(1);
    }
    setRevealIndex(0);
    setCardVisible(false);
    setCrossedLocations([]);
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
    setPhase('discussion');
    setTimerRunning(true);
  }

  function handleToggleCrossedLocation(locationName: string) {
    setCrossedLocations((prev) =>
      prev.includes(locationName)
        ? prev.filter((name) => name !== locationName)
        : [...prev, locationName],
    );
  }

  function handleFinishRound(selectedOutcome: EspiaoOutcome) {
    setTimerRunning(false);
    setOutcome(selectedOutcome);
    setPhase('result');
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
        spyCount={spyCount}
        onSpyCountChange={setSpyCount}
        roundDuration={roundDuration}
        onRoundDurationChange={setRoundDuration}
        assignRoles={assignRoles}
        onAssignRolesChange={setAssignRoles}
        themes={themes}
        selectedThemes={selectedThemes}
        onToggleTheme={handleToggleTheme}
        onStartRound={() => launchRound(false)}
      />
    );
  }

  if (!roundData) return null;

  const spies = roundData.assignments.filter((player) => player.isSpy);

  return (
    <RoomShell
      status={`Rodada ${roundNumber}`}
      confirmMessage={phase === 'result' ? null : 'Sair desta rodada e voltar à configuração?'}
      onOpenSetup={handleBackToSetup}
    >
      {phase === 'reveal' && (
        <RevealStage
          cards={roundData.assignments.map((player) =>
            player.isSpy
              ? {
                  playerName: player.playerName,
                  label: 'Sua carta',
                  title: 'Você é o espião',
                  detail: null,
                  hint: 'Disfarce, preste atenção nas perguntas e descubra em que local todos estão.',
                }
              : {
                  playerName: player.playerName,
                  label: 'O local é',
                  title: player.locationName ?? '',
                  detail: player.role && `Seu papel: ${player.role}`,
                  hint: 'Mostre que conhece o local, mas sem entregar o nome dele ao espião.',
                },
          )}
          currentIndex={revealIndex}
          cardVisible={cardVisible}
          startLabel="Ocultar e começar"
          onRevealCard={() => setCardVisible(true)}
          onNextPlayer={handleNextReveal}
        />
      )}

      {phase === 'discussion' && (
        <DiscussionStage
          firstAskerName={roundData.firstAskerName}
          possibleLocations={roundData.possibleLocations}
          crossedLocations={crossedLocations}
          onToggleCrossedLocation={handleToggleCrossedLocation}
          onClearCrossedLocations={() => setCrossedLocations([])}
          timer={{
            timeLeft,
            totalDuration: roundDuration,
            isRunning: timerRunning,
            soundEnabled,
            onToggleRun: () => setTimerRunning((prev) => !prev),
            onReset: handleResetTimer,
            onToggleSound: () => setSoundEnabled((prev) => !prev),
          }}
          onFinishRound={handleFinishRound}
        />
      )}

      {phase === 'result' && (
        <ResultStage
          title={OUTCOME_TITLES[outcome]}
          facts={[
            { label: 'Local secreto', value: roundData.location.name },
            {
              label: spies.length === 1 ? 'Espião' : 'Espiões',
              value: spies.map((spy) => spy.playerName).join(', '),
            },
          ]}
          players={roundData.assignments.map((player) => ({
            name: player.playerName,
            role: player.isSpy ? 'Espião' : (player.role ?? 'Sabia o local'),
            highlight: player.isSpy,
          }))}
          onPlayAgain={() => launchRound(true)}
          onOpenSetup={handleBackToSetup}
        />
      )}
    </RoomShell>
  );
}
