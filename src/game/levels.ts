import type { Level } from './types';
import { BONUS_LEVELS } from './bonusLevels';
export const LEVELS: Level[] = [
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

// Keep the original fortress playable during seven-stage autoplay.
LEVELS[2].flames = [
  { x: 1150, offset: 0.8 },
  { x: 1650, offset: 2.4 },
  { x: 2450, offset: 4.1 }
];

// Append the four additional levels.
LEVELS.push(...BONUS_LEVELS);