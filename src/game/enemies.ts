/**
 * enemies module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import type { Enemy } from './types';
import { FLOOR } from './config';

export function registerEnemies(g: GameRuntime): void {
  g.drawEnemy = (e: Enemy, cam: number) => {
      const sx = e.x -
          cam +
          Math.sin(g.time * 1.7 + e.phase) * 7;
      const isShell = e.kind === 'shell';
      const eh = isShell ? 27 : 23;
      const sy = FLOOR -
          eh +
          Math.sin(g.time * 8 + e.phase) * 0.7;
      // Defeated enemy animation
      if (!e.alive) {
          if (g.time - e.defeatedAt < 0.22) {
              g.box('#9b6a54', sx + 3, FLOOR - 7, 22, 6);
              g.box('#ffdb6d', sx + 10, FLOOR - 10, 7, 3);
          }
          return;
      }
      const pal: Record<string, string> = {
          C: e.kind === 'ember'
              ? '#d95155'
              : isShell
                  ? '#45a966'
                  : '#ae704a',
          D: isShell ? '#276143' : '#583f36',
          W: '#fff4d5',
          K: '#2c2a36'
      };
      if (isShell) {
          g.box('#347b57', sx + 3, sy + 2, 20, 17);
          g.box('#8ad66e', sx + 6, sy + 5, 15, 12);
          g.box('#2c7350', sx + 10, sy + 8, 7, 5);
          g.box('#f5d29b', sx + 18, sy + 13, 9, 9);
          g.box('#332c3a', sx + 23, sy + 15, 2, 3);
          g.box('#49364c', sx + 3 +
              Math.sin(g.time * 11) * 2, sy + 22, 8, 4);
          g.box('#49364c', sx + 17 -
              Math.sin(g.time * 11) * 2, sy + 22, 8, 4);
      }
      else {
          g.ctx.drawImage(g.enemySprites[e.kind === 'ember' ? 'ember' : 'mushroom'], Math.round(sx), Math.round(sy));
          g.box(pal.C, sx + 3, sy + 15, 23, 6);
          g.box('#4b3740', sx + 2 +
              Math.sin(g.time * 12) * 2, sy + 19, 10, 4);
          g.box('#4b3740', sx + 16 -
              Math.sin(g.time * 12) * 2, sy + 19, 10, 4);
      }
  };
}
