export type EnemyKind = 'mushroom' | 'shell' | 'ember';

export type EnemySeed = {
  x: number;
  kind: EnemyKind;
};

export type Pipe = {
  x: number;
  w: number;
  h: number;
};

export type Pit = {
  a: number;
  b: number;
};

export type Block = {
  x: number;
  y: number;
  kind: 'brick' | 'question';
};

export type Ledge = {
  x: number;
  y: number;
  w: number;
  swing?: number;
};

export type Flame = {
  x: number;
  offset: number;
};

export type Level = {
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

export type Enemy = EnemySeed & {
  alive: boolean;
  defeatedAt: number;
  phase: number;
};

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ttl: number;
  color: string;
  size: number;
};

export type Fireball = {
  x: number;
  y: number;
  life: number;
};

export type Hud = {
  stage: number;
  coins: number;
  lives: number;
  notice: string;
};
