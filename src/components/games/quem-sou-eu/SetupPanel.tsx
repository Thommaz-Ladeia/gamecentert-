'use client';

import type { QuemSouEuCategoryId, QuemSouEuCategoryInfo } from '@/game';
import { ActionBar, Button, NameList, OptionPicker, TogglePicker } from '@/components/ui';
import { TEAM_PRESETS, type Team } from './types';

interface SetupPanelProps {
  teams: Team[];
  onTeamsChange: (teams: Team[]) => void;
  roundDuration: number;
  onRoundDurationChange: (seconds: number) => void;
  rounds: number;
  onRoundsChange: (rounds: number) => void;
  categories: QuemSouEuCategoryInfo[];
  selectedCategories: QuemSouEuCategoryId[];
  onToggleCategory: (id: QuemSouEuCategoryId) => void;
  onStartMatch: () => void;
}

export function SetupPanel({
  teams,
  onTeamsChange,
  roundDuration,
  onRoundDurationChange,
  rounds,
  onRoundsChange,
  categories,
  selectedCategories,
  onToggleCategory,
  onStartMatch,
}: SetupPanelProps) {
  function handleAddTeam() {
    const preset =
      TEAM_PRESETS.find(({ color }) => teams.every((team) => team.color !== color)) ?? TEAM_PRESETS[0];
    onTeamsChange([...teams, { ...preset, id: `team-${Date.now()}`, score: 0 }]);
  }

  return (
    <div className="space-y-5">
      <NameList
        label="Equipes"
        itemLabel="equipe"
        items={teams.map((team) => ({ key: team.id, name: team.name, color: team.color }))}
        min={2}
        max={4}
        onRename={(index, name) => onTeamsChange(teams.map((t, i) => (i === index ? { ...t, name } : t)))}
        onAdd={handleAddTeam}
        onRemove={(index) => onTeamsChange(teams.filter((_, i) => i !== index))}
      />
      <OptionPicker
        label="Tempo de cada vez"
        options={[45, 60, 90, 120].map((n) => ({ value: n, label: `${n} s` }))}
        value={roundDuration}
        onChange={onRoundDurationChange}
      />
      <OptionPicker
        label="Rodadas por equipe"
        options={[1, 2, 3, 5].map((n) => ({ value: n, label: String(n) }))}
        value={rounds}
        onChange={onRoundsChange}
      />
      <TogglePicker
        label="Categorias"
        items={categories.map((cat) => ({ id: cat.id, label: cat.label, count: cat.totalCards }))}
        selected={selectedCategories}
        onToggle={onToggleCategory}
        emptyMessage="Escolha pelo menos uma categoria."
      />
      <ActionBar>
        <Button variant="primary" onClick={onStartMatch} disabled={selectedCategories.length === 0}>
          Começar partida
        </Button>
      </ActionBar>
    </div>
  );
}
