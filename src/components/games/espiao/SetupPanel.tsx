'use client';

import type { EspiaoThemeId, EspiaoThemeInfo } from '@/game';
import {
  ActionBar, Button, CheckMark, NameList, OptionPicker, TogglePicker,
} from '@/components/ui';

interface SetupPanelProps {
  players: string[];
  onPlayersChange: (players: string[]) => void;
  spyCount: number;
  onSpyCountChange: (count: number) => void;
  roundDuration: number;
  onRoundDurationChange: (seconds: number) => void;
  assignRoles: boolean;
  onAssignRolesChange: (enabled: boolean) => void;
  themes: EspiaoThemeInfo[];
  selectedThemes: EspiaoThemeId[];
  onToggleTheme: (id: EspiaoThemeId) => void;
  onStartRound: () => void;
}

export function SetupPanel({
  players,
  onPlayersChange,
  spyCount,
  onSpyCountChange,
  roundDuration,
  onRoundDurationChange,
  assignRoles,
  onAssignRolesChange,
  themes,
  selectedThemes,
  onToggleTheme,
  onStartRound,
}: SetupPanelProps) {
  function handleRemovePlayer(index: number) {
    const remaining = players.filter((_, i) => i !== index);
    onPlayersChange(remaining);
    if (spyCount >= remaining.length) onSpyCountChange(remaining.length - 1);
  }

  return (
    <div className="space-y-5">
      <NameList
        label="Jogadores"
        itemLabel="jogador"
        items={players.map((name, index) => ({ key: String(index), name }))}
        min={3}
        max={12}
        onRename={(index, name) => onPlayersChange(players.map((p, i) => (i === index ? name : p)))}
        onAdd={() => onPlayersChange([...players, `Jogador ${players.length + 1}`])}
        onRemove={handleRemovePlayer}
      />
      <OptionPicker
        label="Espiões"
        options={[1, 2, 3].map((n) => ({ value: n, label: String(n), disabled: n >= players.length }))}
        value={spyCount}
        onChange={onSpyCountChange}
      />
      <OptionPicker
        label="Tempo de conversa"
        options={[3, 5, 7, 10].map((n) => ({ value: n * 60, label: `${n} min` }))}
        value={roundDuration}
        onChange={onRoundDurationChange}
      />
      <TogglePicker
        label="Locais"
        items={themes.map((theme) => ({ id: theme.id, label: theme.label, count: theme.totalLocations }))}
        selected={selectedThemes}
        onToggle={onToggleTheme}
        emptyMessage="Escolha pelo menos um grupo de locais."
      />
      <button
        type="button"
        aria-pressed={assignRoles}
        onClick={() => onAssignRolesChange(!assignRoles)}
        className="flex min-h-14 w-full items-center gap-3 rounded-xl bg-surface px-4 py-3 text-left"
      >
        <CheckMark active={assignRoles} />
        <span>
          <span className="block text-base">Dar um papel a cada pessoa</span>
          <span className="block text-sm text-muted">Por exemplo, piloto no aeroporto.</span>
        </span>
      </button>
      <ActionBar>
        <Button variant="primary" onClick={onStartRound} disabled={selectedThemes.length === 0}>
          Distribuir cartas
        </Button>
      </ActionBar>
    </div>
  );
}
