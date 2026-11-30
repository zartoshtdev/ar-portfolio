
/**
 * Canvas lifecycle.
 * One engine per Mario-theme mount.
 * Cleans up requestAnimationFrame and ResizeObserver.
 */
import type { Dispatch, SetStateAction } from 'react';
import type { Hud } from './types';
import type { GameRuntime } from './runtimeTypes';

import { H, FLOOR, PH } from './config';
import { LEVELS } from './levels';
import { bakeHero, bakeEnemy } from './sprites';

import { registerState } from './state';
import { registerCore } from './core';
import { registerSimulation } from './simulation';
import { registerBackdrop } from './backdrop';
import { registerTerrain } from './terrain';
import { registerEnemies } from './enemies';
import { registerHero } from './hero';
import { registerFrame } from './frame';
import { registerBaseWorlds } from './baseWorlds';

export function startMarioGame(
  target: HTMLCanvasElement,
  reducedMotion: boolean,
  setHud: Dispatch<SetStateAction<Hud>>
): (() => void) | undefined {

  const ctx = target.getContext('2d', { alpha: false });

  if (!ctx) return undefined;

  ctx.imageSmoothingEnabled = false;

  const g = {
    target,
    ctx,
    reducedMotion,
    setHud,

    heroNormal: bakeHero(false),
    heroBlink: bakeHero(false, true),
    heroBurn: bakeHero(true),

    enemySprites: {
      mushroom: bakeEnemy('mushroom'),
      ember: bakeEnemy('ember')
    },

    viewW: 520,
    levelIndex: 0,
    level: LEVELS[0],

    enemies: [],
    got: new Set<number>(),
    particles: [],
    shots: [],

    x: 52,
    y: FLOOR - PH,
    vy: 0,
    grounded: true,

    time: 0,
    phase: 'run' as const,
    phaseTime: 0,
    runFrame: 0,
    fireCooldown: 0,

    coins: 0,
    lives: 3,
    last: 0,
    raf: 0,

    notice: '',
    noticeUntil: 0,
    lastDust: 0,
    redrawStatic: () => {}

  } as unknown as GameRuntime;

  registerState(g);
  registerCore(g);
  registerSimulation(g);
  registerBackdrop(g);
  registerTerrain(g);
  registerEnemies(g);
  registerHero(g);
  registerFrame(g);
  registerBaseWorlds(g);

  g.resize = () => {
    const r = target.getBoundingClientRect();

    g.viewW = Math.max(
      135,
      Math.round(r.width * H / Math.max(1, r.height))
    );

    target.width = g.viewW;
    target.height = H;

    ctx.imageSmoothingEnabled = false;
    g.redrawStatic();
  };

  g.resize();

  const observer = new ResizeObserver(g.resize);
  observer.observe(target);

  g.loadStage();

  g.redrawStatic = () => {
    if (reducedMotion && !document.hidden) {
      g.draw();
    }
  };

  const tick = (timestamp: number) => {
    const dt = g.last
      ? Math.min(0.035, (timestamp - g.last) / 1000)
      : 0;

    g.last = timestamp;

    if (!reducedMotion && !document.hidden) {
      const steps = Math.max(1, Math.ceil(dt / 0.017));

      for (let i = 0; i < steps; i++) {
        g.step(dt / steps);
      }
    }

    g.draw();
    g.raf = requestAnimationFrame(tick);
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      cancelAnimationFrame(g.raf);
      g.raf = 0;
      g.last = 0;
    } else if (reducedMotion) {
      g.draw();
    } else if (!g.raf) {
      g.last = 0;
      g.raf = requestAnimationFrame(tick);
    }
  };

  document.addEventListener(
    'visibilitychange',
    onVisibilityChange
  );

  if (document.hidden || reducedMotion) {
    if (!document.hidden) {
      g.draw();
    }
  } else {
    g.raf = requestAnimationFrame(tick);
  }

  return () => {
    cancelAnimationFrame(g.raf);

    document.removeEventListener(
      'visibilitychange',
      onVisibilityChange
    );

    observer.disconnect();
  };
}
