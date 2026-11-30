/** Cached sprites: cream hat badge and eye blink. */

export const HERO: string[] = [
  '.....RRRRRR.....',
  '...RRRREERRRR...',
  '..RRRRRERRRRRR..',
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
export const HERO_PALETTE: Record<string, string> = {
  R: '#df342f',
  D: '#58372f',
  S: '#f6bd8e',
  M: '#312530',
  B: '#264fc4',
  Y: '#ffe27b',
  E: '#fff8e6'
};
export const ENEMY_SPRITE = [
  '..CCCCCCCC..',
  '.CCCCCCCCCC.',
  'CCCCCCCCCCCC',
  'CCWWCCCCWWCC',
  'CCKWCCCCKWCC',
  'CCCCCCCCCCCC',
  '.CCCCCCCCCC.',
  '..DDDDDDDD..'
];
export const bakeHero = (
      burning: boolean,
      blinking = false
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
            : blinking && row === 6 && (i === 6 || i === 8)
              ? HERO_PALETTE.S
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
export const bakeEnemy = (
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
