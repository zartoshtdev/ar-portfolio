/**
 * Original 36 x 46 pixel-art Mario-inspired plumber.
 * Separate arm and leg poses create natural movement.
 * Sprites are cached and reused between animation frames.
 */

export type HeroPose =
  | 'idle'
  | 'run1'
  | 'run2'
  | 'run3'
  | 'run4'
  | 'jump'
  | 'fall'
  | 'fire'
  | 'hurt';

const INK = '#302333';
const RED = '#dc292e';
const RED_LIGHT = '#ff5b4a';
const BLUE = '#2354bf';
const BLUE_LIGHT = '#477deb';
const SKIN = '#f4b27e';
const SKIN_LIGHT = '#ffdab0';
const HAIR = '#63352b';
const BOOT = '#70402c';
const BOOT_LIGHT = '#a8683c';
const GLOVE = '#fff7e8';
const SHADOW = '#c5cbd8';

type Point = readonly [number, number];

const legPoints: Record<HeroPose, readonly [Point, Point]> = {
  idle: [[13, 40], [23, 40]],
  run1: [[10, 35], [28, 41]],
  run2: [[13, 42], [23, 38]],
  run3: [[5, 41], [25, 35]],
  run4: [[12, 38], [24, 42]],
  jump: [[9, 36], [28, 36]],
  fall: [[12, 39], [25, 39]],
  fire: [[11, 41], [25, 37]],
  hurt: [[9, 36], [28, 36]],
};

const handPoints: Record<HeroPose, readonly [Point, Point]> = {
  idle: [[6, 32], [30, 32]],
  run1: [[5, 34], [31, 23]],
  run2: [[7, 29], [30, 29]],
  run3: [[6, 23], [31, 35]],
  run4: [[7, 29], [30, 28]],
  jump: [[4, 17], [31, 15]],
  fall: [[4, 21], [32, 22]],
  fire: [[7, 32], [33, 26]],
  hurt: [[3, 17], [32, 15]],
};

function renderHero(
  pose: HeroPose,
  blink: boolean
): HTMLCanvasElement {

  const canvas = document.createElement('canvas');

  canvas.width = 36;
  canvas.height = 46;

  const c = canvas.getContext('2d');

  if (!c) return canvas;

  c.imageSmoothingEnabled = false;

  const r = (
    color: string,
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };

  // Draw a stepped pixel limb between two joints.

  const joint = (
    from: Point,
    to: Point,
    radius: number,
    color: string
  ) => {

    const steps = Math.max(
      Math.abs(to[0] - from[0]),
      Math.abs(to[1] - from[1])
    );

    for (let i = 0; i <= steps; i++) {

      const t = steps === 0 ? 0 : i / steps;

      const px = Math.round(
        from[0] + (to[0] - from[0]) * t
      );

      const py = Math.round(
        from[1] + (to[1] - from[1]) * t
      );

      r(
        INK,
        px - radius - 1,
        py - radius - 1,
        (radius + 1) * 2 + 1,
        (radius + 1) * 2 + 1
      );

      r(
        color,
        px - radius,
        py - radius,
        radius * 2 + 1,
        radius * 2 + 1
      );
    }
  };

  const boot = (
    [x, y]: Point,
    forward: boolean
  ) => {

    r(INK, x - 5, y - 3, 12, 7);
    r(BOOT, x - 4, y - 3, 12, 5);
    r(BOOT_LIGHT, x - 3, y - 2, 5, 2);

    r(
      INK,
      x - (forward ? 4 : 5),
      y + 3,
      14,
      2
    );
  };

  const [leftFoot, rightFoot] = legPoints[pose];
  const [leftHand, rightHand] = handPoints[pose];

  const legRise =
    pose === 'jump' || pose === 'hurt'
      ? -2
      : 0;

  // Rear leg and boot.

  joint(
    [22, 33],
    [rightFoot[0], rightFoot[1] - 3 + legRise],
    3,
    BLUE
  );

  r(
    BLUE_LIGHT,
    rightFoot[0] - 1,
    rightFoot[1] - 5 + legRise,
    2,
    3
  );

  boot(rightFoot, true);

  // Rear arm and glove.

  const leftElbow: Point = [
    8,
    Math.round((leftHand[1] + 26) / 2)
  ];

  joint([12, 25], leftElbow, 2, RED);
  joint(leftElbow, leftHand, 2, RED);

  r(INK, leftHand[0] - 4, leftHand[1] - 3, 9, 8);
  r(GLOVE, leftHand[0] - 3, leftHand[1] - 3, 7, 6);
  r(SHADOW, leftHand[0] - 1, leftHand[1] + 1, 4, 2);
  r(GLOVE, leftHand[0] - 5, leftHand[1] - 1, 3, 3);

  // Front leg.

  joint(
    [14, 33],
    [leftFoot[0], leftFoot[1] - 3 + legRise],
    3,
    BLUE
  );

  r(
    BLUE_LIGHT,
    leftFoot[0] - 2,
    leftFoot[1] - 6 + legRise,
    2,
    4
  );

  boot(leftFoot, false);

  // Shirt and overalls.

  r(INK, 9, 23, 20, 15);
  r(RED, 11, 23, 16, 12);
  r(RED_LIGHT, 13, 24, 5, 3);

  r(INK, 12, 28, 15, 10);
  r(BLUE, 13, 28, 13, 10);
  r(BLUE_LIGHT, 15, 31, 3, 6);

  r(BLUE, 12, 25, 5, 8);
  r(BLUE, 23, 25, 5, 8);

  r(BLUE_LIGHT, 13, 26, 2, 6);
  r(BLUE_LIGHT, 25, 27, 2, 5);

  // Golden overall buttons.

  r(INK, 15, 29, 4, 4);
  r('#ffd951', 16, 29, 3, 3);

  r(INK, 23, 29, 4, 4);
  r('#ffd951', 24, 29, 3, 3);

  // Hair, face, eye, nose and moustache.

  r(INK, 9, 10, 19, 15);
  r(HAIR, 8, 11, 8, 13);

  r(SKIN, 14, 11, 14, 12);
  r(SKIN_LIGHT, 17, 12, 7, 5);

  r(SKIN, 8, 16, 7, 6);
  r(SKIN_LIGHT, 9, 16, 3, 3);

  r(HAIR, 12, 13, 4, 9);

  // Eyebrow and blinking eye.

  r(INK, 20, 13, 6, 2);

  r(
    blink ? HAIR : '#fffdf4',
    22,
    15,
    4,
    blink ? 2 : 5
  );

  if (!blink) {
    r('#227cd2', 24, 16, 2, 4);
    r(INK, 25, 17, 1, 2);
  }

  // Nose.

  r(SKIN, 26, 17, 6, 5);
  r(SKIN_LIGHT, 27, 17, 4, 2);

  // Moustache and chin.

  r(INK, 17, 21, 13, 3);
  r(HAIR, 18, 20, 5, 3);
  r(HAIR, 24, 20, 5, 3);

  r(SKIN, 18, 24, 8, 2);
  r(SKIN_LIGHT, 20, 24, 5, 1);

  // Red hat and white M badge.

  r(INK, 8, 4, 20, 8);
  r(INK, 12, 2, 14, 3);

  r(RED, 12, 3, 13, 5);
  r(RED_LIGHT, 14, 4, 6, 2);

  r(RED, 9, 7, 19, 3);

  r(INK, 7, 9, 25, 3);
  r(RED, 8, 9, 22, 2);

  r('#f6f4e8', 19, 4, 6, 5);
  r('#e1dce2', 19, 8, 6, 1);

  r(RED, 20, 5, 1, 3);
  r(RED, 22, 6, 1, 2);
  r(RED, 24, 5, 1, 3);

  // Front arm swings in opposition to the legs.

  const rightElbow: Point = [
    30,
    Math.round((rightHand[1] + 25) / 2)
  ];

  joint([27, 25], rightElbow, 2, RED);
  joint(rightElbow, rightHand, 2, RED);

  // Detailed white glove.

  r(INK, rightHand[0] - 3, rightHand[1] - 4, 8, 9);
  r(GLOVE, rightHand[0] - 2, rightHand[1] - 3, 6, 7);
  r('#ffffff', rightHand[0] - 1, rightHand[1] - 3, 4, 3);
  r(SHADOW, rightHand[0], rightHand[1] + 2, 3, 2);
  r(GLOVE, rightHand[0] - 4, rightHand[1] - 1, 3, 3);

  // Small fire effect when shooting.

  if (pose === 'fire') {
    r('#ffdb55', 32, 23, 3, 3);
    r('#ff8f37', 34, 24, 2, 2);
  }

  return canvas;
}

const cached = new Map<string, HTMLCanvasElement>();

export function marioFrame(
  pose: HeroPose,
  blink: boolean
): HTMLCanvasElement {

  const key = `${pose}:${blink}`;

  let image = cached.get(key);

  if (!image) {
    image = renderHero(pose, blink);
    cached.set(key, image);
  }

  return image;
}
