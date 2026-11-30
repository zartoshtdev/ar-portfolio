/**
 * frame module.
 * Uses shared GameRuntime state.
 */
import type { GameRuntime } from './runtimeTypes';
import { FLOOR } from './config';

export function registerFrame(g: GameRuntime): void {
  g.draw = () => {
      const cam = g.camX();
      g.drawBackdrop(cam);
      g.drawTerrain(cam);
      // Bricks and question blocks
      for (const block of g.level.blocks) {
          if (block.x + 20 > cam &&
              block.x < cam + g.viewW) {
              g.drawBlock(block.x - cam, block.y, block.kind === 'question');
          }
      }
      // Moving platforms
      for (const ledge of g.level.ledges) {
          const py = ledge.y +
              Math.sin(g.time * 1.4 + ledge.x) *
                  (ledge.swing ?? 0);
          g.box('#57435c', ledge.x - cam, py, ledge.w, 12);
          g.box('#f7bd72', ledge.x - cam + 2, py + 2, ledge.w - 4, 5);
          for (let i = 12; i < ledge.w; i += 20) {
              g.box('#8e6171', ledge.x - cam + i, py + 8, 7, 3);
          }
      }
      // Pipes
      g.level.pipes.forEach(p => g.drawPipe(p, cam));
      // Animated fire traps
      g.level.flames.forEach(f => {
          const active = Math.sin(g.time * 3.3 + f.offset) >
              0.18;
          g.box('#633c3c', f.x - cam, FLOOR - 7, 22, 7);
          if (active) {
              for (let i = 0; i < 4; i++) {
                  const h = 25 +
                      Math.sin(g.time * 11 + i * 1.9) * 13;
                  g.box(i % 2
                      ? '#ffdc50'
                      : '#ff5b30', f.x - cam + i * 5 + 1, FLOOR - h, 6, h);
              }
          }
      });
      // Enemies
      g.enemies.forEach(e => g.drawEnemy(e, cam));
      // Animated coins
      g.level.coins.forEach((cx, i) => {
          if (g.got.has(i))
              return;
          const sy = FLOOR -
              72 -
              (i % 3) * 11 +
              Math.sin(g.time * 4.5 + i) * 2;
          const sx = cx - cam;
          g.box('#a97328', sx - 1, sy - 1, 14, 18);
          g.box('#ffda4e', sx + 1, sy + 1, 10, 14);
          g.box('#fff3a2', sx + 5, sy + 3, 3, 9);
      });
      // Moving fireballs
      for (const s of g.shots) {
          g.box('#d94c27', s.x - cam - 2, s.y - 2, 12, 12);
          g.box('#ffd04c', s.x - cam, s.y, 8, 8);
          g.box('#fff3bc', s.x - cam + 2, s.y + 2, 4, 4);
      }
      // ====================================================
      // FINAL FLAG / CASTLE
      // ====================================================
      g.box('#f4f0e8', g.level.end - cam - 70, FLOOR - 157, 4, 157);
      g.box('#e75145', g.level.end - cam - 66, FLOOR - 156, 40, 22);
      g.box('#ffde65', g.level.end - cam - 64, FLOOR - 154, 17, 7);
      g.box('#eed9b0', g.level.end - cam + 3, FLOOR - 104, 65, 104);
      g.box('#af6671', g.level.end - cam + 11, FLOOR - 116, 50, 16);
      g.box('#4d3850', g.level.end - cam + 22, FLOOR - 50, 24, 50);
      // Player
      if (g.phase !== 'finish') {
          g.drawHero(g.x - cam);
      }
      // Particles
      for (const p of g.particles) {
          g.box(p.color, p.x - cam, p.y, p.size, p.size);
      }
      // ====================================================
      // COURSE CLEAR EFFECT
      // ====================================================
      if (g.phase === 'finish') {
          g.drawHero(g.x - cam);
          g.box('#fff4bb', Math.max(8, g.viewW / 2 - 80), 64, 160, 30);
          g.ctx.fillStyle = '#3c314a';
          g.ctx.font = 'bold 12px monospace';
          g.ctx.fillText('COURSE CLEAR!', Math.max(18, g.viewW / 2 - 61), 83);
      }
      // ====================================================
      // DEATH EFFECT
      // ====================================================
      if (g.phase === 'burn') {
          g.box('#f8d45e', g.x - cam - 16, Math.max(30, g.y - 45), 67, 20);
          g.ctx.fillStyle = '#443042';
          g.ctx.font = 'bold 12px monospace';
          g.ctx.fillText('OUCH!', g.x - cam - 4, Math.max(44, g.y - 31));
      }
  };
}
