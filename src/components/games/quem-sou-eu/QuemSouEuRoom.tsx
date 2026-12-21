'use client';

import { useEffect, useRef, useState } from 'react';
import {
  drawQuemSouEuCard,
  getQuemSouEuCategories,
  type QuemSouEuCard,
  type QuemSouEuCategoryId,
} from '@/game';
import { useCountdown } from '@/lib/useCountdown';
import { usePersistedSnapshot } from '@/lib/usePersistedSnapshot';
import { useScrollTopOn } from '@/lib/useScrollTopOn';
import { requestTiltPermission, useTilt } from '@/lib/useTilt';
import { useWakeLock } from '@/lib/useWakeLock';
import { playCountdownTick, playScoreChime, playVictoryFanfare } from '@/lib/sound';
import { ActionBar, Button } from '@/components/ui';
import { ResultStage } from '@/components/games/ResultStage';
import { RoomShell } from '@/components/games/RoomShell';
import { GuessStage, type Flash } from './GuessStage';
import { ReviewStage } from './ReviewStage';
import { SetupPanel } from './SetupPanel';
import {
  ALL_CATEGORY_IDS,
  DEFAULT_TEAMS,
  type GamePhase,
  type Team,
  type TurnResult,
  type TurnStage,
} from './types';

const categories = getQuemSouEuCategories();
const FLASH_MS = 700;

export function QuemSouEuRoom() {
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [teams, setTeams] = useState<Team[]>(DEFAULT_TEAMS);
  const [roundDuration, setRoundDuration] = useState(60);
  const [rounds, setRounds] = useState(2);
  const [selectedCategories, setSelectedCategories] = useState<QuemSouEuCategoryId[]>(ALL_CATEGORY_IDS);

  const [turnIndex, setTurnIndex] = useState(0);
  const [turnStage, setTurnStage] = useState<TurnStage>('ready');
  const [turnResults, setTurnResults] = useState<TurnResult[]>([]);
  const [usedCardIds, setUsedCardIds] = useState<string[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [currentCard, setCurrentCard] = useState<QuemSouEuCard | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [flash, setFlash] = useState<Flash>(null);
  const [tiltEnabled, setTiltEnabled] = useState(false);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ready = usePersistedSnapshot(
    'quem-sou-eu',
    {
      phase, teams, roundDuration, rounds, selectedCategories, turnIndex, turnStage, turnResults,
      usedCardIds, soundEnabled,
    },
    (saved) =>
      Array.isArray(saved.teams) &&
      saved.teams.length >= 2 &&
      Array.isArray(saved.selectedCategories) &&
      Array.isArray(saved.turnResults) &&
      Array.isArray(saved.usedCardIds),
    (saved) => {
      setPhase(saved.phase);
      setTeams(saved.teams);
      setRoundDuration(saved.roundDuration);
      setRounds(saved.rounds);
      setSelectedCategories(saved.selectedCategories);
      setTurnIndex(saved.turnIndex);
      // Uma vez interrompida no meio, a vez vai direto para a conferência.
      setTurnStage(saved.turnStage === 'countdown' || saved.turnStage === 'guessing' ? 'review' : saved.turnStage);
      setTurnResults(saved.turnResults);
      setUsedCardIds(saved.usedCardIds);
      setSoundEnabled(saved.soundEnabled);
    },
  );

  const guessing = turnStage === 'guessing';
  const totalTurns = rounds * teams.length;
  const activeTeamIndex = turnIndex % teams.length;
  const activeTeam = teams[activeTeamIndex] ?? teams[0];

  useWakeLock(phase === 'playing');
  useScrollTopOn(`${phase}-${turnStage}`);

  useCountdown({
    active: guessing,
    timeLeft,
    soundEnabled,
    onChange: setTimeLeft,
    onExpire: finishTurn,
  });

  useTilt({
    active: guessing && tiltEnabled,
    onDown: () => answer(true),
    onUp: () => answer(false),
  });

  // Contagem de 3 segundos para dar tempo de pôr o celular na testa.
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      drawNext();
      setTurnStage('guessing');
      return;
    }
    if (soundEnabled) playCountdownTick();
    const timer = setTimeout(() => setCountdown((value) => (value === null ? null : value - 1)), 1000);
    return () => clearTimeout(timer);
    // drawNext lê o estado atual a cada chamada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown]);

  useEffect(() => () => {
    if (flashTimer.current) clearTimeout(flashTimer.current);
  }, []);

  function drawNext() {
    const response = drawQuemSouEuCard({ categories: selectedCategories, excludeIds: usedCardIds });
    setCurrentCard(response.card);
    setUsedCardIds((prev) => (response.deckReshuffled ? [response.card.id] : [...prev, response.card.id]));
  }

  function answer(correct: boolean) {
    if (!guessing || flash || !currentCard) return;
    setTurnResults((prev) => [...prev, { card: currentCard, correct }]);
    if (correct && soundEnabled) playScoreChime();
    if ('vibrate' in navigator) navigator.vibrate(correct ? 60 : [30, 40, 30]);
    setFlash(correct ? 'correct' : 'skip');
    flashTimer.current = setTimeout(() => {
      setFlash(null);
      drawNext();
    }, FLASH_MS);
  }

  function finishTurn() {
    if (flashTimer.current) clearTimeout(flashTimer.current);
    setFlash(null);
    setCountdown(null);
    setCurrentCard(null);
    setTurnStage('review');
  }

  async function handleStartTurn() {
    // A permissão do sensor precisa ser pedida dentro do toque.
    setTiltEnabled(await requestTiltPermission());
    setTurnResults([]);
    setTimeLeft(roundDuration);
    setTurnStage('countdown');
    setCountdown(3);
  }

  function handleStopTurn() {
    if (window.confirm('Encerrar esta vez agora?')) finishTurn();
  }

  function handleToggleResult(index: number) {
    setTurnResults((prev) => prev.map((r, i) => (i === index ? { ...r, correct: !r.correct } : r)));
  }

  function handleConfirmTurn() {
    const hits = turnResults.filter((result) => result.correct).length;
    const updated = teams.map((team, index) =>
      index === activeTeamIndex ? { ...team, score: team.score + hits } : team,
    );
    setTeams(updated);
    setTurnResults([]);
    setTurnStage('ready');
    if (turnIndex + 1 >= totalTurns) {
      setPhase('finished');
      if (soundEnabled) playVictoryFanfare();
    } else {
      setTurnIndex(turnIndex + 1);
    }
  }

  function startMatch(baseTeams: Team[]) {
    setTeams(baseTeams.map((team, index) => ({ ...team, name: team.name.trim() || `Equipe ${index + 1}`, score: 0 })));
    setTurnIndex(0);
    setTurnStage('ready');
    setTurnResults([]);
    setPhase('playing');
  }

  function handleToggleCategory(id: QuemSouEuCategoryId) {
    setSelectedCategories((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  if (!ready) {
    return <div aria-busy="true" className="min-h-[70dvh]" />;
  }

  if (phase === 'setup') {
    return (
      <SetupPanel
        teams={teams}
        onTeamsChange={setTeams}
        roundDuration={roundDuration}
        onRoundDurationChange={setRoundDuration}
        rounds={rounds}
        onRoundsChange={setRounds}
        categories={categories}
        selectedCategories={selectedCategories}
        onToggleCategory={handleToggleCategory}
        onStartMatch={() => startMatch(teams)}
      />
    );
  }

  if (phase === 'finished') {
    const ranking = [...teams].sort((a, b) => b.score - a.score);
    const best = ranking[0].score;
    const winners = ranking.filter((team) => team.score === best);
    return (
      <ResultStage
        title={winners.length > 1 ? 'Empate!' : `Equipe ${winners[0].name} venceu!`}
        facts={[
          { label: 'Pontos do primeiro lugar', value: String(best) },
          { label: 'Rodadas por equipe', value: String(rounds) },
        ]}
        players={ranking.map((team) => ({
          name: team.name,
          role: `${team.score} ${team.score === 1 ? 'ponto' : 'pontos'}`,
          highlight: team.score === best,
        }))}
        playAgainLabel="Jogar de novo"
        onPlayAgain={() => startMatch(teams)}
        onOpenSetup={() => setPhase('setup')}
      />
    );
  }

  const roundNumber = Math.floor(turnIndex / teams.length) + 1;

  return (
    <RoomShell
      status={`Rodada ${roundNumber} de ${rounds}`}
      confirmMessage="Sair da partida? O placar volta a zero quando outra começar."
      onOpenSetup={() => setPhase('setup')}
    >
      {turnStage === 'review' ? (
        <ReviewStage
          team={activeTeam}
          results={turnResults}
          isLastTurn={turnIndex + 1 >= totalTurns}
          onToggle={handleToggleResult}
          onConfirm={handleConfirmTurn}
        />
      ) : (
        <>
          <div className="rounded-3xl bg-surface p-6">
            <p className="text-base text-muted">Vez da equipe</p>
            <p className="font-display mt-1 flex items-center gap-3 text-4xl font-bold leading-tight">
              <span aria-hidden className="size-5 shrink-0 rounded-full" style={{ backgroundColor: activeTeam.color }} />
              {activeTeam.name}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Entregue o celular a quem vai adivinhar. Depois de tocar em Começar, essa pessoa tem 3
              segundos para pôr o celular de pé na testa, com a tela virada para a equipe.
            </p>
            <label className="mt-5 flex min-h-11 items-center gap-3 text-base">
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(event) => setSoundEnabled(event.target.checked)}
                className="size-5 accent-accent"
              />
              Som ligado
            </label>
          </div>

          <section>
            <h2 className="text-base font-semibold">Placar</h2>
            <ul className="mt-1 divide-y divide-surface">
              {teams.map((team, index) => (
                <li key={team.id} className="flex items-center gap-3 py-2.5">
                  <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ backgroundColor: team.color }} />
                  <span className={`flex-1 text-base ${index === activeTeamIndex ? 'font-semibold' : 'text-muted'}`}>
                    {team.name}
                    {index === activeTeamIndex && <span className="sr-only"> (jogando agora)</span>}
                  </span>
                  <span className="text-2xl font-bold tabular-nums">{team.score}</span>
                </li>
              ))}
            </ul>
          </section>

          <ActionBar>
            <Button variant="primary" onClick={() => void handleStartTurn()}>
              Começar
            </Button>
          </ActionBar>

          {(turnStage === 'countdown' || guessing) && (
            <GuessStage
              countdown={countdown}
              word={currentCard?.word ?? null}
              timeLeft={timeLeft}
              hits={turnResults.filter((result) => result.correct).length}
              flash={flash}
              tiltEnabled={tiltEnabled}
              onCorrect={() => answer(true)}
              onSkip={() => answer(false)}
              onStop={handleStopTurn}
            />
          )}
        </>
      )}
    </RoomShell>
  );
}
