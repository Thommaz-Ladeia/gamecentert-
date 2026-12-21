'use client';

import type { ImagemAcaoCategoryId, ImagemAcaoCategoryInfo } from '@/game';
import { ActionBar, Button, NameList, OptionPicker, TogglePicker } from '@/components/ui';
import { TEAM_PRESETS, type Team } from './types';

interface SetupPanelProps {
  teams: Team[];
  onTeamsChange: (teams: Team[]) => void;
  targetScore: number;
  onTargetScoreChange: (score: number) => void;
  roundDuration: number;
  onRoundDurationChange: (seconds: number) => void;
  categories: ImagemAcaoCategoryInfo[];
  selectedCategories: ImagemAcaoCategoryId[];
  onToggleCategory: (id: ImagemAcaoCategoryId) => void;
  onStartMatch: () => void;
}

export function SetupPanel({
  teams,
  onTeamsChange,
  targetScore,
  onTargetScoreChange,
  roundDuration,
  onRoundDurationChange,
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
        label="Pontos para vencer"
        options={[5, 10, 15, 20].map((n) => ({ value: n, label: String(n) }))}
        value={targetScore}
        onChange={onTargetScoreChange}
      />
      <OptionPicker
        label="Tempo por rodada"
        options={[30, 60, 90, 120].map((n) => ({ value: n, label: `${n} s` }))}
        value={roundDuration}
        onChange={onRoundDurationChange}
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
