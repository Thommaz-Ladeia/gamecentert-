'use client';

import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

export interface RoundTimerProps {
  timeLeft: number;
  totalDuration: number;
  isRunning: boolean;
  soundEnabled: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  onToggleSound: () => void;
}

const ICON_BUTTON = 'flex size-12 shrink-0 items-center justify-center rounded-xl';

export function RoundTimer({
  timeLeft,
  totalDuration,
  isRunning,
  soundEnabled,
  onToggleRun,
  onReset,
  onToggleSound,
}: RoundTimerProps) {
  const ended = timeLeft === 0;
  const urgent = timeLeft <= 10;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return (
    <div className="sticky top-[calc(4.75rem+1px+env(safe-area-inset-top))] z-20 -mx-4 bg-ground px-4 pb-3 pt-1">
      <div className="flex items-center gap-1">
        <span
          role="timer"
          aria-label="Tempo restante"
          className={`flex-1 text-5xl font-bold leading-none tracking-tight tabular-nums ${urgent ? 'text-accent' : ''}`}
        >
          {minutes}:{seconds}
        </span>
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Desligar som' : 'Ligar som'}
          className={`${ICON_BUTTON} text-muted`}
        >
          {soundEnabled ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Reiniciar tempo"
          className={`${ICON_BUTTON} text-muted`}
        >
          <RotateCcw className="size-5" />
        </button>
        <button
          type="button"
          onClick={onToggleRun}
          disabled={ended}
          aria-label={isRunning ? 'Pausar tempo' : 'Iniciar tempo'}
          className={`${ICON_BUTTON} disabled:opacity-40 ${isRunning ? 'bg-raised' : 'bg-accent text-ink'}`}
        >
          {isRunning ? <Pause className="size-5" /> : <Play className="size-5 fill-current" />}
        </button>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500"
          style={{ width: `${(timeLeft / Math.max(totalDuration, 1)) * 100}%` }}
        />
      </div>
      {ended && (
        <p role="alert" className="mt-2 text-base font-semibold text-accent">
          Tempo esgotado!
        </p>
      )}
    </div>
  );
}
