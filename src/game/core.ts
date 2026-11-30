/**
 * core module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import type { Enemy } from './types';
import { FLOOR, PH, W, H, JUMP_V } from './config';

export function registerCore(g: GameRuntime): void {
  g.box = (color: string, px: number, py: number, w: number, h: number) => {
      // Skip invisible pixels without changing game physics.
      if (px + w < 0 ||
          px > g.viewW ||
          py + h < 0 ||
          py > H)
          return;
      g.ctx.fillStyle = color;
      g.ctx.fillRect(Math.round(px), Math.round(py), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  };

  g.overlap = (ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number) => ax < bx + bw &&
      ax + aw > bx &&
      ay < by + bh &&
      ay + ah > by;

  g.atPit = (center: number) => g.level.pits.some(p => center >= p.a && center < p.b);

  g.camX = () => Math.max(0, g.x - g.viewW * 0.29);

  g.burst = (px: number, py: number, colors: string[], count = 14) => {
      for (let n = 0; n < count && g.particles.length < 100; n++) {
          const angle = n * 2.3999;
          const speed = 45 + (n % 5) * 22;
          g.particles.push({
              x: px,
              y: py,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 68,
              ttl: 0.36 + (n % 5) * 0.11,
              color: colors[n % colors.length],
              size: 2 + (n % 3) * 2
          });
      }
  };

  g.kill = (e: Enemy, byFire: boolean) => {
      e.alive = false;
      e.defeatedAt = g.time;
      g.coins += byFire ? 3 : 2;
      g.burst(e.x + 13, FLOOR - 14, byFire
          ? ['#ffcd49', '#ff682d', '#f8f0c3']
          : ['#ffe98c', '#ffffff', '#9e6de8'], 12);
      g.notice = byFire ? '+3 FIRE!' : '+2 STOMP!';
      g.noticeUntil = g.time + 1.5;
      g.emitHud();
  };

  g.burn = () => {
      if (g.phase !== 'run')
          return;
      g.phase = 'burn';
      g.phaseTime = 0;
      g.vy = -140;
      g.burst(g.x + W / 2, g.y + PH / 2, ['#ffdb42', '#ff6333', '#ff2e45'], 32);
      g.notice = 'OUCH!';
      g.noticeUntil = g.time + 1.6;
      g.emitHud();
  };

  g.jump = () => {
      if (!g.grounded || g.phase !== 'run')
          return;
      g.vy = JUMP_V;
      g.grounded = false;
      g.burst(g.x + W / 2, g.y + PH - 2, ['#ead7b2', '#fff8d1'], 4);
  };
}
