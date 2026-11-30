
/**
 * Hero sprite renderer.
 * Preserves original physics and movement.
 */
import type { GameRuntime } from './runtimeTypes';
import { PH, W } from './config';

export function registerHero(g: GameRuntime): void {
  g.drawHero = (sx: number) => {
      const burning = g.phase === 'burn';
      const bouncing = !g.grounded && g.phase === 'run';
      const stride = g.grounded ? Math.round(Math.sin(g.runFrame) * 4)
          : 3;
      g.ctx.save();
      if (burning) {
          g.ctx.translate(Math.round(sx + W / 2), Math.round(g.y + PH / 2));
          g.ctx.rotate(Math.sin(g.phaseTime * 15) * 0.18);
          g.ctx.translate(-W / 2, -PH / 2);
      }
      else {
          g.ctx.translate(Math.round(sx), Math.round(g.y));
      }
      g.ctx.drawImage(burning ? g.heroBurn : Math.floor(g.time * 6) % 33 === 0 ? g.heroBlink : g.heroNormal, 0, 0);
      g.box('#e03d31', 2, 21 + (bouncing ? -5 : stride), 5, 10);
      g.box(
        '#fff7e6',
        1, 29 + (bouncing ? -5 : stride), 6, 5);
      g.box('#e03d31', 25, 21 - (bouncing ? 5 : stride), 5, 9);
      g.box(
        '#fff7e6',
        25, 28 - (bouncing ? 5 : stride), 5, 5);
      // Jump pose
      if (bouncing) {
          g.box('#264fc4', 5, 32, 7, 6);
          g.box('#264fc4', 21, 30, 7, 8);
          g.box('#43313a', 2, 36, 12, 5);
          g.box('#43313a', 20, 36, 11, 5);
      }
      else {
          // Running legs
          g.box('#264fc4', 6 + stride, 32, 7, 7);
          g.box('#264fc4', 19 - stride, 32, 7, 7);
          // Running boots
          g.box('#43313a', 3 + stride, 38, 12, 4);
          g.box('#43313a', 17 - stride, 38, 12, 4);
      }
      // Burning animation
      if (burning) {
          for (let i = 0; i < 6; i++) {
              const h = 10 +
                  Math.sin(g.time * 18 + i) * 6;
              g.box(i % 2
                  ? '#ffdd48'
                  : '#ff5b28', i * 5, 36 - h, 5, h + 8);
          }
      }
      g.ctx.restore();
  };
}
