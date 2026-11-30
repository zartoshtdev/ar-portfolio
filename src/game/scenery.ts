/**
 * Reusable pixel-art scenery.
 * No external images or animation-frame allocations.
 */

import type { GameRuntime } from './runtimeTypes';
import { FLOOR, H } from './config';

type Box = GameRuntime['box'];

// ------------------------------------------------------------
// CLASSIC PIXEL CLOUD
// ------------------------------------------------------------

export function cloud(
  box: Box,
  x: number,
  y: number,
  scale = 1
): void {

  const p = (
    color: string,
    px: number,
    py: number,
    w: number,
    h: number
  ) => box(
    color,
    x + px * scale,
    y + py * scale,
    w * scale,
    h * scale
  );

  const outline = '#416da8';

  p(outline, 7, 12, 51, 18);
  p(outline, 13, 7, 19, 17);
  p(outline, 29, 1, 20, 27);
  p(outline, 42, 9, 12, 20);

  p('#ffffff', 9, 13, 47, 14);
  p('#ffffff', 15, 8, 18, 16);
  p('#ffffff', 31, 3, 16, 23);
  p('#ffffff', 44, 11, 8, 15);

  p('#d4ecfb', 10, 24, 46, 3);
  p('#c0ddf5', 15, 21, 6, 3);
  p('#c0ddf5', 42, 19, 7, 3);
  p('#fffdf6', 21, 10, 8, 3);
}

// ------------------------------------------------------------
// GREEN PIXEL HILLS
// ------------------------------------------------------------

export function hill(
  box: Box,
  x: number,
  bottom: number,
  width: number,
  height: number
): void {

  const step = 4;
  const center = x + width / 2;

  for (let row = 0; row < height; row += step) {

    const down = (row + step) / height;

    const halfWidth =
      width * (0.09 + 0.42 * down);

    const sy =
      bottom - height + row;

    box(
      '#195a42',
      center - halfWidth - 2,
      sy,
      halfWidth * 2 + 4,
      step + 1
    );

    box(
      '#49b953',
      center - halfWidth,
      sy,
      halfWidth * 2,
      step
    );

    box(
      '#80d85e',
      center - halfWidth + 6,
      sy,
      Math.max(2, halfWidth * 0.45),
      step
    );
  }

  box(
    '#2d9c4c',
    center - width * 0.33,
    bottom - height * 0.41,
    width * 0.17,
    5
  );

  box(
    '#297343',
    center - 10,
    bottom - height * 0.39,
    4,
    13
  );

  box(
    '#297343',
    center + 6,
    bottom - height * 0.39,
    4,
    13
  );

  box(
    '#d4ec65',
    center - 12,
    bottom - height + 11,
    5,
    3
  );
}

// ------------------------------------------------------------
// THREE-PEAK PIXEL BUSH
// ------------------------------------------------------------

export function bush(
  box: Box,
  x: number,
  bottom: number
): void {

  const bump = (
    px: number,
    h: number,
    w: number
  ) => {

    box('#1d6948', x + px, bottom - h, w, h);

    box(
      '#36ab52',
      x + px + 3,
      bottom - h + 3,
      w - 6,
      h - 3
    );

    box(
      '#66d96d',
      x + px + 7,
      bottom - h + 5,
      w * 0.37,
      4
    );
  };

  bump(0, 17, 30);
  bump(19, 28, 33);
  bump(43, 20, 27);

  box('#194f41', x, bottom - 4, 70, 4);
  box('#9cf06f', x + 13, bottom - 10, 5, 3);
  box('#195d45', x + 48, bottom - 15, 4, 5);
}

// ------------------------------------------------------------
// CRYSTAL UNDERGROUND
// ------------------------------------------------------------

export function cave(
  box: Box,
  x: number,
  offset: number
): void {

  box('#241d3e', x + 20, 0, 24, FLOOR - 28);
  box('#67558e', x + 22, 0, 19, FLOOR - 32);
  box('#8e7bba', x + 24, 0, 5, FLOOR - 34);

  box('#2f2749', x - 1, 0, 110, 21);
  box('#7762a7', x + 1, 0, 105, 16);

  for (let j = 0; j < 5; j++) {

    const xx = x + j * 24;

    box('#49365f', xx + 1, 5, 19, 2);
    box('#8f7cb3', xx + 11, 12, 4, 3);
  }

  const cx = x + 62;

  const height =
    32 +
    Math.round(Math.abs(Math.sin(offset)) * 26);

  box(
    '#1f2447',
    cx,
    FLOOR - height - 12,
    23,
    height + 12
  );

  box(
    '#64c9db',
    cx + 4,
    FLOOR - height - 4,
    15,
    height
  );

  box(
    '#c1f8f0',
    cx + 6,
    FLOOR - height,
    4,
    height - 7
  );

  box(
    '#3785a7',
    cx + 13,
    FLOOR - height,
    4,
    height - 4
  );

  box(
    '#e3fff5',
    cx - 6,
    FLOOR - height - 10,
    5,
    5
  );

  box(
    '#86ddea',
    cx - 3,
    FLOOR - height - 12,
    3,
    3
  );
}

// ------------------------------------------------------------
// LAVA CASTLE
// ------------------------------------------------------------

export function fortress(
  box: Box,
  x: number,
  offset: number
): void {

  box('#482b4c', x, FLOOR - 117, 113, 117);
  box('#8e4858', x + 4, FLOOR - 111, 105, 107);
  box('#bf6464', x + 7, FLOOR - 107, 98, 10);

  for (let row = 0; row < 6; row++) {

    for (let col = 0; col < 6; col++) {

      const px =
        x +
        8 +
        col * 17 +
        (row % 2 ? 8 : 0);

      box(
        '#62384e',
        px,
        FLOOR - 92 + row * 18,
        13,
        2
      );
    }
  }

  for (let i = 0; i < 5; i++) {

    box(
      '#352a43',
      x + i * 25,
      FLOOR - 137,
      17,
      24
    );

    box(
      '#c16c70',
      x + i * 25 + 2,
      FLOOR - 135,
      13,
      15
    );
  }

  box('#362840', x + 47, FLOOR - 65, 21, 65);
  box('#ffd47a', x + 51, FLOOR - 62, 13, 45);
  box('#f27d4d', x + 55, FLOOR - 61, 5, 36);
  box('#362840', x + 50, FLOOR - 14, 17, 14);

  if (Math.sin(offset) > 0.2) {

    box(
      '#ffe59e',
      x + 54,
      FLOOR - 68,
      8,
      5
    );
  }

  box('#f7a16b', x + 18, 49, 71, 7);
  box('#e8a884', x + 37, 37, 34, 13);
  box('#2a2243', x + 8, H - 4, 95, 4);
}
