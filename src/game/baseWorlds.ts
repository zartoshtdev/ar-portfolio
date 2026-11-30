/**
 * Fictional military-base arcade scenery.
 *
 * Green-white-red flags, stylized portraits,
 * armed pixel guards and an underground finale.
 *
 * No real installation maps or tactical information.
 * Enemies use non-graphic arcade defeat effects.
 */

import type { GameRuntime } from './runtimeTypes';
import { FLOOR, H } from './config';
import { LEVELS } from './levels';

const WALL = [
  '#a68f77',
  '#334957',
  '#435269',
  '#47425f'
];

const LIGHT = [
  '#f4db9d',
  '#88e2df',
  '#f7bb86',
  '#c7a7f3'
];

type Box = GameRuntime['box'];

// ------------------------------------------------------------
// IRANIAN FLAG - PIXEL ART
// ------------------------------------------------------------

function iranFlag(
  b: Box,
  x: number,
  y: number,
  width = 42
) {
  const band = Math.round(width * 2 / 9);

  // Flagpole.
  b(
    '#dee5e8',
    x - 3,
    y - 2,
    2,
    band * 3 + 7
  );

  // Tricolor.
  b('#23965e', x, y, width, band);
  b('#fff9ef', x, y + band, width, band);
  b('#d84448', x, y + band * 2, width, band);

  // Simplified central emblem.
  b(
    '#c63b41',
    x + Math.floor(width / 2) - 2,
    y + band + 1,
    4,
    band - 2
  );

  b(
    '#e7c8bb',
    x + Math.floor(width / 2) - 1,
    y + band + 1,
    2,
    band - 2
  );
}

// ------------------------------------------------------------
// STYLIZED LEADER PORTRAITS
// ------------------------------------------------------------

function portrait(
  b: Box,
  x: number,
  y: number,
  tone: number
) {
  // Frame.
  b('#1f2530', x - 3, y - 3, 38, 45);
  b('#b6a788', x - 1, y - 1, 34, 41);
  b('#63717a', x + 2, y + 2, 28, 34);

  // Stylized portrait rather than a real photograph.
  b('#272935', x + 9, y + 8, 16, 11);

  b(
    tone % 2 ? '#e8c6aa' : '#cfa98b',
    x + 11,
    y + 14,
    13,
    13
  );

  b('#34323a', x + 11, y + 24, 13, 8);

  b(
    tone % 2 ? '#2e404d' : '#40404c',
    x + 6,
    y + 31,
    23,
    5
  );
}

// ------------------------------------------------------------
// ARMED PIXEL GUARDS
// ------------------------------------------------------------

function guard(
  b: Box,
  x: number,
  y: number,
  heavy: boolean,
  t: number
) {
  const march =
    Math.sin(t * 3.3) > 0 ? 2 : -2;

  // Uniform and protective vest.
  b('#252d2c', x + 4, y + 8, 20, 19);

  b(
    heavy ? '#536453' : '#71866a',
    x + 5,
    y + 7,
    18,
    16
  );

  // Helmet and face.
  b('#303b37', x + 6, y + 2, 16, 5);
  b('#d4a17a', x + 10, y + 7, 10, 6);

  // Side-view fictional rifle silhouette.
  b('#293833', x + 3, y + 14, 22, 4);
  b('#53675b', x + 20, y + 12, 13, 3);
  b('#303936', x + 29, y + 11, 4, 3);

  // Walking animation.
  b('#202d2b', x + 6, y + 22, 6, 5 + march);
  b('#202d2b', x + 17, y + 22, 6, 5 - march);

  // Uniform detail.
  b('#c7ad62', x + 11, y + 15, 2, 3);
}

// ------------------------------------------------------------
// FINAL INFIRMARY
// ------------------------------------------------------------

function medicalRoom(
  b: Box,
  x: number,
  y: number,
  light: boolean
) {
  // Background chamber.
  b('#1d263a', x - 16, y - 86, 162, 87);
  b('#65758b', x - 11, y - 80, 153, 78);

  // Medical bed.
  b('#b4c0cf', x + 3, y - 36, 106, 11);
  b('#354559', x + 6, y - 26, 105, 18);

  // Pillow.
  b('#d3e3ed', x + 10, y - 35, 28, 8);

  // Fictional cleric patient.
  b('#e1d5c8', x + 19, y - 45, 18, 13);
  b('#242c37', x + 20, y - 50, 18, 7);

  // Robe and blanket.
  b('#eee8dd', x + 32, y - 31, 69, 8);
  b('#f7f1e4', x + 26, y - 21, 74, 2);

  // Bed legs.
  b('#bac8d1', x + 15, y - 4, 6, 20);
  b('#bac8d1', x + 103, y - 4, 6, 20);

  // Adjacent launch-control system.
  b('#273548', x + 115, y - 73, 20, 48);

  b(
    light ? '#78f1c1' : '#ee8d75',
    x + 119,
    y - 65,
    12,
    15
  );

  b('#bdc9d9', x + 122, y - 42, 8, 8);
}

// ------------------------------------------------------------
// REGISTER EXTRA ENVIRONMENTS
// ------------------------------------------------------------

export function registerBaseWorlds(
  g: GameRuntime
): void {

  const oldBackdrop = g.drawBackdrop;
  const oldTerrain = g.drawTerrain;
  const oldEnemy = g.drawEnemy;
  const oldFrame = g.draw;
  const oldStep = g.step;

  // ----------------------------------------------------------
  // ENVIRONMENT RENDERER
  // ----------------------------------------------------------

  g.drawBackdrop = (cam: number) => {

    const s = g.levelIndex - 3;

    if (s < 0) {
      oldBackdrop(cam);
      return;
    }

    const b = g.box;

    const skies = [
      '#cbbca5',
      '#253947',
      '#344353',
      '#24283d'
    ];

    b(skies[s], 0, 0, g.viewW, H);
    b(WALL[s], 0, FLOOR - 38, g.viewW, 38);

    // Parallax scenery.
    for (
      let i = -2;
      i < Math.ceil(g.viewW / 186) + 3;
      i++
    ) {

      const x = Math.round(
        i * 186 - (cam * 0.14) % 186
      );

      if (s === 0) {

        // Desert perimeter.
        b('#c7b38e', x, FLOOR - 77, 150, 75);
        b('#e5d0a1', x + 14, FLOOR - 59, 110, 54);

        // Watchtower.
        b('#34463e', x + 90, FLOOR - 154, 11, 156);
        b('#5b6651', x + 70, FLOOR - 157, 51, 8);

        iranFlag(
          b,
          x + 88,
          FLOOR - 191,
          40
        );

      } else if (s === 1) {

        // Underground corridor.
        b('#1c2e3c', x, 0, 157, FLOOR);

        // Structural columns.
        b('#5c7883', x + 7, 14, 11, FLOOR - 17);
        b('#5c7883', x + 139, 14, 11, FLOOR - 17);

        // Pipes.
        b('#76a0ab', x, 21, 153, 9);

        // Secure door.
        b('#263d4a', x + 39, 54, 80, FLOOR - 75);
        b('#64c9c3', x + 49, 65, 63, 4);

        iranFlag(b, x + 82, 37, 35);

      } else if (s === 2) {

        // Fictional missile gallery.
        b('#1c2e40', x + 10, 12, 146, FLOOR - 8);

        // Industrial supports.
        b('#778a96', x + 26, 18, 12, FLOOR - 17);
        b('#879dad', x + 131, 18, 12, FLOOR - 17);

        // Abstract missile silhouette.
        b('#586d7e', x + 63, 79, 32, FLOOR - 91);
        b('#b6bdc7', x + 67, 80, 24, 90);
        b('#dadce5', x + 72, 56, 14, 30);
        b('#e1b76e', x + 71, 130, 17, 6);

        iranFlag(b, x + 18, 39, 34);

      } else {

        // Final command and portrait corridor.
        b('#252c44', x + 10, 11, 150, FLOOR - 15);
        b('#67768b', x + 20, 16, 130, 9);
        b('#19263b', x + 27, 52, 117, 76);

        portrait(b, x + 39, 64, i);
        portrait(b, x + 96, 64, i + 1);

        b('#c9b77d', x + 25, FLOOR - 46, 115, 10);
      }
    }

    // Emergency lights.
    if (
      s > 0 &&
      Math.sin(g.time * 4) > 0
    ) {
      for (
        let x = 26;
        x < g.viewW;
        x += 160
      ) {
        b('#ff876d', x, 17, 9, 5);
      }
    }
  };

  // ----------------------------------------------------------
  // INDUSTRIAL TERRAIN
  // ----------------------------------------------------------

  g.drawTerrain = (cam: number) => {

    const s = g.levelIndex - 3;

    if (s < 0) {
      oldTerrain(cam);
      return;
    }

    const b = g.box;
    const from = Math.floor(cam / 20) - 1;

    for (
      let i = from;
      i < from + Math.ceil(g.viewW / 20) + 3;
      i++
    ) {
      const x = Math.round(i * 20 - cam);

      if (g.atPit(i * 20 + 10)) {

        b('#171e2a', x, FLOOR, 20, H - FLOOR);

        b(
          '#e4895a',
          x,
          FLOOR + 23 +
            2 * Math.sin(g.time * 6 + i),
          20,
          18
        );

        continue;
      }

      b('#222b39', x, FLOOR, 20, H - FLOOR);

      b(
        s ? '#556779' : '#97816b',
        x + 1,
        FLOOR + 3,
        18,
        H - FLOOR - 6
      );

      b(
        '#a1b5b5',
        x + 1,
        FLOOR + 3,
        18,
        3
      );

      b(
        '#1c2532',
        x + 17,
        FLOOR + 5,
        2,
        H - FLOOR - 8
      );

      b(
        '#d6c1a1',
        x + 5,
        FLOOR + 20,
        2,
        2
      );
    }
  };

  // ----------------------------------------------------------
  // GUARD RENDERING
  // ----------------------------------------------------------

  g.drawEnemy = (enemy, cam) => {

    if (g.levelIndex < 3) {
      oldEnemy(enemy, cam);
      return;
    }

    if (!enemy.alive) return;

    const x = Math.round(
      enemy.x -
      cam +
      Math.sin(g.time * 1.7 + enemy.phase) * 7
    );

    const y =
      FLOOR -
      (enemy.kind === 'shell' ? 27 : 23);

    guard(
      g.box,
      x,
      y,
      enemy.kind === 'shell',
      g.time + enemy.phase
    );
  };

  // ----------------------------------------------------------
  // HUD AND FINALE
  // ----------------------------------------------------------

  g.draw = () => {

    oldFrame();

    const s = g.levelIndex - 3;

    if (s < 0) return;

    const b = g.box;

    // Sector indicator.
    b('#192b37', 8, 8, 163, 21);
    b(LIGHT[s], 10, 10, 3, 17);

    g.ctx.fillStyle = '#ffffff';
    g.ctx.font = 'bold 10px monospace';

    g.ctx.fillText(
      `${s + 1}/4 ${g.level.name}`,
      19,
      22
    );

    if (s !== 3) return;

    const x = Math.round(
      g.level.end - g.camX() - 35
    );

    if (x > -170 && x < g.viewW + 40) {

      medicalRoom(
        b,
        x,
        FLOOR - 16,
        g.phase === 'finish'
      );

      // Security terminal beside the room.
      b('#1b2639', x - 27, FLOOR - 97, 22, 97);

      b(
        g.phase === 'finish'
          ? '#58e4ad'
          : '#ff936e',
        x - 24,
        FLOOR - 86,
        16,
        19
      );

      b(
        '#d4dfee',
        x - 23,
        FLOOR - 57,
        15,
        7
      );
    }

    if (g.phase !== 'finish') return;

    // Mario's EMP tool disables the security terminal.
    // It does not target the patient.

    const hx = Math.round(
      g.x - g.camX() + 27
    );

    b(
      '#9fb3bc',
      hx,
      g.y + 18,
      12,
      7
    );

    b(
      '#6cffe2',
      hx + 12,
      g.y + 20,
      27,
      3
    );

    const bx = Math.max(
      6,
      (g.viewW - 216) / 2
    );

    b('#11293c', bx, 45, 216, 54);
    b('#4ae0b0', bx + 2, 47, 212, 3);

    g.ctx.fillStyle = '#ecfff8';
    g.ctx.font = 'bold 13px monospace';

    g.ctx.fillText(
      'LAUNCH DISABLED',
      bx + 26,
      70
    );

    g.ctx.font = '10px monospace';

    g.ctx.fillText(
      'MISSION COMPLETE',
      bx + 44,
      88
    );
  };

  // Keep the final scene visible longer.

  g.step = (dt: number) => {

    if (
      g.levelIndex === LEVELS.length - 1 &&
      g.phase === 'finish' &&
      g.phaseTime < 4.8
    ) {
      g.time += dt;
      g.phaseTime += dt;
      return;
    }

    oldStep(dt);
  };
}
