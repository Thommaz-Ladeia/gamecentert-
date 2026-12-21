'use client';

import { ActionBar, Button, NameList, OptionPicker } from '@/components/ui';

interface SetupPanelProps {
  players: string[];
  onPlayersChange: (players: string[]) => void;
  detectiveCount: number;
  onDetectiveCountChange: (count: number) => void;
  thiefCount: number;
  onThiefCountChange: (count: number) => void;
  roundDuration: number;
  onRoundDurationChange: (seconds: number) => void;
  onStartRound: () => void;
}

export function SetupPanel({
  players,
  onPlayersChange,
  detectiveCount,
  onDetectiveCountChange,
  thiefCount,
  onThiefCountChange,
  roundDuration,
  onRoundDurationChange,
  onStartRound,
}: SetupPanelProps) {
  const victimCount = players.length - detectiveCount - thiefCount;

  function handleRemovePlayer(index: number) {
    const remaining = players.filter((_, i) => i !== index);
    onPlayersChange(remaining);
    // Sempre sobra pelo menos uma vítima.
    if (detectiveCount + thiefCount >= remaining.length) {
      onThiefCountChange(1);
      if (detectiveCount + 1 >= remaining.length) onDetectiveCountChange(1);
    }
  }

  return (
    <div className="space-y-5">
      <NameList
        label="Jogadores"
        itemLabel="jogador"
        items={players.map((name, index) => ({ key: String(index), name }))}
        min={3}
        max={16}
        onRename={(index, name) => onPlayersChange(players.map((p, i) => (i === index ? name : p)))}
        onAdd={() => onPlayersChange([...players, `Jogador ${players.length + 1}`])}
        onRemove={handleRemovePlayer}
      />
      <div className="grid grid-cols-2 gap-4">
        <OptionPicker
          label="Detetives"
          options={[1, 2].map((n) => ({ value: n, label: String(n), disabled: n + thiefCount >= players.length }))}
          value={detectiveCount}
          onChange={onDetectiveCountChange}
        />
        <OptionPicker
          label="Ladrões"
          options={[1, 2].map((n) => ({ value: n, label: String(n), disabled: n + detectiveCount >= players.length }))}
          value={thiefCount}
          onChange={onThiefCountChange}
        />
      </div>
      <p className="text-sm text-muted">
        {victimCount === 1 ? 'A outra pessoa será vítima.' : `As outras ${victimCount} pessoas serão vítimas.`}
      </p>
      <OptionPicker
        label="Tempo da rodada"
        options={[
          { value: 0, label: 'Livre' },
          ...[3, 5, 8].map((n) => ({ value: n * 60, label: `${n} min` })),
        ]}
        value={roundDuration}
        onChange={onRoundDurationChange}
      />
      <ActionBar>
        <Button variant="primary" onClick={onStartRound}>
          Distribuir papéis
        </Button>
      </ActionBar>
    </div>
  );
}
