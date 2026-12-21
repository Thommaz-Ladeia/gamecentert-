'use client';

import type { BatataFuse, BatataThemeId, BatataThemeInfo } from '@/game';
import {
  ActionBar, Button, CheckMark, NameList, OptionPicker, TogglePicker,
} from '@/components/ui';

export const FUSE_ORDER: BatataFuse[] = ['curta', 'media', 'longa'];
const FUSE_LABELS: Record<BatataFuse, string> = { curta: 'Curto', media: 'Médio', longa: 'Longo' };

interface SetupPanelProps {
  players: string[];
  onPlayersChange: (players: string[]) => void;
  fuse: BatataFuse;
  onFuseChange: (fuse: BatataFuse) => void;
  burnLimit: number;
  onBurnLimitChange: (limit: number) => void;
  withLetter: boolean;
  onWithLetterChange: (enabled: boolean) => void;
  themes: BatataThemeInfo[];
  selectedThemes: BatataThemeId[];
  onToggleTheme: (id: BatataThemeId) => void;
  onStartMatch: () => void;
}

export function SetupPanel({
  players,
  onPlayersChange,
  fuse,
  onFuseChange,
  burnLimit,
  onBurnLimitChange,
  withLetter,
  onWithLetterChange,
  themes,
  selectedThemes,
  onToggleTheme,
  onStartMatch,
}: SetupPanelProps) {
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
        onRemove={(index) => onPlayersChange(players.filter((_, i) => i !== index))}
      />
      <OptionPicker
        label="Pavio"
        options={FUSE_ORDER.map((id, index) => ({ value: index, label: FUSE_LABELS[id] }))}
        value={FUSE_ORDER.indexOf(fuse)}
        onChange={(index) => onFuseChange(FUSE_ORDER[index])}
      />
      <OptionPicker
        label="Queimaduras para perder"
        options={[
          ...[1, 3, 5].map((n) => ({ value: n, label: String(n) })),
          { value: 0, label: 'Sem limite' },
        ]}
        value={burnLimit}
        onChange={onBurnLimitChange}
      />
      <TogglePicker
        label="Temas"
        items={themes.map((theme) => ({ id: theme.id, label: theme.label, count: theme.totalPrompts }))}
        selected={selectedThemes}
        onToggle={onToggleTheme}
        emptyMessage="Escolha pelo menos um tema."
      />
      <button
        type="button"
        aria-pressed={withLetter}
        onClick={() => onWithLetterChange(!withLetter)}
        className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-left"
      >
        <CheckMark active={withLetter} />
        <span>
          <span className="block text-base">Sortear uma letra também</span>
          <span className="block text-sm text-muted">Por exemplo, frutas com M. Não vale nos Desafios.</span>
        </span>
      </button>
      <ActionBar>
        <Button variant="primary" onClick={onStartMatch} disabled={selectedThemes.length === 0}>
          Começar partida
        </Button>
      </ActionBar>
    </div>
  );
}
