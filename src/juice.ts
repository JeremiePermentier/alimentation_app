import { useEffect, useRef, useState } from 'react';
import { MEALS } from './domain/types';

/** Le téléphone demande moins d'animations : tout s'affiche alors directement. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const DURATION = 700;

/** Dernières valeurs affichées : au retour sur une page, l'animation repart de là et montre ce qui a changé. */
const shown = new Map<string, number[]>();

/** Fait glisser des nombres vers leur nouvelle valeur. Avec `memory`, part de zéro la première fois. */
export function useTween(target: number[], memory?: string): number[] {
  const [values, setValues] = useState(() => (reduced.matches || !memory ? target : shown.get(memory) ?? target.map(() => 0)));
  const current = useRef(values);
  const goal = target.join();
  useEffect(() => {
    const from = current.current;
    if (from.join() === goal) return;
    const show = (v: number[]) => {
      current.current = v;
      if (memory) shown.set(memory, v);
      setValues(v);
    };
    if (reduced.matches) return show(target);
    const start = performance.now();
    let frame = 0;
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / DURATION));
      const eased = 1 - (1 - k) ** 3;
      show(k === 1 ? target : target.map((v, i) => from[i] + (v - from[i]) * eased));
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [goal, memory]);
  return values;
}

/** Un nombre qui défile jusqu'à sa valeur. */
export function Count({ value, format, memory }: { value: number; format: (n: number) => string; memory?: string }) {
  return format(useTween([value], memory)[0]);
}

/** Vibration : Android seulement, Safari l'ignore. */
const buzz = (pattern: number | number[]) => { navigator.vibrate?.(pattern); };

// En phase de capture : la vibration d'une réussite, déclenchée ensuite, remplace celle du simple appui.
const TICK = '.icon-btn, .btn, .choices button, .glasses button, .check input';
document.addEventListener('click', (e) => {
  if (e.target instanceof Element && e.target.closest(TICK)) buzz(8);
}, true);
// Sans écouteur tactile, Safari n'applique pas :active.
document.addEventListener('touchstart', () => {}, { passive: true });

/** Confettis depuis un élément, ou depuis le milieu de l'écran. Réservés aux habitudes, jamais au fait de manger peu. */
export function celebrate(from?: Element) {
  buzz([15, 60, 30]);
  if (reduced.matches) return;
  const box = from?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : innerWidth / 2;
  const y = box ? box.top + box.height / 2 : innerHeight / 2;
  const layer = document.createElement('div');
  layer.className = 'confetti';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  const pieces = Array.from({ length: 36 }, (_, i) => {
    const piece = document.createElement('i');
    piece.style.cssText = `left:${x}px;top:${y}px;background:${MEALS[i % MEALS.length].color};border-radius:${i % 3 ? 2 : 5}px`;
    layer.append(piece);
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const power = 90 + Math.random() * 150;
    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power;
    const turn = (Math.random() - 0.5) * 900;
    return piece.animate([
      { transform: 'translate(0, 0) scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
      { transform: `translate(${dx}px, ${dy}px) rotate(${turn / 2}deg)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${dx * 1.3}px, ${dy + 280}px) rotate(${turn}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, fill: 'forwards' }).finished;
  });
  void Promise.allSettled(pieces).then(() => layer.remove());
}
