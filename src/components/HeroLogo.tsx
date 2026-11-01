import { useRef, useState } from 'react';
import type React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function HeroLogo({ reacting = false }: { reacting?: boolean }) {
  const {theme, reducedMotion} = usePortfolio();
  const discRef = useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = useState(false);
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !window.matchMedia('(pointer:fine)').matches || !discRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 11;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -11;
    discRef.current.style.setProperty('--tilt-x', `${y.toFixed(2)}deg`);
    discRef.current.style.setProperty('--tilt-y', `${x.toFixed(2)}deg`);
  };
  const reset = () => {
    setHover(false);
    discRef.current?.style.setProperty('--tilt-x', '0deg');
    discRef.current?.style.setProperty('--tilt-y', '0deg');
  };
  if (theme === 'mario') return <div className={`pixel-landscape ${reacting ? 'is-reacting' : ''}`} aria-label="AR pixel-art sign in a retro game world">
    <span className="pixel-cloud pixel-cloud-a"/><span className="pixel-cloud pixel-cloud-b"/>
    <div className="pixel-sign"><div className="pixel-sign-label">★ AR WORLD ★</div><div className="pixel-logo-frame"><img src="/assets/ar-logo-pixel.png" alt="AR logo in pixel style" width="195" height="195"/></div><div className="pixel-sign-base">FRONTEND · 1UP</div></div>
    <div className="pixel-platform"/><span className="pixel-grass pixel-grass-a"/><span className="pixel-grass pixel-grass-b"/>
  </div>;
  return <div className={`logo-universe ${theme !== 'light' && (reacting || hover) ? 'is-reacting' : ''}`} aria-label="AR Frontend Developer logo" onPointerMove={onPointerMove} onPointerEnter={() => setHover(true)} onPointerLeave={reset}>
    <span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="orbit orbit-three"/>
    <span className="orbit-particle orbit-particle-a"/><span className="orbit-particle orbit-particle-b"/><span className="orbit-particle orbit-particle-c"/>
    <div className="logo-levitate"><div className="logo-halo"/><div ref={discRef} className="logo-disc"><img src="/assets/ar-logo-original.jpg" alt="AR Frontend Developer logo" width="284" height="284" fetchPriority="high"/></div></div>
    <span className="orbit-tiny-copy orbit-tiny-copy-a">DESIGN / CODE</span><span className="orbit-tiny-copy orbit-tiny-copy-b">AR · 001</span>
  </div>;
}
