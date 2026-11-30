/**
 * Classic pixel ground, detailed brick and question blocks,
 * and highlighted green pipes.
 */

import type { GameRuntime } from './runtimeTypes';
import type { Pipe } from './types';

import { FLOOR, H } from './config';

export function registerTerrain(
  g: GameRuntime
): void {

  g.drawTerrain = (camera: number) => {

    const tile = 20;

    const start =
      Math.floor(camera / tile) - 1;

    const count =
      Math.ceil(g.viewW / tile) + 4;

    for (
      let index = start;
      index < start + count;
      index++
    ) {

      const wx = index * tile;
      const x = wx - camera;

      // Animated lava and pit.

      if (g.atPit(wx + 10)) {

        g.box(
          '#33273d',
          x,
          FLOOR,
          tile,
          H - FLOOR
        );

        g.box(
          '#e25230',
          x,
          FLOOR + 24 +
            Math.sin(g.time * 6 + index) * 3,
          tile,
          22
        );

        g.box(
          '#ffbc40',
          x + 3,
          FLOOR + 30 +
            Math.sin(g.time * 7 + index) * 3,
          7,
          4
        );

        continue;
      }

      const isCave = g.levelIndex === 1;
      const isCastle = g.levelIndex === 2;

      const ink = isCave
        ? '#292440'
        : isCastle
          ? '#452a3d'
          : '#51322f';

      const brick = isCave
        ? '#73618b'
        : isCastle
          ? '#b56b55'
          : '#b9693b';

      const light = isCave
        ? '#a79ac5'
        : isCastle
          ? '#e3a275'
          : '#e99457';

      const mortar = isCave
        ? '#554566'
        : isCastle
          ? '#723a42'
          : '#70412e';

      // Three rows of offset brick bonds.

      g.box(
        ink,
        x,
        FLOOR,
        tile,
        H - FLOOR
      );

      for (let row = 0; row < 3; row++) {

        const y =
          FLOOR + row * 16;

        const offset =
          row % 2 === 0 ? 0 : -10;

        g.box(brick, x + 1, y + 1, 18, 14);
        g.box(light, x + 2, y + 2, 15, 3);

        g.box(
          mortar,
          x + 1 + (offset === 0 ? 11 : 5),
          y + 8,
          2,
          7
        );

        g.box(ink, x, y + 14, tile, 2);
        g.box(light, x + 2, y + 9, 3, 2);
      }

      // Grass detail on the sunny world.

      if (!isCave && !isCastle) {

        g.box('#378b4f', x, FLOOR, tile, 2);

        if (index % 3 === 1) {

          g.box(
            '#a0e470',
            x + 4,
            FLOOR - 3,
            6,
            3
          );
        }
      }
    }
  };

  // ----------------------------------------------------------
  // BRICK AND QUESTION BLOCKS
  // ----------------------------------------------------------

  g.drawBlock = (
    px: number,
    py: number,
    question: boolean
  ) => {

    const bounce =
      question &&
      Math.sin(g.time * 3.5 + px) > 0.94
        ? 1
        : 0;

    const y = py + bounce;

    g.box('#37283a', px, y, 20, 20);

    g.box(
      question ? '#ffad34' : '#ad5d38',
      px + 2,
      y + 2,
      16,
      16
    );

    g.box(
      question ? '#ffe67a' : '#ec9960',
      px + 3,
      y + 3,
      13,
      3
    );

    g.box(
      '#8a492e',
      px + 2,
      y + 15,
      16,
      3
    );

    if (question) {

      // Pixelated question mark.

      g.box('#60373c', px + 6, y + 6, 8, 3);
      g.box('#60373c', px + 12, y + 9, 3, 3);
      g.box('#60373c', px + 8, y + 11, 6, 3);
      g.box('#60373c', px + 9, y + 15, 3, 2);

      g.box('#fff6ad', px + 4, y + 4, 3, 3);
      g.box('#e47b2c', px + 17, y + 7, 2, 4);

    } else {

      // Pixelated brick seams.

      g.box('#63382f', px + 2, y + 9, 16, 2);
      g.box('#63382f', px + 9, y + 2, 2, 7);
      g.box('#63382f', px + 5, y + 11, 2, 6);
      g.box('#63382f', px + 14, y + 11, 2, 7);
      g.box('#f1b276', px + 3, y + 4, 5, 2);
    }

    g.box('#332837', px + 1, y + 1, 2, 2);
    g.box('#332837', px + 17, y + 17, 2, 2);
  };

  // ----------------------------------------------------------
  // GREEN PIPES
  // ----------------------------------------------------------

  g.drawPipe = (
    pipe: Pipe,
    camera: number
  ) => {

    const x = pipe.x - camera;
    const y = FLOOR - pipe.h;

    g.box(
      '#213c33',
      x + 3,
      y + 8,
      pipe.w - 6,
      pipe.h - 8
    );

    g.box(
      '#218d49',
      x + 5,
      y + 9,
      pipe.w - 10,
      pipe.h - 9
    );

    g.box(
      '#47c668',
      x + 10,
      y + 10,
      pipe.w - 22,
      pipe.h - 10
    );

    g.box(
      '#9fe87c',
      x + 12,
      y + 10,
      5,
      pipe.h - 13
    );

    g.box(
      '#277547',
      x + pipe.w - 10,
      y + 10,
      6,
      pipe.h - 10
    );

    g.box(
      '#173e35',
      x - 4,
      y,
      pipe.w + 8,
      14
    );

    g.box(
      '#3cae57',
      x - 2,
      y + 2,
      pipe.w + 4,
      10
    );

    g.box(
      '#b5ed81',
      x + 3,
      y + 3,
      7,
      6
    );

    g.box(
      '#77df69',
      x + 11,
      y + 3,
      pipe.w - 21,
      3
    );

    g.box(
      '#1e7848',
      x + pipe.w - 8,
      y + 2,
      5,
      10
    );

    g.box(
      '#25503e',
      x - 3,
      y + 12,
      pipe.w + 6,
      3
    );
  };
}
