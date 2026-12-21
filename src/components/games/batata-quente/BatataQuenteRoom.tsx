'use client';

import { useEffect, useState } from 'react';
import {
  drawBatataPrompt,
  getBatataThemes,
  pickFuseSeconds,
  type BatataFuse,
  type BatataPrompt,
  type BatataThemeId,
} from '@/game';
import { usePersistedSnapshot } from '@/lib/usePersistedSnapshot';
import { useScrollTopOn } from '@/lib/useScrollTopOn';
import { useWakeLock } from '@/lib/useWakeLock';
import { playExplosion, playFuseTick } from '@/lib/sound';
import { ActionBar, Button } from '@/components/ui';
import { ResultStage } from '@/components/games/ResultStage';
import { RoomShell } from '@/components/games/RoomShell';
import { FuseStage } from './FuseStage';
import { SetupPanel } from './SetupPanel';

const themes = getBatataThemes();
const ALL_THEME_IDS = themes.map((theme) => theme.id);
const DEFAULT_PLAYERS = ['Jogador 1', 'Jogador 2', 'Jogador 3', 'Jogador 4'];

type GamePhase = 'setup' | 'playing' | 'finished';
/** ready: antes de acender; burning: passando o celular; exploded: BUM; blame: marcar quem se queimou. */
type Stage = 'ready' | 'burning' | 'exploded' | 'blame';

/** O tique começa lento e acelera até quase emendar perto do fim. */
function tickInterval(progress: number): number {
  return Math.round(650 - 520 * Math.min(1, Math.max(0, progress)) ** 1.6);
}

export function BatataQuenteRoom() {
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [players, setPlayers] = useState<string[]>(DEFAULT_PLAYERS);
  const [fuse, setFuse] = useState<BatataFuse>('media');
  const [burnLimit, setBurnLimit] = useState(3);
  const [withLetter, setWithLetter] = useState(false);
  const [selectedThemes, setSelectedThemes] = useState<BatataThemeId[]>(ALL_THEME_IDS);

  const [burns, setBurns] = useState<number[]>([]);
  const [starterIndex, setStarterIndex] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [stage, setStage] = useState<Stage>('ready');
  const [prompt, setPrompt] = useState<BatataPrompt | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const [usedPromptIds, setUsedPromptIds] = useState<string[]>([]);
  const [loserIndex, setLoserIndex] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [fuseEndsAt, setFuseEndsAt] = useState<{ start: number; end: number } | null>(null);
  const [tick, setTick] = useState(0);

  const ready = usePersistedSnapshot(
    'batata-quente',
    {
      phase, players, fuse, burnLimit, withLetter, selectedThemes, burns, starterIndex, roundCount,
      stage, prompt, letter, usedPromptIds, loserIndex, soundEnabled,
    },
    (saved) =>
      Array.isArray(saved.players) &&
      saved.players.length >= 3 &&
      Array.isArray(saved.burns) &&
      Array.isArray(saved.selectedThemes) &&
      Array.isArray(saved.usedPromptIds),
    (saved) => {
      setPhase(saved.phase);
      setPlayers(saved.players);
      setFuse(saved.fuse);
      setBurnLimit(saved.burnLimit);
      setWithLetter(saved.withLetter);
      setSelectedThemes(saved.selectedThemes);
      setBurns(saved.burns);
      setStarterIndex(saved.starterIndex);
      setRoundCount(saved.roundCount);
      // Uma batata acesa não sobrevive a um recarregamento: a rodada recomeça.
      setStage(saved.stage === 'burning' ? 'ready' : saved.stage);
      setPrompt(saved.stage === 'burning' ? null : saved.prompt);
      setLetter(saved.stage === 'burning' ? null : saved.letter);
      setUsedPromptIds(saved.usedPromptIds);
      setLoserIndex(saved.loserIndex);
      setSoundEnabled(saved.soundEnabled);
    },
  );

  useWakeLock(phase === 'playing');
  useScrollTopOn(`${phase}-${stage}`);

  // O pavio segue o relógio, então explode na hora certa mesmo se a tela travar um pouco.
  useEffect(() => {
    if (stage !== 'burning' || !fuseEndsAt) return;
    let timer: ReturnType<typeof setTimeout>;

    function step() {
      const now = Date.now();
      if (now >= fuseEndsAt!.end) {
        setStage('exploded');
        if (soundEnabled) playExplosion();
        if ('vibrate' in navigator) navigator.vibrate([400, 80, 400]);
        return;
      }
      if (soundEnabled) playFuseTick();
      setTick((value) => value + 1);
      const progress = (now - fuseEndsAt!.start) / (fuseEndsAt!.end - fuseEndsAt!.start);
      timer = setTimeout(step, Math.min(tickInterval(progress), fuseEndsAt!.end - now));
    }

    step();
    return () => clearTimeout(timer);
  }, [stage, fuseEndsAt, soundEnabled]);

  function handleLight() {
    const response = drawBatataPrompt({ themes: selectedThemes, excludeIds: usedPromptIds, withLetter });
    setPrompt(response.prompt);
    setLetter(response.letter);
    setUsedPromptIds((prev) => (response.deckReshuffled ? [response.prompt.id] : [...prev, response.prompt.id]));
    const now = Date.now();
    setFuseEndsAt({ start: now, end: now + pickFuseSeconds(fuse) * 1000 });
    setTick(0);
    setStage('burning');
  }

  function handleCancel() {
    setFuseEndsAt(null);
    setStage('ready');
  }

  function handleBlame(index: number | null) {
    setRoundCount((value) => value + 1);
    setFuseEndsAt(null);
    if (index === null) {
      setStage('ready');
      return;
    }
    const updated = burns.map((count, i) => (i === index ? count + 1 : count));
    setBurns(updated);
    setStarterIndex(index);
    if (burnLimit > 0 && updated[index] >= burnLimit) {
      setLoserIndex(index);
      setPhase('finished');
    }
    setStage('ready');
  }

  function startMatch() {
    const named = players.map((name, index) => name.trim() || `Jogador ${index + 1}`);
    setPlayers(named);
    setBurns(named.map(() => 0));
    setStarterIndex(Math.floor(Math.random() * named.length));
    setRoundCount(0);
    setStage('ready');
    setPrompt(null);
    setLetter(null);
    setLoserIndex(null);
    setPhase('playing');
  }

  function handleToggleTheme(id: BatataThemeId) {
    setSelectedThemes((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  if (!ready) {
    return <div aria-busy="true" className="min-h-[70dvh]" />;
  }

  if (phase === 'setup') {
    return (
      <SetupPanel
        players={players}
        onPlayersChange={setPlayers}
        fuse={fuse}
        onFuseChange={setFuse}
        burnLimit={burnLimit}
        onBurnLimitChange={setBurnLimit}
        withLetter={withLetter}
        onWithLetterChange={setWithLetter}
        themes={themes}
        selectedThemes={selectedThemes}
        onToggleTheme={handleToggleTheme}
        onStartMatch={startMatch}
      />
    );
  }

  const ranking = players
    .map((name, index) => ({ name, index, burns: burns[index] ?? 0 }))
    .sort((a, b) => a.burns - b.burns);

  if (phase === 'finished' && loserIndex !== null) {
    return (
      <ResultStage
        title={`${players[loserIndex]} se queimou!`}
        facts={[
          { label: 'Rodadas jogadas', value: String(roundCount) },
          { label: 'Quem se queimou menos', value: ranking[0].name },
        ]}
        players={[...ranking].reverse().map((player) => ({
          name: player.name,
          role: burnLabel(player.burns),
          highlight: player.index === loserIndex,
        }))}
        playAgainLabel="Jogar de novo"
        onPlayAgain={startMatch}
        onOpenSetup={() => setPhase('setup')}
      />
    );
  }

  return (
    <RoomShell
      status={`Rodada ${roundCount + 1}`}
      confirmMessage="Sair da partida? As queimaduras voltam a zero quando outra começar."
      onOpenSetup={() => setPhase('setup')}
    >
      {stage === 'blame' ? (
        <section>
          <h2 className="font-display text-3xl font-bold leading-tight">Quem estava com a batata?</h2>
          {prompt && (
            <p className="mt-1 text-base text-muted">
              Tema: {prompt.text}
              {letter ? `, com a letra ${letter}` : ''}
            </p>
          )}
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {players.map((name, index) => (
              <li key={`${index}-${name}`}>
                <button
                  type="button"
                  onClick={() => handleBlame(index)}
                  className="flex min-h-14 w-full flex-col items-start justify-center rounded-2xl bg-surface px-4 py-2 text-left"
                >
                  <span className="text-base font-semibold">{name}</span>
                  <span className="text-sm text-muted">{burnLabel(burns[index] ?? 0)}</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => handleBlame(null)}
            className="mt-3 min-h-11 w-full text-base font-medium text-muted"
          >
            Ninguém, jogar de novo
          </button>
        </section>
      ) : (
        <>
          <div className="rounded-3xl bg-surface p-6">
            <p className="text-base text-muted">Quem começa</p>
            <p className="font-display mt-1 text-4xl font-bold leading-tight">{players[starterIndex]}</p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Toque em Acender e veja o tema. Diga uma resposta e passe o celular para a pessoa ao lado.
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
            <h2 className="text-base font-semibold">
              Queimaduras{burnLimit > 0 ? ` (perde com ${burnLimit})` : ''}
            </h2>
            <ul className="mt-1 divide-y divide-surface">
              {players.map((name, index) => (
                <li key={`${index}-${name}`} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="text-base">{name}</span>
                  {burnLimit > 0 ? (
                    <span role="img" aria-label={burnLabel(burns[index] ?? 0)} className="flex gap-1">
                      {Array.from({ length: burnLimit }, (_, i) => (
                        <span
                          key={i}
                          className={`size-3 rounded-full ${i < (burns[index] ?? 0) ? 'bg-accent' : 'bg-raised'}`}
                        />
                      ))}
                    </span>
                  ) : (
                    <span className="text-base font-semibold tabular-nums">
                      {burns[index] ?? 0}
                      <span className="sr-only"> queimaduras</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <ActionBar>
            <Button variant="primary" onClick={handleLight}>
              Acender
            </Button>
          </ActionBar>
        </>
      )}

      {(stage === 'burning' || stage === 'exploded') && prompt && (
        <FuseStage
          prompt={prompt.text}
          letter={letter}
          exploded={stage === 'exploded'}
          tick={tick}
          onCancel={handleCancel}
          onContinue={() => setStage('blame')}
        />
      )}
    </RoomShell>
  );
}

function burnLabel(count: number): string {
  if (count === 0) return 'Nenhuma queimadura';
  return `${count} ${count === 1 ? 'queimadura' : 'queimaduras'}`;
}
