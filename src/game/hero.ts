/**
 * Animated hero renderer.
 * Supports four running poses, jump, fall, fire and damage.
 */

import type { GameRuntime } from './runtimeTypes';
import { PH, W } from './config';

import {
  marioFrame,
  type HeroPose
} from './heroArt';

const GAIT: HeroPose[] = [
  'run1',
  'run2',
  'run3',
  'run4'
];

export function registerHero(g: GameRuntime): void {

  g.drawHero = (screenX: number) => {

    const hurt = g.phase === 'burn';

    const airborne =
      !g.grounded && g.phase === 'run';

    const blinking = g.time % 4.3 > 4.18;

    const pose: HeroPose = hurt
      ? 'hurt'
      : airborne
        ? g.vy < 25
          ? 'jump'
          : 'fall'
        : g.fireCooldown > 2.12
          ? 'fire'
          : GAIT[
              Math.floor(g.runFrame * 0.66) %
              GAIT.length
            ];

    // A subtle bounce makes the footsteps less mechanical.

    const bob =
      !hurt &&
      !airborne &&
      g.phase === 'run' &&
      Math.abs(Math.sin(g.runFrame * 0.65)) > 0.8
        ? -1
        : 0;

    g.ctx.save();

    if (hurt) {

      g.ctx.translate(
        Math.round(screenX + W / 2),
        Math.round(g.y + PH / 2)
      );

      g.ctx.rotate(
        Math.sin(g.phaseTime * 15) * 0.18
      );

      g.ctx.translate(-W / 2, -PH / 2);

    } else {

      g.ctx.translate(
        Math.round(screenX) - 1,
        Math.round(g.y) - 2 + bob
      );
    }

    g.ctx.drawImage(
      marioFrame(pose, blinking),
      0,
      0
    );

    // Existing damage feedback is preserved.

    if (hurt) {

      for (let i = 0; i < 6; i++) {

        const flameHeight =
          10 +
          Math.sin(g.time * 18 + i) * 6;

        g.box(
          i % 2 ? '#ffdd48' : '#ff5b28',
          i * 5,
          36 - flameHeight,
          5,
          flameHeight + 8
        );
      }
    }

    g.ctx.restore();
  };
}
