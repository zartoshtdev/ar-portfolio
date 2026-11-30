/**
 * Three graphical worlds:
 * Green fields, crystal underground and lava fortress.
 */

import type { GameRuntime } from './runtimeTypes';
import { FLOOR, H } from './config';

import {
  cloud,
  hill,
  bush,
  cave,
  fortress
} from './scenery';

export function registerBackdrop(
  g: GameRuntime
): void {

  g.drawCloud = (x: number, y: number) =>
    cloud(g.box, x, y);

  g.drawBackdrop = (camera: number) => {

    const world = g.levelIndex;

    const sky =
      world === 0
        ? '#6098f6'
        : world === 1
          ? '#33284e'
          : '#a84d61';

    g.box(sky, 0, 0, g.viewW, H);

    // Distant atmosphere.

    if (world === 0) {

      g.box('#79aaf7', 0, H - 143, g.viewW, 36);
      g.box('#74a6f6', 0, H - 109, g.viewW, 17);

    } else if (world === 1) {

      g.box('#4b396e', 0, H - 175, g.viewW, 42);
      g.box('#3c305d', 0, H - 98, g.viewW, 47);

    } else {

      g.box('#c76b70', 0, H - 174, g.viewW, 55);
      g.box('#a04f65', 0, H - 119, g.viewW, 55);
    }

    // Slow parallax layer.

    const distance = 194;

    for (
      let i = -2;
      i < Math.ceil(g.viewW / distance) + 3;
      i++
    ) {

      const x =
        i * distance -
        (camera * 0.12) % distance;

      if (world === 0) {

        g.drawCloud(
          x + 38,
          35 + ((i + 9) % 3) * 21
        );

        hill(
          g.box,
          x + 3,
          FLOOR,
          144,
          73 + (i % 2 ? 9 : 0)
        );

      } else if (world === 1) {

        cave(g.box, x - 8, i * 2.19);

      } else {

        fortress(
          g.box,
          x - 12,
          i * 1.13 + g.time
        );
      }
    }

    // Foreground parallax layer.

    const spacing = 155;

    for (
      let i = -2;
      i < Math.ceil(g.viewW / spacing) + 3;
      i++
    ) {

      const x =
        i * spacing -
        (camera * 0.27) % spacing;

      if (world === 0) {

        bush(g.box, x + 18, FLOOR);

      } else if (world === 1) {

        g.box('#29284b', x + 10, FLOOR - 27, 73, 27);
        g.box('#9073bd', x + 21, FLOOR - 38, 32, 37);
        g.box('#b4a1e1', x + 29, FLOOR - 44, 14, 33);
        g.box('#d6d3ff', x + 32, FLOOR - 37, 5, 13);

      } else {

        g.box('#713b4d', x + 16, FLOOR - 35, 71, 35);
        g.box('#df6d51', x + 25, FLOOR - 25, 42, 16);
        g.box('#ffb45b', x + 35, FLOOR - 32, 11, 15);
        g.box('#fdd577', x + 44, FLOOR - 27, 5, 11);
      }
    }
  };
}
