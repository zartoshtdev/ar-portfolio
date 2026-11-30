/**
 * React integration.
 * Only HUD events update React state.
 */
import { useEffect, useRef, useState } from 'react';
import type { Hud } from './types';
import { startMarioGame } from './runtime';

export function useMarioGame(
  enabled: boolean,
  reducedMotion: boolean
) {
  const canvas = useRef<HTMLCanvasElement>(null);

  const [hud, setHud] = useState<Hud>({
    stage: 1,
    coins: 0,
    lives: 3,
    notice: ''
  });

  useEffect(() => {
    if (!enabled || !canvas.current) {
      return undefined;
    }

    return startMarioGame(
      canvas.current,
      reducedMotion,
      setHud
    );
  }, [enabled, reducedMotion]);

  return { canvas, hud };
}
