/**
 * terrain module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import type { Pipe } from './types';
import { FLOOR, H } from './config';

export function registerTerrain(g: GameRuntime): void {
  g.drawTerrain = (cam: number) => {
      const tiles = Math.ceil(g.viewW / 20) + 3;
      for (let i = -1; i < tiles; i++) {
          const wx = Math.floor(cam / 20) * 20 +
              i * 20;
          const sx = wx - cam;
          if (g.atPit(wx + 10)) {
              g.box('#3c2940', sx, FLOOR, 20, H - FLOOR);
              g.box('#ff552e', sx, FLOOR + 26 +
                  Math.sin(g.time * 6 + wx) * 3, 20, 22);
              g.box('#ffc13c', sx + 3, FLOOR + 30 +
                  Math.sin(g.time * 7 + wx) * 4, 6, 6);
              continue;
          }
          g.box(g.levelIndex === 1
              ? '#68607f'
              : '#a96346', sx, FLOOR, 20, H - FLOOR);
          g.box(g.levelIndex === 1
              ? '#a393d2'
              : g.levelIndex === 2
                  ? '#e28f5e'
                  : '#47b964', sx, FLOOR, 20, 7);
          g.box('#754b4a', sx + 3, FLOOR + 17, 9, 3);
          g.box('#ce8e6a', sx + 11, FLOOR + 32, 6, 3);
      }
  };

  g.drawBlock = (px: number, py: number, question: boolean) => {
      g.box('#533b40', px, py, 20, 20);
      g.box(question ? '#ffcb4a' : '#bb754e', px + 2, py + 2, 16, 16);
      g.box(question ? '#ffe888' : '#d99058', px + 3, py + 3, 13, 3);
      if (question) {
          g.box('#865135', px + 7, py + 5, 7, 3);
          g.box('#865135', px + 12, py + 8, 3, 4);
          g.box('#865135', px + 9, py + 11, 3, 3);
          g.box('#865135', px + 9, py + 15, 3, 2);
      }
      else {
          g.box('#8e513d', px + 8, py + 2, 2, 8);
          g.box('#8e513d', px + 2, py + 10, 16, 2);
          g.box('#8e513d', px + 13, py + 12, 2, 6);
      }
  };

  g.drawPipe = (p: Pipe, cam: number) => {
      const sx = p.x - cam;
      const sy = FLOOR - p.h;
      g.box('#184e3c', sx + 3, sy + 8, p.w - 6, p.h - 8);
      g.box('#37b965', sx + 9, sy + 9, p.w - 16, p.h - 10);
      g.box('#84e686', sx + 13, sy + 9, 5, p.h - 13);
      g.box('#153c32', sx - 3, sy, p.w + 6, 12);
      g.box('#49c46d', sx, sy + 2, p.w, 8);
      g.box('#a2ec92', sx + 5, sy + 3, 8, 6);
      g.box('#2b8051', sx + p.w - 8, sy + 2, 5, 8);
  };
}
