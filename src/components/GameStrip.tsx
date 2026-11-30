/* AR MARIO V10.1 - PERFORMANCE OPTIMIZED */
/* AR MARIO V9 - Autonomous Pixel Platformer */

import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

type EnemyKind = 'mushroom' | 'shell' | 'ember';

type EnemySeed = {
  x: number;
  kind: EnemyKind;
};

type Pipe = {
  x: number;
  w: number;
  h: number;
};

type Pit = {
  a: number;
  b: number;
};

type Block = {
  x: number;
  y: number;
  kind: 'brick' | 'question';
};

type Ledge = {
  x: number;
  y: number;
  w: number;
  swing?: number;
};

type Flame = {
  x: number;
  offset: number;
};

type Level = {
  name: string;
  sky: string;
  end: number;
  pits: Pit[];
  pipes: Pipe[];
  enemies: EnemySeed[];
  blocks: Block[];
  ledges: Ledge[];
  flames: Flame[];
  coins: number[];
};

type Enemy = EnemySeed & {
  alive: boolean;
  defeatedAt: number;
  phase: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ttl: number;
  color: string;
  size: number;
};

type Fireball = {
  x: number;
  y: number;
  life: number;
};

type Hud = {
  stage: number;
  coins: number;
  lives: number;
  notice: string;
};

const H = 300;
const FLOOR = 254;
const W = 30;
const PH = 42;

const SPEED = 124;
const GRAV = 860;
const JUMP_V = -385;

// ==========================================================
// THREE REAL GAME LEVELS
// ==========================================================

const LEVELS: Level[] = [
  {
    name: 'SUNNY MEADOW',
    sky: '#8bd4fa',
    end: 2810,

    pits: [
      { a: 790, b: 842 },
      { a: 1610, b: 1669 },
      { a: 2390, b: 2446 }
    ],

    pipes: [
      { x: 315, w: 40, h: 38 },
      { x: 1300, w: 40, h: 49 },
      { x: 2070, w: 44, h: 45 }
    ],

    enemies: [
      { x: 550, kind: 'mushroom' },
      { x: 1060, kind: 'shell' },
      { x: 1470, kind: 'mushroom' },
      { x: 1870, kind: 'mushroom' },
      { x: 2560, kind: 'shell' }
    ],

    blocks: [
      { x: 480, y: 126, kind: 'question' },
      { x: 500, y: 126, kind: 'brick' },
      { x: 1140, y: 124, kind: 'question' },
      { x: 1760, y: 125, kind: 'brick' },
      { x: 2180, y: 112, kind: 'question' }
    ],

    ledges: [
      { x: 918, y: 170, w: 82 },
      { x: 1750, y: 178, w: 78, swing: 9 }
    ],

    flames: [
      { x: 2260, offset: 0.3 }
    ],

    coins: [
      128, 245, 448, 685, 897, 1006, 1160,
      1435, 1540, 1790, 1950, 2170, 2520, 2670
    ]
  },

  {
    name: 'CRYSTAL UNDERGROUND',
    sky: '#342854',
    end: 2910,

    pits: [
      { a: 630, b: 687 },
      { a: 1480, b: 1541 },
      { a: 2220, b: 2280 }
    ],

    pipes: [
      { x: 370, w: 42, h: 43 },
      { x: 1100, w: 42, h: 52 },
      { x: 1840, w: 44, h: 40 }
    ],

    enemies: [
      { x: 820, kind: 'shell' },
      { x: 1320, kind: 'mushroom' },
      { x: 1700, kind: 'shell' },
      { x: 2040, kind: 'mushroom' },
      { x: 2510, kind: 'ember' }
    ],

    blocks: [
      { x: 270, y: 116, kind: 'brick' },
      { x: 290, y: 116, kind: 'question' },
      { x: 945, y: 120, kind: 'question' },
      { x: 1570, y: 112, kind: 'brick' },
      { x: 2380, y: 118, kind: 'question' }
    ],

    ledges: [
      { x: 900, y: 174, w: 90, swing: 10 },
      { x: 2335, y: 165, w: 95 }
    ],

    flames: [
      { x: 1200, offset: 1.4 },
      { x: 2620, offset: 2.6 }
    ],

    coins: [
      130, 250, 480, 735, 900, 1020, 1260,
      1420, 1610, 1770, 1990, 2120, 2350, 2700
    ]
  },

  {
    name: 'LAVA FORTRESS',
    sky: '#b75c68',
    end: 3000,

    pits: [
      { a: 710, b: 770 },
      { a: 1550, b: 1611 },
      { a: 2380, b: 2446 }
    ],

    pipes: [
      { x: 340, w: 42, h: 42 },
      { x: 1020, w: 42, h: 42 },
      { x: 1980, w: 42, h: 48 }
    ],

    enemies: [
      { x: 580, kind: 'ember' },
      { x: 890, kind: 'shell' },
      { x: 1370, kind: 'ember' },
      { x: 1850, kind: 'mushroom' },
      { x: 2240, kind: 'shell' },
      { x: 2660, kind: 'ember' }
    ],

    blocks: [
      { x: 460, y: 125, kind: 'question' },
      { x: 480, y: 125, kind: 'brick' },
      { x: 1200, y: 112, kind: 'brick' },
      { x: 1730, y: 125, kind: 'question' },
      { x: 2530, y: 113, kind: 'question' }
    ],

    ledges: [
      { x: 1150, y: 170, w: 72, swing: 10 },
      { x: 2420, y: 174, w: 70, swing: 7 }
    ],

    flames: [
      { x: 1240, offset: 0.8 },
      { x: 1730, offset: 2.4 },
      { x: 2770, offset: 4.1 }
    ],

    coins: [
      120, 270, 490, 650, 850, 1080, 1190,
      1450, 1700, 1900, 2100, 2280, 2550, 2840
    ]
  }
];

// ==========================================================
// ORIGINAL ANIMATED RETRO HERO SPRITE
// ==========================================================

const HERO: string[] = [
  '.....RRRRRR.....',
  '...RRRRRRRRRR...',
  '..RRRRRRRRRRRR..',
  '..DDDDDDDDD.....',
  '.DDSSSSSDSS.....',
  '.DSSSSSSSSSS....',
  '.DDSSSMSMSSS....',
  '..SSSSMMMMSSS...',
  '...SSSSSSSS.....',
  '....RRRRRR......',
  '..RRRRRRRRRR....',
  '.SSRRBBBBRRSS...',
  '.SSRRBBBBRRSS...',
  '..SSBBBBBBSS....',
  '....BBBBBB......',
  '...BBBBBBBB.....',
  '...BBYBBYBB.....'
];

const HERO_PALETTE: Record<string, string> = {
  R: '#df342f',
  D: '#58372f',
  S: '#f6bd8e',
  M: '#312530',
  B: '#264fc4',
  Y: '#ffe27b'
};

const ENEMY_SPRITE = [
  '..CCCCCCCC..',
  '.CCCCCCCCCC.',
  'CCCCCCCCCCCC',
  'CCWWCCCCWWCC',
  'CCKWCCCCKWCC',
  'CCCCCCCCCCCC',
  '.CCCCCCCCCC.',
  '..DDDDDDDD..'
];

// ==========================================================
// GAME COMPONENT
// ==========================================================

export default function GameStrip() {

  const { theme, reducedMotion } = usePortfolio();

  const canvas = useRef<HTMLCanvasElement>(null);

  const [hud, setHud] = useState<Hud>({
    stage: 1,
    coins: 0,
    lives: 3,
    notice: ''
  });

  useEffect(() => {

    if (theme !== 'mario') return;

    const target = canvas.current;

    if (!target) return;

    const ctx = target.getContext('2d', {
      alpha: false
    });

    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    // ======================================================
    // AR MARIO V10.1 - SPRITE CACHE
    // Static pixels generated only once.
    // Running, jumping and burning animations remain active.
    // ======================================================

    const bakeHero = (
      burning: boolean
    ): HTMLCanvasElement => {

      const image = document.createElement('canvas');

      image.width =
        Math.max(...HERO.map(row => row.length)) * 2;

      image.height = HERO.length * 2 + 1;

      const painter = image.getContext('2d');

      if (!painter) return image;

      const fireColors = [
        '#ff5c2d',
        '#ffd24c',
        '#fef4d4'
      ];

      for (
        let row = 0;
        row < HERO.length;
        row++
      ) {

        for (
          let i = 0;
          i < HERO[row].length;
          i++
        ) {

          const color = HERO_PALETTE[HERO[row][i]];

          if (!color) continue;

          painter.fillStyle = burning
            ? fireColors[(row + i) % 3]
            : color;

          painter.fillRect(
            i * 2,
            row * 2 + 1,
            2,
            2
          );
        }
      }

      return image;
    };

    const heroNormal = bakeHero(false);
    const heroBurn = bakeHero(true);

    // ======================================================
    // ENEMY SPRITE CACHE
    // ======================================================

    const bakeEnemy = (
      kind: 'ember' | 'mushroom'
    ): HTMLCanvasElement => {

      const image = document.createElement('canvas');

      image.width =
        Math.max(
          ...ENEMY_SPRITE.map(row => row.length)
        ) * 2 + 1;

      image.height = ENEMY_SPRITE.length * 2;

      const painter = image.getContext('2d');

      if (!painter) return image;

      const palette: Record<string, string> = {

        C: kind === 'ember'
          ? '#d95155'
          : '#ae704a',

        D: '#583f36',
        W: '#fff4d5',
        K: '#2c2a36'
      };

      for (
        let row = 0;
        row < ENEMY_SPRITE.length;
        row++
      ) {

        for (
          let i = 0;
          i < ENEMY_SPRITE[row].length;
          i++
        ) {

          const color =
            palette[ENEMY_SPRITE[row][i]];

          if (!color) continue;

          painter.fillStyle = color;

          painter.fillRect(
            i * 2 + 1,
            row * 2,
            2,
            2
          );
        }
      }

      return image;
    };

    const enemySprites = {

      mushroom: bakeEnemy('mushroom'),
      ember: bakeEnemy('ember')

    };


    let viewW = 520;
    let redrawStatic: () => void = () => {};

    // ======================================================
    // RESPONSIVE CANVAS
    // ======================================================

    const resize = () => {

      const r = target.getBoundingClientRect();

      viewW = Math.max(
        135,
        Math.round(
          r.width * H / Math.max(1, r.height)
        )
      );

      target.width = viewW;
      target.height = H;

      ctx.imageSmoothingEnabled = false;
      redrawStatic();
    };

    resize();

    const observer = new ResizeObserver(resize);

    observer.observe(target);

    // ======================================================
    // GAME STATE
    // ======================================================

    let levelIndex = 0;
    let level = LEVELS[levelIndex];

    let enemies: Enemy[] = [];
    let got = new Set<number>();

    let particles: Particle[] = [];
    let shots: Fireball[] = [];

    let x = 52;
    let y = FLOOR - PH;
    let vy = 0;

    let grounded = true;

    let time = 0;

    let phase: 'run' | 'burn' | 'finish' = 'run';

    let phaseTime = 0;
    let runFrame = 0;

    let fireCooldown = 0;

    let coins = 0;
    let lives = 3;

    let last = 0;
    let raf = 0;

    let notice = '';
    let noticeUntil = 0;
    let lastDust = 0;

    const emitHud = () => setHud({
      stage: levelIndex + 1,
      coins,
      lives,
      notice
    });

    // ======================================================
    // LEVEL LOADING / RESTART
    // ======================================================

    const loadStage = () => {

      level = LEVELS[levelIndex];

      enemies = level.enemies.map((e, i) => ({
        ...e,
        alive: true,
        defeatedAt: -100,
        phase: i * 1.91
      }));

      got = new Set<number>();

      particles = [];
      shots = [];

      x = 52;
      y = FLOOR - PH;
      vy = 0;

      grounded = true;

      phase = 'run';
      phaseTime = 0;

      fireCooldown = 0;

      notice = '';
      noticeUntil = 0;

      emitHud();
    };

    loadStage();

    // ======================================================
    // PIXEL DRAWING
    // ======================================================

    const box = (
      color: string,
      px: number,
      py: number,
      w: number,
      h: number
    ) => {

      
      // Skip invisible pixels without changing game physics.
      if (
        px + w < 0 ||
        px > viewW ||
        py + h < 0 ||
        py > H
      ) return;

      ctx.fillStyle = color;

      ctx.fillRect(
        Math.round(px),
        Math.round(py),
        Math.max(1, Math.round(w)),
        Math.max(1, Math.round(h))
      );
    };

    const overlap = (
      ax: number,
      ay: number,
      aw: number,
      ah: number,
      bx: number,
      by: number,
      bw: number,
      bh: number
    ) =>
      ax < bx + bw &&
      ax + aw > bx &&
      ay < by + bh &&
      ay + ah > by;

    const atPit = (center: number) =>
      level.pits.some(
        p => center >= p.a && center < p.b
      );

    const camX = () =>
      Math.max(0, x - viewW * 0.29);

    // ======================================================
    // PARTICLE ENGINE
    // ======================================================

    const burst = (
      px: number,
      py: number,
      colors: string[],
      count = 14
    ) => {

      for (
        let n = 0;
        n < count && particles.length < 100;
        n++
      ) {

        const angle = n * 2.3999;
        const speed = 45 + (n % 5) * 22;

        particles.push({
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

    // ======================================================
    // DESTROY ENEMIES
    // ======================================================

    const kill = (e: Enemy, byFire: boolean) => {

      e.alive = false;
      e.defeatedAt = time;

      coins += byFire ? 3 : 2;

      burst(
        e.x + 13,
        FLOOR - 14,
        byFire
          ? ['#ffcd49', '#ff682d', '#f8f0c3']
          : ['#ffe98c', '#ffffff', '#9e6de8'],
        12
      );

      notice = byFire ? '+3 FIRE!' : '+2 STOMP!';
      noticeUntil = time + 1.5;

      emitHud();
    };

    // ======================================================
    // PLAYER DEATH / BURN
    // ======================================================

    const burn = () => {

      if (phase !== 'run') return;

      phase = 'burn';
      phaseTime = 0;

      vy = -140;

      burst(
        x + W / 2,
        y + PH / 2,
        ['#ffdb42', '#ff6333', '#ff2e45'],
        32
      );

      notice = 'OUCH!';
      noticeUntil = time + 1.6;

      emitHud();
    };

    // ======================================================
    // REAL JUMP PHYSICS
    // ======================================================

    const jump = () => {

      if (!grounded || phase !== 'run') return;

      vy = JUMP_V;
      grounded = false;

      burst(
        x + W / 2,
        y + PH - 2,
        ['#ead7b2', '#fff8d1'],
        4
      );
    };

    // ======================================================
    // GAME LOOP / AUTO PILOT
    // ======================================================

    const step = (dt: number) => {

      time += dt;

      if (notice && time > noticeUntil) {
        notice = '';
        emitHud();
      }

      phaseTime += dt;
      runFrame += dt * 12;

      // Particle movement

      particles.forEach(p => {

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        p.vy += 180 * dt;
        p.ttl -= dt;
      });

      particles = particles.filter(
        p => p.ttl > 0
      );

      // ====================================================
      // BURNING / DEATH ANIMATION
      // ====================================================

      if (phase === 'burn') {

        y += vy * dt;
        vy += GRAV * dt;

        if (phaseTime > 1.4) {

          lives -= 1;

          if (lives < 1) {
            lives = 3;
            coins = 0;
            levelIndex = 0;
          }

          loadStage();
        }

        return;
      }

      // ====================================================
      // LEVEL COMPLETION
      // ====================================================

      if (phase === 'finish') {

        if (phaseTime > 1.2) {

          levelIndex =
            (levelIndex + 1) % LEVELS.length;

          loadStage();
        }

        return;
      }

      fireCooldown = Math.max(
        0,
        fireCooldown - dt
      );

      // ====================================================
      // AUTOMATIC FIREBALL ATTACK
      // ====================================================

      const targetEnemy = enemies.find(e => {

        const ex =
          e.x +
          Math.sin(time * 1.7 + e.phase) * 7;

        return (
          e.alive &&
          e.kind !== 'shell' &&
          ex - (x + W) > 55 &&
          ex - (x + W) < 155
        );
      });

      if (
        targetEnemy &&
        fireCooldown === 0 &&
        grounded
      ) {

        shots.push({
          x: x + W,
          y: y + PH - 16,
          life: 1.1
        });

        fireCooldown = 2.3;

        burst(
          x + W,
          y + PH - 14,
          ['#ffe86d', '#ff752c'],
          4
        );
      }

      // ====================================================
      // AUTOMATIC OBSTACLE DETECTION
      // ====================================================

      if (grounded) {

        const front = x + W;

        const pipeNear = level.pipes.some(
          p =>
            p.x - front > 0 &&
            p.x - front < 55
        );

        const gapNear = level.pits.some(
          p =>
            p.a - front > 0 &&
            p.a - front < 30
        );

        const fireNear = level.flames.some(
          f =>
            f.x - front > 0 &&
            f.x - front < 60
        );

        const enemyNear = enemies.some(e => {

          if (!e.alive) return false;

          const ex =
            e.x +
            Math.sin(time * 1.7 + e.phase) * 7;

          return (
            ex - front > 0 &&
            ex - front <
              (e.kind === 'shell' ? 73 : 54)
          );
        });

        if (
          pipeNear ||
          gapNear ||
          fireNear ||
          enemyNear
        ) {
          jump();
        }
      }

      // ====================================================
      // RUNNING DUST
      // ====================================================

      if (
        grounded &&
        time - lastDust > 0.13
      ) {

        lastDust = time;

        burst(
          x + 4,
          y + PH - 2,
          ['#f6e1bb', '#e2c99f'],
          2
        );
      }

      // ====================================================
      // GRAVITY / MOVEMENT
      // ====================================================

      const oldBottom = y + PH;

      x += SPEED * dt;

      vy += GRAV * dt;
      y += vy * dt;

      grounded = false;

      // Ground collision

      if (
        !atPit(x + W / 2) &&
        vy >= 0 &&
        oldBottom <= FLOOR + 4 &&
        y + PH >= FLOOR
      ) {

        y = FLOOR - PH;
        vy = 0;
        grounded = true;
      }

      // ====================================================
      // PIPE COLLISION
      // ====================================================

      for (const p of level.pipes) {

        const top = FLOOR - p.h;

        if (
          !overlap(
            x, y, W, PH,
            p.x, top, p.w, p.h
          )
        ) continue;

        if (
          vy >= 0 &&
          oldBottom <= top + 7
        ) {

          y = top - PH;
          vy = 0;
          grounded = true;

        } else {

          burn();
          break;
        }
      }

      if (phase !== 'run') return;

      // ====================================================
      // MOVING PLATFORM COLLISION
      // ====================================================

      for (const p of level.ledges) {

        const top =
          p.y +
          Math.sin(time * 1.4 + p.x) *
          (p.swing ?? 0);

        if (
          vy >= 0 &&
          oldBottom <= top + 7 &&
          y + PH >= top &&
          overlap(
            x, y, W, PH,
            p.x, top, p.w, 12
          )
        ) {

          y = top - PH;
          vy = 0;
          grounded = true;
        }
      }

      // ====================================================
      // ENEMY COLLISION / STOMP
      // ====================================================

      for (const e of enemies) {

        if (!e.alive) continue;

        const ex =
          e.x +
          Math.sin(time * 1.7 + e.phase) * 7;

        const eh =
          e.kind === 'shell' ? 27 : 23;

        const ey = FLOOR - eh;

        if (
          !overlap(
            x + 3,
            y + 3,
            W - 6,
            PH - 3,
            ex,
            ey,
            26,
            eh
          )
        ) continue;

        if (
          vy > 25 &&
          oldBottom <= ey + 9
        ) {

          kill(e, false);

          vy = -240;
          grounded = false;

        } else {

          burn();
          break;
        }
      }

      if (phase !== 'run') return;

      // ====================================================
      // FIRE TRAPS
      // ====================================================

      for (const f of level.flames) {

        const active =
          Math.sin(time * 3.3 + f.offset) > 0.18;

        if (
          active &&
          overlap(
            x + 5,
            y + 4,
            W - 10,
            PH - 5,
            f.x,
            FLOOR - 43,
            22,
            43
          )
        ) {

          burn();
          break;
        }
      }

      if (phase !== 'run') return;

      // ====================================================
      // FIREBALL PHYSICS / ENEMY DESTRUCTION
      // ====================================================

      shots.forEach(s => {

        s.x += dt * 275;

        s.y +=
          Math.sin(time * 19 + s.x * 0.03) *
          0.6;

        s.life -= dt;

        for (const e of enemies) {

          if (!e.alive) continue;

          const ex =
            e.x +
            Math.sin(time * 1.7 + e.phase) * 7;

          const ey =
            FLOOR -
            (e.kind === 'shell' ? 27 : 23);

          if (
            overlap(
              s.x,
              s.y,
              9,
              9,
              ex,
              ey,
              26,
              26
            )
          ) {

            if (e.kind !== 'shell') {
              kill(e, true);
            }

            s.life = 0;
          }
        }
      });

      shots = shots.filter(
        s => s.life > 0
      );

      if (shots.length > 6) {
        shots = shots.slice(-6);
      }

      // ====================================================
      // COLLECT COINS
      // ====================================================

      level.coins.forEach((cx, i) => {

        if (got.has(i)) return;

        const cy =
          FLOOR - 72 - (i % 3) * 11;

        if (
          Math.abs(x + W / 2 - cx) < 19 &&
          Math.abs(y + PH / 2 - cy) < 26
        ) {

          got.add(i);

          coins += 1;

          burst(
            cx,
            cy,
            [
              '#fff9c8',
              '#ffdd58',
              '#ff9e2e'
            ],
            5
          );

          notice = '+1 COIN';
          noticeUntil = time + 1.3;

          emitHud();
        }
      });

      // ====================================================
      // FALL INTO LAVA / PIT
      // ====================================================

      if (
        y > H - 15 ||
        (
          atPit(x + W / 2) &&
          y + PH > FLOOR + 30
        )
      ) {

        burn();
        return;
      }

      // ====================================================
      // FINISH LEVEL
      // ====================================================

      if (x > level.end - 90) {

        phase = 'finish';
        phaseTime = 0;

        notice = 'COURSE CLEAR!';
        noticeUntil = time + 1.5;

        burst(
          level.end - 90,
          FLOOR - 95,
          [
            '#ffe589',
            '#ffffff',
            '#7ee8fa'
          ],
          24
        );

        emitHud();
      }
    };

    // ======================================================
    // PIXEL CLOUDS
    // ======================================================

    const drawCloud = (
      sx: number,
      sy: number
    ) => {

      box('#ffffff', sx + 10, sy + 11, 75, 17);
      box('#ffffff', sx + 23, sy, 48, 21);
      box('#eaf8ff', sx + 25, sy + 20, 48, 4);
      box('#ffffff', sx + 39, sy - 8, 23, 12);
    };

    // ======================================================
    // FULLSCREEN PARALLAX BACKGROUND
    // ======================================================

    const drawBackdrop = (cam: number) => {

      box(level.sky, 0, 0, viewW, H);

      for (
        let i = -1;
        i < Math.ceil(viewW / 175) + 2;
        i++
      ) {

        const px =
          i * 175 -
          (cam * 0.12) % 175;

        // GREEN WORLD

        if (levelIndex === 0) {

          drawCloud(
            px + 19,
            28 + ((i + 9) % 3) * 20
          );

          box(
            '#d3e8a3',
            px + 19,
            FLOOR - 62,
            115,
            62
          );

          box(
            '#8ec988',
            px + 36,
            FLOOR - 83,
            72,
            23
          );

          box(
            '#78bf77',
            px + 63,
            FLOOR - 43,
            20,
            43
          );
        }

        // UNDERGROUND WORLD

        else if (levelIndex === 1) {

          box(
            '#534578',
            px + 18,
            0,
            20,
            FLOOR - 30
          );

          box(
            '#8674aa',
            px,
            0,
            104,
            17
          );

          box(
            '#655589',
            px + 81,
            0,
            14,
            FLOOR - 67
          );

          box(
            '#b5a5e1',
            px + 102,
            FLOOR - 90,
            9,
            40
          );

          box(
            '#b5a5e1',
            px + 99,
            FLOOR - 60,
            15,
            8
          );

          box(
            '#443c66',
            px + 26,
            FLOOR - 64,
            130,
            64
          );
        }

        // CASTLE WORLD

        else {

          box(
            '#e9a173',
            px,
            39,
            100,
            15
          );

          box(
            '#efb888',
            px + 22,
            29,
            56,
            14
          );

          box(
            '#693750',
            px + 19,
            FLOOR - 149,
            125,
            149
          );

          for (let j = 0; j < 4; j++) {

            box(
              '#4e304a',
              px + 18 + j * 36,
              FLOOR - 164,
              18,
              19
            );
          }

          box(
            '#f7bf6d',
            px + 69,
            FLOOR - 97,
            15,
            33
          );

          box(
            '#362d42',
            px + 72,
            FLOOR - 91,
            9,
            28
          );
        }
      }

      // ====================================================
      // FOREGROUND PARALLAX
      // ====================================================

      for (
        let i = -1;
        i < Math.ceil(viewW / 126) + 2;
        i++
      ) {

        const px =
          i * 126 -
          (cam * 0.28) % 126;

        if (levelIndex === 0) {

          box(
            '#42a96e',
            px + 23,
            FLOOR - 22,
            52,
            22
          );

          box(
            '#60c982',
            px + 36,
            FLOOR - 30,
            29,
            15
          );

          box(
            '#2d8d60',
            px + 49,
            FLOOR - 15,
            7,
            9
          );

        } else if (levelIndex === 1) {

          box(
            '#7862a9',
            px + 28,
            FLOOR - 42,
            10,
            42
          );

          box(
            '#9c86bf',
            px + 20,
            FLOOR - 50,
            27,
            13
          );

        } else {

          box(
            '#8f4253',
            px + 39,
            FLOOR - 36,
            34,
            36
          );

          box(
            '#f46e43',
            px + 44,
            FLOOR - 24,
            5,
            19
          );
        }
      }
    };

    // ======================================================
    // REAL TERRAIN WITH HOLES AND LAVA
    // ======================================================

    const drawTerrain = (cam: number) => {

      const tiles =
        Math.ceil(viewW / 20) + 3;

      for (
        let i = -1;
        i < tiles;
        i++
      ) {

        const wx =
          Math.floor(cam / 20) * 20 +
          i * 20;

        const sx = wx - cam;

        if (atPit(wx + 10)) {

          box(
            '#3c2940',
            sx,
            FLOOR,
            20,
            H - FLOOR
          );

          box(
            '#ff552e',
            sx,
            FLOOR + 26 +
              Math.sin(time * 6 + wx) * 3,
            20,
            22
          );

          box(
            '#ffc13c',
            sx + 3,
            FLOOR + 30 +
              Math.sin(time * 7 + wx) * 4,
            6,
            6
          );

          continue;
        }

        box(
          levelIndex === 1
            ? '#68607f'
            : '#a96346',
          sx,
          FLOOR,
          20,
          H - FLOOR
        );

        box(
          levelIndex === 1
            ? '#a393d2'
            : levelIndex === 2
              ? '#e28f5e'
              : '#47b964',
          sx,
          FLOOR,
          20,
          7
        );

        box(
          '#754b4a',
          sx + 3,
          FLOOR + 17,
          9,
          3
        );

        box(
          '#ce8e6a',
          sx + 11,
          FLOOR + 32,
          6,
          3
        );
      }
    };

    // ======================================================
    // QUESTION BLOCKS / BRICKS
    // ======================================================

    const drawBlock = (
      px: number,
      py: number,
      question: boolean
    ) => {

      box('#533b40', px, py, 20, 20);

      box(
        question ? '#ffcb4a' : '#bb754e',
        px + 2,
        py + 2,
        16,
        16
      );

      box(
        question ? '#ffe888' : '#d99058',
        px + 3,
        py + 3,
        13,
        3
      );

      if (question) {

        box('#865135', px + 7, py + 5, 7, 3);
        box('#865135', px + 12, py + 8, 3, 4);
        box('#865135', px + 9, py + 11, 3, 3);
        box('#865135', px + 9, py + 15, 3, 2);

      } else {

        box('#8e513d', px + 8, py + 2, 2, 8);
        box('#8e513d', px + 2, py + 10, 16, 2);
        box('#8e513d', px + 13, py + 12, 2, 6);
      }
    };

    // ======================================================
    // REAL PIXEL PIPES
    // ======================================================

    const drawPipe = (
      p: Pipe,
      cam: number
    ) => {

      const sx = p.x - cam;
      const sy = FLOOR - p.h;

      box(
        '#184e3c',
        sx + 3,
        sy + 8,
        p.w - 6,
        p.h - 8
      );

      box(
        '#37b965',
        sx + 9,
        sy + 9,
        p.w - 16,
        p.h - 10
      );

      box(
        '#84e686',
        sx + 13,
        sy + 9,
        5,
        p.h - 13
      );

      box(
        '#153c32',
        sx - 3,
        sy,
        p.w + 6,
        12
      );

      box(
        '#49c46d',
        sx,
        sy + 2,
        p.w,
        8
      );

      box(
        '#a2ec92',
        sx + 5,
        sy + 3,
        8,
        6
      );

      box(
        '#2b8051',
        sx + p.w - 8,
        sy + 2,
        5,
        8
      );
    };

    // ======================================================
    // ANIMATED ENEMIES
    // ======================================================

    const drawEnemy = (
      e: Enemy,
      cam: number
    ) => {

      const sx =
        e.x -
        cam +
        Math.sin(time * 1.7 + e.phase) * 7;

      const isShell = e.kind === 'shell';

      const eh = isShell ? 27 : 23;

      const sy =
        FLOOR -
        eh +
        Math.sin(time * 8 + e.phase) * 0.7;

      // Defeated enemy animation

      if (!e.alive) {

        if (
          time - e.defeatedAt < 0.22
        ) {

          box(
            '#9b6a54',
            sx + 3,
            FLOOR - 7,
            22,
            6
          );

          box(
            '#ffdb6d',
            sx + 10,
            FLOOR - 10,
            7,
            3
          );
        }

        return;
      }

      const pal: Record<string, string> = {
        C:
          e.kind === 'ember'
            ? '#d95155'
            : isShell
              ? '#45a966'
              : '#ae704a',

        D: isShell ? '#276143' : '#583f36',

        W: '#fff4d5',
        K: '#2c2a36'
      };

      if (isShell) {

        box(
          '#347b57',
          sx + 3,
          sy + 2,
          20,
          17
        );

        box(
          '#8ad66e',
          sx + 6,
          sy + 5,
          15,
          12
        );

        box(
          '#2c7350',
          sx + 10,
          sy + 8,
          7,
          5
        );

        box(
          '#f5d29b',
          sx + 18,
          sy + 13,
          9,
          9
        );

        box(
          '#332c3a',
          sx + 23,
          sy + 15,
          2,
          3
        );

        box(
          '#49364c',
          sx + 3 +
            Math.sin(time * 11) * 2,
          sy + 22,
          8,
          4
        );

        box(
          '#49364c',
          sx + 17 -
            Math.sin(time * 11) * 2,
          sy + 22,
          8,
          4
        );

      } else {

        ctx.drawImage(
          enemySprites[
            e.kind === 'ember' ? 'ember' : 'mushroom'
          ],
          Math.round(sx),
          Math.round(sy)
        );

        box(
          pal.C,
          sx + 3,
          sy + 15,
          23,
          6
        );

        box(
          '#4b3740',
          sx + 2 +
            Math.sin(time * 12) * 2,
          sy + 19,
          10,
          4
        );

        box(
          '#4b3740',
          sx + 16 -
            Math.sin(time * 12) * 2,
          sy + 19,
          10,
          4
        );
      }
    };

    // ======================================================
    // REAL WALKING / JUMPING / BURNING ANIMATIONS
    // ======================================================

    const drawHero = (sx: number) => {

      const burning = phase === 'burn';

      const bouncing =
        !grounded && phase === 'run';

      const stride = grounded
        ? Math.round(Math.sin(runFrame) * 4)
        : 3;

      ctx.save();

      if (burning) {

        ctx.translate(
          Math.round(sx + W / 2),
          Math.round(y + PH / 2)
        );

        ctx.rotate(
          Math.sin(phaseTime * 15) * 0.18
        );

        ctx.translate(
          -W / 2,
          -PH / 2
        );

      } else {

        ctx.translate(
          Math.round(sx),
          Math.round(y)
        );
      }

      ctx.drawImage(
        burning ? heroBurn : heroNormal,
        0,
        0
      );

      

      box(
        '#e03d31',
        2,
        21 + (bouncing ? -5 : stride),
        5,
        10
      );

      box(
        '#f6bd8e',
        1,
        29 + (bouncing ? -5 : stride),
        6,
        5
      );

      box(
        '#e03d31',
        25,
        21 - (bouncing ? 5 : stride),
        5,
        9
      );

      box(
        '#f6bd8e',
        25,
        28 - (bouncing ? 5 : stride),
        5,
        5
      );

      // Jump pose

      if (bouncing) {

        box('#264fc4', 5, 32, 7, 6);
        box('#264fc4', 21, 30, 7, 8);

        box('#43313a', 2, 36, 12, 5);
        box('#43313a', 20, 36, 11, 5);

      } else {

        // Running legs

        box(
          '#264fc4',
          6 + stride,
          32,
          7,
          7
        );

        box(
          '#264fc4',
          19 - stride,
          32,
          7,
          7
        );

        // Running boots

        box(
          '#43313a',
          3 + stride,
          38,
          12,
          4
        );

        box(
          '#43313a',
          17 - stride,
          38,
          12,
          4
        );
      }

      // Burning animation

      if (burning) {

        for (let i = 0; i < 6; i++) {

          const h =
            10 +
            Math.sin(time * 18 + i) * 6;

          box(
            i % 2
              ? '#ffdd48'
              : '#ff5b28',
            i * 5,
            36 - h,
            5,
            h + 8
          );
        }
      }

      ctx.restore();
    };

    // ======================================================
    // DRAW COMPLETE GAME FRAME
    // ======================================================

    const draw = () => {

      const cam = camX();

      drawBackdrop(cam);
      drawTerrain(cam);

      // Bricks and question blocks

      for (const block of level.blocks) {

        if (
          block.x + 20 > cam &&
          block.x < cam + viewW
        ) {

          drawBlock(
            block.x - cam,
            block.y,
            block.kind === 'question'
          );
        }
      }

      // Moving platforms

      for (const ledge of level.ledges) {

        const py =
          ledge.y +
          Math.sin(time * 1.4 + ledge.x) *
          (ledge.swing ?? 0);

        box(
          '#57435c',
          ledge.x - cam,
          py,
          ledge.w,
          12
        );

        box(
          '#f7bd72',
          ledge.x - cam + 2,
          py + 2,
          ledge.w - 4,
          5
        );

        for (
          let i = 12;
          i < ledge.w;
          i += 20
        ) {

          box(
            '#8e6171',
            ledge.x - cam + i,
            py + 8,
            7,
            3
          );
        }
      }

      // Pipes

      level.pipes.forEach(
        p => drawPipe(p, cam)
      );

      // Animated fire traps

      level.flames.forEach(f => {

        const active =
          Math.sin(time * 3.3 + f.offset) >
          0.18;

        box(
          '#633c3c',
          f.x - cam,
          FLOOR - 7,
          22,
          7
        );

        if (active) {

          for (let i = 0; i < 4; i++) {

            const h =
              25 +
              Math.sin(
                time * 11 + i * 1.9
              ) * 13;

            box(
              i % 2
                ? '#ffdc50'
                : '#ff5b30',
              f.x - cam + i * 5 + 1,
              FLOOR - h,
              6,
              h
            );
          }
        }
      });

      // Enemies

      enemies.forEach(
        e => drawEnemy(e, cam)
      );

      // Animated coins

      level.coins.forEach((cx, i) => {

        if (got.has(i)) return;

        const sy =
          FLOOR -
          72 -
          (i % 3) * 11 +
          Math.sin(time * 4.5 + i) * 2;

        const sx = cx - cam;

        box(
          '#a97328',
          sx - 1,
          sy - 1,
          14,
          18
        );

        box(
          '#ffda4e',
          sx + 1,
          sy + 1,
          10,
          14
        );

        box(
          '#fff3a2',
          sx + 5,
          sy + 3,
          3,
          9
        );
      });

      // Moving fireballs

      for (const s of shots) {

        box(
          '#d94c27',
          s.x - cam - 2,
          s.y - 2,
          12,
          12
        );

        box(
          '#ffd04c',
          s.x - cam,
          s.y,
          8,
          8
        );

        box(
          '#fff3bc',
          s.x - cam + 2,
          s.y + 2,
          4,
          4
        );
      }

      // ====================================================
      // FINAL FLAG / CASTLE
      // ====================================================

      box(
        '#f4f0e8',
        level.end - cam - 70,
        FLOOR - 157,
        4,
        157
      );

      box(
        '#e75145',
        level.end - cam - 66,
        FLOOR - 156,
        40,
        22
      );

      box(
        '#ffde65',
        level.end - cam - 64,
        FLOOR - 154,
        17,
        7
      );

      box(
        '#eed9b0',
        level.end - cam + 3,
        FLOOR - 104,
        65,
        104
      );

      box(
        '#af6671',
        level.end - cam + 11,
        FLOOR - 116,
        50,
        16
      );

      box(
        '#4d3850',
        level.end - cam + 22,
        FLOOR - 50,
        24,
        50
      );

      // Player

      if (phase !== 'finish') {
        drawHero(x - cam);
      }

      // Particles

      for (const p of particles) {

        box(
          p.color,
          p.x - cam,
          p.y,
          p.size,
          p.size
        );
      }

      // ====================================================
      // COURSE CLEAR EFFECT
      // ====================================================

      if (phase === 'finish') {

        drawHero(x - cam);

        box(
          '#fff4bb',
          Math.max(
            8,
            viewW / 2 - 80
          ),
          64,
          160,
          30
        );

        ctx.fillStyle = '#3c314a';
        ctx.font = 'bold 12px monospace';

        ctx.fillText(
          'COURSE CLEAR!',
          Math.max(
            18,
            viewW / 2 - 61
          ),
          83
        );
      }

      // ====================================================
      // DEATH EFFECT
      // ====================================================

      if (phase === 'burn') {

        box(
          '#f8d45e',
          x - cam - 16,
          Math.max(
            30,
            y - 45
          ),
          67,
          20
        );

        ctx.fillStyle = '#443042';
        ctx.font = 'bold 12px monospace';

        ctx.fillText(
          'OUCH!',
          x - cam - 4,
          Math.max(
            44,
            y - 31
          )
        );
      }
    };

    // ======================================================
    // REQUEST ANIMATION FRAME
    // ======================================================

    
    // ======================================================
    // AR MARIO V10.1 - SMART ANIMATION LIFECYCLE
    // ======================================================

    redrawStatic = () => {

      if (
        reducedMotion &&
        !document.hidden
      ) {
        draw();
      }
    };

    const tick = (timestamp: number) => {

      const dt = last
        ? Math.min(
            0.035,
            (timestamp - last) / 1000
          )
        : 0;

      last = timestamp;

      if (
        !reducedMotion &&
        !document.hidden
      ) {

        // Original game physics and frame rate preserved.

        const substeps = Math.max(
          1,
          Math.ceil(dt / 0.017)
        );

        for (
          let i = 0;
          i < substeps;
          i++
        ) {

          step(dt / substeps);
        }
      }

      draw();

      raf = requestAnimationFrame(tick);
    };

    // ======================================================
    // VISIBILITY MANAGEMENT
    // ======================================================

    const onVisibilityChange = () => {

      if (document.hidden) {

        cancelAnimationFrame(raf);

        raf = 0;
        last = 0;

      } else if (reducedMotion) {

        draw();

      } else if (!raf) {

        last = 0;

        raf = requestAnimationFrame(tick);
      }
    };

    document.addEventListener(
      'visibilitychange',
      onVisibilityChange
    );

    // ======================================================
    // START GAME
    // ======================================================

    if (
      document.hidden ||
      reducedMotion
    ) {

      if (!document.hidden) {
        draw();
      }

    } else {

      raf = requestAnimationFrame(tick);
    }

    // ======================================================
    // CLEANUP
    // ======================================================

    return () => {

      cancelAnimationFrame(raf);

      document.removeEventListener(
        'visibilitychange',
        onVisibilityChange
      );

      observer.disconnect();
    };


  }, [theme, reducedMotion]);

  // ========================================================
  // GAME ALWAYS RUNS AUTOMATICALLY
  // NO PLAY BUTTON
  // NO AUTO BUTTON
  // NO MANUAL CONTROLS
  // ========================================================

  if (theme !== 'mario') return null;

  return (
    <div
      className={"retro-game-strip ar-mario-v9 fixed z-[50] [left:0] [right:0] [bottom:0] h-[94px] [background:linear-gradient(#96d5ef,#bfedf0)] [border-top:4px_solid_#332b46] overflow-hidden [isolation:isolate] [&.level-1]:[background:linear-gradient(#a68bd1,#c1a6e8)] [&.level-2]:[background:linear-gradient(#485b8f,#7887c5)] [&.level-1_.game-ground]:[border-top-color:#9a7c5b] [&.level-1_.game-ground]:[background:repeating-linear-gradient(90deg,#76627d_0_20px,#5e4d6d_20px_23px)] [&.level-2_.game-ground]:[border-top-color:#c57f55] [&.level-2_.game-ground]:[background:repeating-linear-gradient(90deg,#694c58_0_20px,#453847_20px_23px)] [&_.markdown-body]:[color:#3d3a50] [html[data-theme=mario]_&.ar-mario-v8]:fixed! [html[data-theme=mario]_&.ar-mario-v8]:[inset:0]! [html[data-theme=mario]_&.ar-mario-v8]:w-full! [html[data-theme=mario]_&.ar-mario-v8]:h-[100vh]! [html[data-theme=mario]_&.ar-mario-v8]:h-[100dvh]! [html[data-theme=mario]_&.ar-mario-v8]:z-0! [html[data-theme=mario]_&.ar-mario-v8]:[border:0]! [html[data-theme=mario]_&.ar-mario-v8]:p-0! [html[data-theme=mario]_&.ar-mario-v8]:m-0! [html[data-theme=mario]_&.ar-mario-v8]:[background:#91d3f8]! [html[data-theme=mario]_&.ar-mario-v8]:pointer-events-none [html[data-theme=mario]_&.ar-mario-v8]:overflow-hidden [html[data-theme=mario]_&.ar-mario-v9]:fixed! [html[data-theme=mario]_&.ar-mario-v9]:[inset:0]! [html[data-theme=mario]_&.ar-mario-v9]:w-full! [html[data-theme=mario]_&.ar-mario-v9]:h-[100vh]! [html[data-theme=mario]_&.ar-mario-v9]:h-[100dvh]! [html[data-theme=mario]_&.ar-mario-v9]:m-0! [html[data-theme=mario]_&.ar-mario-v9]:p-0! [html[data-theme=mario]_&.ar-mario-v9]:[border:0]! [html[data-theme=mario]_&.ar-mario-v9]:z-0! [html[data-theme=mario]_&.ar-mario-v9]:overflow-hidden! [html[data-theme=mario]_&.ar-mario-v9]:pointer-events-none! [html[data-theme=mario]_&.ar-mario-v9]:[background:#8bd4fa]! [html[data-theme=mario]_&.ar-mario-v9]:[isolation:isolate]"}
      aria-label="Autonomous retro platform adventure"
      role="img"
    >

      <canvas
        ref={canvas}
        className={"ar-mario-v9-canvas [html[data-theme=mario]_&]:block [html[data-theme=mario]_&]:w-full [html[data-theme=mario]_&]:h-full [html[data-theme=mario]_&]:[image-rendering:pixelated] motion-reduce:[html[data-theme=mario]_&]:[animation:none]!"}
        aria-hidden="true"
      />

      <div
        className={"ar-mario-v9-hud [html[data-theme=mario]_&]:absolute [html[data-theme=mario]_&]:[bottom:max(_12px,_env(safe-area-inset-bottom)_)] [html[data-theme=mario]_&]:[left:max(_12px,_env(safe-area-inset-left)_)] [html[data-theme=mario]_&]:flex [html[data-theme=mario]_&]:flex-wrap [html[data-theme=mario]_&]:items-center [html[data-theme=mario]_&]:gap-[10px] [html[data-theme=mario]_&]:max-w-[calc(100vw_-_24px)] [html[data-theme=mario]_&]:[direction:ltr] [html[data-theme=mario]_&]:[font-family:Consolas,_\"Courier_New\",_monospace] [html[data-theme=mario]_&]:text-[11px] [html[data-theme=mario]_&]:font-black [html[data-theme=mario]_&]:leading-[1.2] [html[data-theme=mario]_&]:[color:#30263e] [html[data-theme=mario]_&]:[background:#fff1b4] [html[data-theme=mario]_&]:p-[8px_11px] [html[data-theme=mario]_&]:[border:3px_solid_#3a3047] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#3a3047] [html[data-theme=mario]_&]:pointer-events-none max-[620px]:[html[data-theme=mario]_&]:[bottom:max(_9px,_env(safe-area-inset-bottom)_)] max-[620px]:[html[data-theme=mario]_&]:[left:8px] max-[620px]:[html[data-theme=mario]_&]:text-[9px] max-[620px]:[html[data-theme=mario]_&]:p-[6px_8px] max-[620px]:[html[data-theme=mario]_&]:gap-[7px]"}
        aria-hidden="true"
      >

        <span>
          WORLD 1-{hud.stage}
        </span>

        <span>
          ✦ {hud.coins}
        </span>

        <span>
          {'♥'.repeat(hud.lives)}
        </span>

        {hud.notice && (
          <span className={"ar-mario-v9-notice [html[data-theme=mario]_&]:[color:#bb3e39]"}>
            {hud.notice}
          </span>
        )}

      </div>

    </div>
  );
}