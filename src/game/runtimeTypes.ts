import type { Dispatch, SetStateAction } from 'react';
import type {
  Enemy,
  Hud,
  Level,
  Particle,
  Fireball,
  Pipe
} from './types';

/** Shared mutable state between game subsystems. */
export interface GameRuntime {
  target: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  reducedMotion: boolean;
  setHud: Dispatch<SetStateAction<Hud>>;
  heroNormal: HTMLCanvasElement;
  heroBlink: HTMLCanvasElement;
  heroBurn: HTMLCanvasElement;
  enemySprites: { mushroom: HTMLCanvasElement; ember: HTMLCanvasElement };
  viewW: number;
  levelIndex: number;
  level: Level;
  enemies: Enemy[];
  got: Set<number>;
  particles: Particle[];
  shots: Fireball[];
  x: number;
  y: number;
  vy: number;
  grounded: boolean;
  time: number;
  phase: 'run' | 'burn' | 'finish';
  phaseTime: number;
  runFrame: number;
  fireCooldown: number;
  coins: number;
  lives: number;
  last: number;
  raf: number;
  notice: string;
  noticeUntil: number;
  lastDust: number;
  redrawStatic: () => void;
  resize: () => void;
  emitHud: () => void;
  loadStage: () => void;
  box: (color: string, x: number, y: number, width: number, height: number) => void;
  overlap: (ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number) => boolean;
  atPit: (x: number) => boolean;
  camX: () => number;
  burst: (x: number, y: number, colors: string[], count?: number) => void;
  kill: (enemy: Enemy, fire: boolean) => void;
  burn: () => void;
  jump: () => void;
  step: (dt: number) => void;
  drawCloud: (x: number, y: number) => void;
  drawBackdrop: (camera: number) => void;
  drawTerrain: (camera: number) => void;
  drawBlock: (x: number, y: number, question: boolean) => void;
  drawPipe: (pipe: Pipe, camera: number) => void;
  drawEnemy: (enemy: Enemy, camera: number) => void;
  drawHero: (x: number) => void;
  draw: () => void;
}
