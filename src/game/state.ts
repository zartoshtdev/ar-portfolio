/**
 * state module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import { FLOOR, PH } from './config';
import { LEVELS } from './levels';

export function registerState(g: GameRuntime): void {
  g.emitHud = () => g.setHud({
      stage: g.levelIndex + 1,
      coins: g.coins,
      lives: g.lives,
      notice: g.notice
  });

  g.loadStage = () => {
      g.level = LEVELS[g.levelIndex];
      g.enemies = g.level.enemies.map((e, i) => ({
          ...e,
          alive: true,
          defeatedAt: -100,
          phase: i * 1.91
      }));
      g.got = new Set<number>();
      g.particles = [];
      g.shots = [];
      g.x = 52;
      g.y = FLOOR - PH;
      g.vy = 0;
      g.grounded = true;
      g.phase = 'run';
      g.phaseTime = 0;
      g.fireCooldown = 0;
      g.notice = '';
      g.noticeUntil = 0;
      g.emitHud();
  };
}
