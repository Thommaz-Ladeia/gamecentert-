'use client';

import { useEffect, useRef } from 'react';

type PermissionRequest = () => Promise<'granted' | 'denied'>;

/**
 * Pede acesso ao sensor de orientação. No iPhone, só funciona dentro de um toque.
 * Devolve false quando o aparelho não tem sensor ou a pessoa recusou.
 */
export async function requestTiltPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) return false;
  const request = (DeviceOrientationEvent as unknown as { requestPermission?: PermissionRequest })
    .requestPermission;
  if (!request) return true;
  try {
    return (await request()) === 'granted';
  } catch {
    return false;
  }
}

interface TiltOptions {
  active: boolean;
  /** Tela virada para o chão. */
  onDown: () => void;
  /** Tela virada para o teto. */
  onUp: () => void;
}

const TRIGGER = 0.6;
const NEUTRAL = 0.35;

/**
 * Detecta o celular inclinado a partir da testa.
 * cos(β)·cos(γ) diz para onde a tela aponta: 1 para cima, −1 para baixo, 0 de pé.
 * Depois de cada gesto, espera o celular voltar à testa para aceitar o próximo.
 */
export function useTilt({ active, onDown, onUp }: TiltOptions): void {
  const latest = useRef({ onDown, onUp });

  useEffect(() => {
    latest.current = { onDown, onUp };
  });

  useEffect(() => {
    if (!active) return;
    let armed = false;

    function onOrientation(event: DeviceOrientationEvent) {
      if (event.beta === null || event.gamma === null) return;
      const rad = Math.PI / 180;
      const facing = Math.cos(event.beta * rad) * Math.cos(event.gamma * rad);
      if (!armed) {
        if (Math.abs(facing) < NEUTRAL) armed = true;
        return;
      }
      if (facing < -TRIGGER) {
        armed = false;
        latest.current.onDown();
      } else if (facing > TRIGGER) {
        armed = false;
        latest.current.onUp();
      }
    }

    window.addEventListener('deviceorientation', onOrientation);
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, [active]);
}
