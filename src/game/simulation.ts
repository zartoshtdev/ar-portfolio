/**
 * simulation module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import { FLOOR, PH, W, H, GRAV, SPEED } from './config';
import { LEVELS } from './levels';

export function registerSimulation(g: GameRuntime): void {
  g.step = (dt: number) => {
      g.time += dt;
      if (g.notice && g.time > g.noticeUntil) {
          g.notice = '';
          g.emitHud();
      }
      g.phaseTime += dt;
      g.runFrame += dt * 12;
      // Particle movement
      g.particles.forEach(p => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 180 * dt;
          p.ttl -= dt;
      });
      g.particles = g.particles.filter(p => p.ttl > 0);
      // ====================================================
      // BURNING / DEATH ANIMATION
      // ====================================================
      if (g.phase === 'burn') {
          g.y += g.vy * dt;
          g.vy += GRAV * dt;
          if (g.phaseTime > 1.4) {
              g.lives -= 1;
              if (g.lives < 1) {
                  g.lives = 3;
                  g.coins = 0;
                  g.levelIndex = 0;
              }
              g.loadStage();
          }
          return;
      }
      // ====================================================
      // LEVEL COMPLETION
      // ====================================================
      if (g.phase === 'finish') {
          if (g.phaseTime > 1.2) {
              g.levelIndex =
                  (g.levelIndex + 1) % LEVELS.length;
              g.loadStage();
          }
          return;
      }
      g.fireCooldown = Math.max(0, g.fireCooldown - dt);
      // ====================================================
      // AUTOMATIC FIREBALL ATTACK
      // ====================================================
      const targetEnemy = g.enemies.find(e => {
          const ex = e.x +
              Math.sin(g.time * 1.7 + e.phase) * 7;
          return (e.alive &&
              e.kind !== 'shell' &&
              ex - (g.x + W) > 55 &&
              ex - (g.x + W) < 155);
      });
      if (targetEnemy &&
          g.fireCooldown === 0 && g.grounded) {
          g.shots.push({
              x: g.x + W,
              y: g.y + PH - 16,
              life: 1.1
          });
          g.fireCooldown = 2.3;
          g.burst(g.x + W, g.y + PH - 14, ['#ffe86d', '#ff752c'], 4);
      }
      // ====================================================
      // AUTOMATIC OBSTACLE DETECTION
      // ====================================================
      if (g.grounded) {
          const front = g.x + W;
          const pipeNear = g.level.pipes.some(p => p.x - front > 0 &&
              p.x - front < 55);
          const gapNear = g.level.pits.some(p => p.a - front > 0 &&
              p.a - front < 30);
          const fireNear = g.level.flames.some(f => f.x - front > 0 &&
              f.x - front < 60);
          const enemyNear = g.enemies.some(e => {
              if (!e.alive)
                  return false;
              const ex = e.x +
                  Math.sin(g.time * 1.7 + e.phase) * 7;
              return (ex - front > 0 &&
                  ex - front <
                      (e.kind === 'shell' ? 73 : 54));
          });
          if (pipeNear ||
              gapNear ||
              fireNear ||
              enemyNear) {
              g.jump();
          }
      }
      // ====================================================
      // RUNNING DUST
      // ====================================================
      if (g.grounded &&
          g.time - g.lastDust > 0.13) {
          g.lastDust = g.time;
          g.burst(g.x + 4, g.y + PH - 2, ['#f6e1bb', '#e2c99f'], 2);
      }
      // ====================================================
      // GRAVITY / MOVEMENT
      // ====================================================
      const oldBottom = g.y + PH;
      g.x += SPEED * dt;
      g.vy += GRAV * dt;
      g.y += g.vy * dt;
      g.grounded = false;
      // Ground collision
      if (!g.atPit(g.x + W / 2) &&
          g.vy >= 0 &&
          oldBottom <= FLOOR + 4 &&
          g.y + PH >= FLOOR) {
          g.y = FLOOR - PH;
          g.vy = 0;
          g.grounded = true;
      }
      // ====================================================
      // PIPE COLLISION
      // ====================================================
      for (const p of g.level.pipes) {
          const top = FLOOR - p.h;
          if (!g.overlap(g.x, g.y, W, PH, p.x, top, p.w, p.h))
              continue;
          if (g.vy >= 0 &&
              oldBottom <= top + 7) {
              g.y = top - PH;
              g.vy = 0;
              g.grounded = true;
          }
          else {
              g.burn();
              break;
          }
      }
      if (g.phase !== 'run')
          return;
      // ====================================================
      // MOVING PLATFORM COLLISION
      // ====================================================
      for (const p of g.level.ledges) {
          const top = p.y +
              Math.sin(g.time * 1.4 + p.x) *
                  (p.swing ?? 0);
          if (g.vy >= 0 &&
              oldBottom <= top + 7 &&
              g.y + PH >= top &&
              g.overlap(g.x, g.y, W, PH, p.x, top, p.w, 12)) {
              g.y = top - PH;
              g.vy = 0;
              g.grounded = true;
          }
      }
      // ====================================================
      // ENEMY COLLISION / STOMP
      // ====================================================
      for (const e of g.enemies) {
          if (!e.alive)
              continue;
          const ex = e.x +
              Math.sin(g.time * 1.7 + e.phase) * 7;
          const eh = e.kind === 'shell' ? 27 : 23;
          const ey = FLOOR - eh;
          if (!g.overlap(g.x + 3, g.y + 3, W - 6, PH - 3, ex, ey, 26, eh))
              continue;
          if (g.vy > 25 &&
              oldBottom <= ey + 9) {
              g.kill(e, false);
              g.vy = -240;
              g.grounded = false;
          }
          else {
              g.burn();
              break;
          }
      }
      if (g.phase !== 'run')
          return;
      // ====================================================
      // FIRE TRAPS
      // ====================================================
      for (const f of g.level.flames) {
          const active = Math.sin(g.time * 3.3 + f.offset) > 0.18;
          if (active &&
              g.overlap(g.x + 5, g.y + 4, W - 10, PH - 5, f.x, FLOOR - 43, 22, 43)) {
              g.burn();
              break;
          }
      }
      if (g.phase !== 'run')
          return;
      // ====================================================
      // FIREBALL PHYSICS / ENEMY DESTRUCTION
      // ====================================================
      g.shots.forEach(s => {
          s.x += dt * 275;
          s.y +=
              Math.sin(g.time * 19 + s.x * 0.03) *
                  0.6;
          s.life -= dt;
          for (const e of g.enemies) {
              if (!e.alive)
                  continue;
              const ex = e.x +
                  Math.sin(g.time * 1.7 + e.phase) * 7;
              const ey = FLOOR -
                  (e.kind === 'shell' ? 27 : 23);
              if (g.overlap(s.x, s.y, 9, 9, ex, ey, 26, 26)) {
                  if (e.kind !== 'shell') {
                      g.kill(e, true);
                  }
                  s.life = 0;
              }
          }
      });
      g.shots = g.shots.filter(s => s.life > 0);
      if (g.shots.length > 6) {
          g.shots = g.shots.slice(-6);
      }
      // ====================================================
      // COLLECT COINS
      // ====================================================
      g.level.coins.forEach((cx, i) => {
          if (g.got.has(i))
              return;
          const cy = FLOOR - 72 - (i % 3) * 11;
          if (Math.abs(g.x + W / 2 - cx) < 19 &&
              Math.abs(g.y + PH / 2 - cy) < 26) {
              g.got.add(i);
              g.coins += 1;
              g.burst(cx, cy, [
                  '#fff9c8',
                  '#ffdd58',
                  '#ff9e2e'
              ], 5);
              g.notice = '+1 COIN';
              g.noticeUntil = g.time + 1.3;
              g.emitHud();
          }
      });
      // ====================================================
      // FALL INTO LAVA / PIT
      // ====================================================
      if (g.y > H - 15 ||
          (g.atPit(g.x + W / 2) &&
              g.y + PH > FLOOR + 30)) {
          g.burn();
          return;
      }
      // ====================================================
      // FINISH LEVEL
      // ====================================================
      if (g.x > g.level.end - 90) {
          g.phase = 'finish';
          g.phaseTime = 0;
          g.notice = 'COURSE CLEAR!';
          g.noticeUntil = g.time + 1.5;
          g.burst(g.level.end - 90, FLOOR - 95, [
              '#ffe589',
              '#ffffff',
              '#7ee8fa'
          ], 24);
          g.emitHud();
      }
  };
}
