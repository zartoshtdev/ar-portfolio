/**
 * Mario Canvas presentation component.
 * All gameplay logic lives in src/game/.
 */
import { usePortfolio } from '../context/PortfolioContext';
import { useMarioGame } from '../game/useMarioGame';

const GAME_ROOT_CLASS = [
  "retro-game-strip ar-mario-v9 fixed z-[50] [left:0] [right:0] [bottom:0] h-[94px]",
  "[background:linear-gradient(#96d5ef,#bfedf0)] [border-top:4px_solid_#332b46] overflow-hidden",
  "[isolation:isolate] [&.level-1]:[background:linear-gradient(#a68bd1,#c1a6e8)]",
  "[&.level-2]:[background:linear-gradient(#485b8f,#7887c5)]",
  "[&.level-1_.game-ground]:[border-top-color:#9a7c5b]",
  "[&.level-1_.game-ground]:[background:repeating-linear-gradient(90deg,#76627d_0_20px,#5e4d6d_20px_23px)]",
  "[&.level-2_.game-ground]:[border-top-color:#c57f55]",
  "[&.level-2_.game-ground]:[background:repeating-linear-gradient(90deg,#694c58_0_20px,#453847_20px_23px)]",
  "[&_.markdown-body]:[color:#3d3a50] [html[data-theme=mario]_&.ar-mario-v8]:fixed!",
  "[html[data-theme=mario]_&.ar-mario-v8]:[inset:0]! [html[data-theme=mario]_&.ar-mario-v8]:w-full!",
  "[html[data-theme=mario]_&.ar-mario-v8]:h-[100vh]! [html[data-theme=mario]_&.ar-mario-v8]:h-[100dvh]!",
  "[html[data-theme=mario]_&.ar-mario-v8]:z-0! [html[data-theme=mario]_&.ar-mario-v8]:[border:0]!",
  "[html[data-theme=mario]_&.ar-mario-v8]:p-0! [html[data-theme=mario]_&.ar-mario-v8]:m-0!",
  "[html[data-theme=mario]_&.ar-mario-v8]:[background:#91d3f8]!",
  "[html[data-theme=mario]_&.ar-mario-v8]:pointer-events-none",
  "[html[data-theme=mario]_&.ar-mario-v8]:overflow-hidden [html[data-theme=mario]_&.ar-mario-v9]:fixed!",
  "[html[data-theme=mario]_&.ar-mario-v9]:[inset:0]! [html[data-theme=mario]_&.ar-mario-v9]:w-full!",
  "[html[data-theme=mario]_&.ar-mario-v9]:h-[100vh]! [html[data-theme=mario]_&.ar-mario-v9]:h-[100dvh]!",
  "[html[data-theme=mario]_&.ar-mario-v9]:m-0! [html[data-theme=mario]_&.ar-mario-v9]:p-0!",
  "[html[data-theme=mario]_&.ar-mario-v9]:[border:0]! [html[data-theme=mario]_&.ar-mario-v9]:z-0!",
  "[html[data-theme=mario]_&.ar-mario-v9]:overflow-hidden!",
  "[html[data-theme=mario]_&.ar-mario-v9]:pointer-events-none!",
  "[html[data-theme=mario]_&.ar-mario-v9]:[background:#8bd4fa]!",
  "[html[data-theme=mario]_&.ar-mario-v9]:[isolation:isolate]",
].join(' ');

const GAME_CANVAS_CLASS = [
  "ar-mario-v9-canvas [html[data-theme=mario]_&]:block [html[data-theme=mario]_&]:w-full",
  "[html[data-theme=mario]_&]:h-full [html[data-theme=mario]_&]:[image-rendering:pixelated]",
  "motion-reduce:[html[data-theme=mario]_&]:[animation:none]!",
].join(' ');

const GAME_HUD_CLASS = [
  "ar-mario-v9-hud [html[data-theme=mario]_&]:absolute",
  "[html[data-theme=mario]_&]:[bottom:max(_12px,_env(safe-area-inset-bottom)_)]",
  "[html[data-theme=mario]_&]:[left:max(_12px,_env(safe-area-inset-left)_)] [html[data-theme=mario]_&]:flex",
  "[html[data-theme=mario]_&]:flex-wrap [html[data-theme=mario]_&]:items-center",
  "[html[data-theme=mario]_&]:gap-[10px] [html[data-theme=mario]_&]:max-w-[calc(100vw_-_24px)]",
  "[html[data-theme=mario]_&]:[direction:ltr]",
  "[html[data-theme=mario]_&]:[font-family:Consolas,_\"Courier_New\",_monospace]",
  "[html[data-theme=mario]_&]:text-[11px] [html[data-theme=mario]_&]:font-black",
  "[html[data-theme=mario]_&]:leading-[1.2] [html[data-theme=mario]_&]:[color:#30263e]",
  "[html[data-theme=mario]_&]:[background:#fff1b4] [html[data-theme=mario]_&]:p-[8px_11px]",
  "[html[data-theme=mario]_&]:[border:3px_solid_#3a3047]",
  "[html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#3a3047] [html[data-theme=mario]_&]:pointer-events-none",
  "max-[620px]:[html[data-theme=mario]_&]:[bottom:max(_9px,_env(safe-area-inset-bottom)_)]",
  "max-[620px]:[html[data-theme=mario]_&]:[left:8px] max-[620px]:[html[data-theme=mario]_&]:text-[9px]",
  "max-[620px]:[html[data-theme=mario]_&]:p-[6px_8px] max-[620px]:[html[data-theme=mario]_&]:gap-[7px]",
].join(' ');

const GAME_NOTICE_CLASS = [
  "ar-mario-v9-notice [html[data-theme=mario]_&]:[color:#bb3e39]",
].join(' ');

export default function GameStrip() {
  const { theme, reducedMotion } = usePortfolio();
  const { canvas, hud } = useMarioGame(
    theme === 'mario',
    reducedMotion
  );

  if (theme !== 'mario') return null;

  return (
    <div
      className={GAME_ROOT_CLASS}
      aria-label="Autonomous retro platform adventure"
      role="img"
    >

      <canvas
        ref={canvas}
        className={GAME_CANVAS_CLASS}
        aria-hidden="true"
      />

      <div
        className={GAME_HUD_CLASS}
        aria-hidden="true"
      >

        <span>
          {hud.stage <= 3 ? `WORLD 1-${hud.stage}` : `BASE ${hud.stage - 3}/4`}
        </span>

        <span>
          ✦ {hud.coins}
        </span>

        <span>
          {'♥'.repeat(hud.lives)}
        </span>

        {hud.notice && (
          <span className={GAME_NOTICE_CLASS}>
            {hud.notice}
          </span>
        )}

      </div>

    </div>
  );
}
