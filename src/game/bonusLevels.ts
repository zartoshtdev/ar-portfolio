/**
 * Four fictional arcade levels.
 * Inspired by an underground military-base setting.
 * No authentic facility layout or tactical details.
 */

import type { EnemyKind, Level } from './types';

const foeKinds: EnemyKind[] = [
  'mushroom',
  'shell',
  'ember'
];

const scenes = [
  {
    name: 'IRGC PERIMETER',
    sky: '#c8c0a2',
    end: 2960,

    pits: [
      [705, 745],
      [1975, 2021]
    ],

    pipes: [
      [325, 40, 36],
      [1450, 42, 42]
    ],

    ledges: [
      [975, 175, 88, 7],
      [2100, 169, 90, 0]
    ]
  },

  {
    name: 'UNDERGROUND ACCESS',
    sky: '#243746',
    end: 3040,

    pits: [
      [775, 819],
      [2260, 2309]
    ],

    pipes: [
      [372, 40, 43],
      [1620, 42, 38]
    ],

    ledges: [
      [980, 174, 88, 8],
      [2110, 167, 90, 7]
    ]
  },

  {
    name: 'MISSILE HANGAR',
    sky: '#29364a',
    end: 3120,

    pits: [
      [645, 684],
      [2020, 2067]
    ],

    pipes: [
      [310, 40, 36],
      [1650, 42, 39]
    ],

    ledges: [
      [980, 171, 82, 9],
      [2130, 170, 88, 0]
    ]
  },

  {
    name: 'COMMAND / INFIRMARY',
    sky: '#29263f',
    end: 3200,

    pits: [
      [715, 754],
      [2280, 2325]
    ],

    pipes: [
      [344, 40, 38],
      [1660, 42, 37]
    ],

    ledges: [
      [1000, 177, 88, 8],
      [2100, 169, 90, 9]
    ]
  }
] as const;

export const BONUS_LEVELS: Level[] = scenes.map(
  (scene, stage) => ({

    name: scene.name,
    sky: scene.sky,
    end: scene.end,

    pits: scene.pits.map(
      ([a, b]) => ({ a, b })
    ),

    pipes: scene.pipes.map(
      ([x, w, h]) => ({ x, w, h })
    ),

    enemies: [
      510, 890, 1390, 1790, 2260, 2670
    ].map((x, i) => ({
      x: x + (i % 3) * (stage * 80) / 5,
      kind: foeKinds[
        (i + stage) % foeKinds.length
      ]
    })),

    blocks: [
      { x: 460, y: 126, kind: 'question' },
      { x: 478, y: 126, kind: 'brick' },
      { x: 1020, y: 122, kind: 'question' },
      { x: 1760, y: 115, kind: 'brick' },
      { x: 2460, y: 118, kind: 'question' }
    ],

    ledges: scene.ledges.map(
      ([x, y, w, swing]) => ({
        x, y, w, swing
      })
    ),

    flames: [],

    coins: [
      130, 250, 430, 630, 870, 1050,
      1240, 1420, 1650, 1850, 2070,
      2280, 2520, 2810
    ].map(x => x + stage * 16)
  })
);
