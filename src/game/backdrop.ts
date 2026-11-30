/**
 * backdrop module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import { FLOOR, H } from './config';

export function registerBackdrop(g: GameRuntime): void {
  g.drawCloud = (sx: number, sy: number) => {
      g.box('#ffffff', sx + 10, sy + 11, 75, 17);
      g.box('#ffffff', sx + 23, sy, 48, 21);
      g.box('#eaf8ff', sx + 25, sy + 20, 48, 4);
      g.box('#ffffff', sx + 39, sy - 8, 23, 12);
  };

  g.drawBackdrop = (cam: number) => {
      g.box(g.level.sky, 0, 0, g.viewW, H);
      for (let i = -1; i < Math.ceil(g.viewW / 175) + 2; i++) {
          const px = i * 175 -
              (cam * 0.12) % 175;
          // GREEN WORLD
          if (g.levelIndex === 0) {
              g.drawCloud(px + 19, 28 + ((i + 9) % 3) * 20);
              g.box('#d3e8a3', px + 19, FLOOR - 62, 115, 62);
              g.box('#8ec988', px + 36, FLOOR - 83, 72, 23);
              g.box('#78bf77', px + 63, FLOOR - 43, 20, 43);
          }
          // UNDERGROUND WORLD
          else if (g.levelIndex === 1) {
              g.box('#534578', px + 18, 0, 20, FLOOR - 30);
              g.box('#8674aa', px, 0, 104, 17);
              g.box('#655589', px + 81, 0, 14, FLOOR - 67);
              g.box('#b5a5e1', px + 102, FLOOR - 90, 9, 40);
              g.box('#b5a5e1', px + 99, FLOOR - 60, 15, 8);
              g.box('#443c66', px + 26, FLOOR - 64, 130, 64);
          }
          // CASTLE WORLD
          else {
              g.box('#e9a173', px, 39, 100, 15);
              g.box('#efb888', px + 22, 29, 56, 14);
              g.box('#693750', px + 19, FLOOR - 149, 125, 149);
              for (let j = 0; j < 4; j++) {
                  g.box('#4e304a', px + 18 + j * 36, FLOOR - 164, 18, 19);
              }
              g.box('#f7bf6d', px + 69, FLOOR - 97, 15, 33);
              g.box('#362d42', px + 72, FLOOR - 91, 9, 28);
          }
      }
      // ====================================================
      // FOREGROUND PARALLAX
      // ====================================================
      for (let i = -1; i < Math.ceil(g.viewW / 126) + 2; i++) {
          const px = i * 126 -
              (cam * 0.28) % 126;
          if (g.levelIndex === 0) {
              g.box('#42a96e', px + 23, FLOOR - 22, 52, 22);
              g.box('#60c982', px + 36, FLOOR - 30, 29, 15);
              g.box('#2d8d60', px + 49, FLOOR - 15, 7, 9);
          }
          else if (g.levelIndex === 1) {
              g.box('#7862a9', px + 28, FLOOR - 42, 10, 42);
              g.box('#9c86bf', px + 20, FLOOR - 50, 27, 13);
          }
          else {
              g.box('#8f4253', px + 39, FLOOR - 36, 34, 36);
              g.box('#f46e43', px + 44, FLOOR - 24, 5, 19);
          }
      }
  };
}
