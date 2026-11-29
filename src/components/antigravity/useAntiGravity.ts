import { useEffect, useRef, useCallback } from 'react';
import { AntiGravityEngine, type PhysicsBodyMeta } from './AntiGravityEngine';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isMobile = () =>
  typeof window !== 'undefined' && window.innerWidth < 768;

const isLowEnd = () =>
  typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 4) < 4;

interface UseAntiGravityOptions {
  enabled?: boolean;
  liftDelay?: number;
  selector?: string;
  maxBodies?: number;
}

export function useAntiGravity(options: UseAntiGravityOptions = {}) {
  const {
    enabled = true,
    liftDelay = 1500,
    selector = '[data-physics="float"]',
    maxBodies = 80,
  } = options;

  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<AntiGravityEngine | null>(null);
  const bodiesRef = useRef<PhysicsBodyMeta[]>([]);
  const initializedRef = useRef(false);

  const init = useCallback(() => {
    if (initializedRef.current) return;
    if (!containerRef.current) return;
    if (prefersReducedMotion() || isMobile() || !enabled) return;

    const container = containerRef.current;
    const mobile = isMobile();
    const lowEnd = isLowEnd();

    const engine = new AntiGravityEngine({
      container,
      pushRadius: mobile ? 0 : lowEnd ? 140 : 200,
      pushForce: 0.003,
      driftForce: mobile ? 0.0002 : 0.00035,
      restitution: 0.7,
      friction: 0.05,
      airFriction: 0.02,
      angularDamping: 0.05,
      maxVelocity: 8,
    });

    const elements = Array.from(
      container.querySelectorAll<HTMLElement>(selector)
    );

    const limit = lowEnd
      ? Math.min(maxBodies, 30)
      : mobile
        ? Math.min(maxBodies, 40)
        : maxBodies;

    const toAnimate = elements.slice(0, limit);

    for (const el of toAnimate) {
      el.style.willChange = 'transform';
      el.style.transformStyle = 'preserve-3d';
      const meta = engine.addBody(el);
      if (meta) bodiesRef.current.push(meta);
    }

    engineRef.current = engine;
    initializedRef.current = true;

    engine.start();

    setTimeout(() => {
      engine.liftOff();
    }, liftDelay);
  }, [enabled, liftDelay, selector, maxBodies]);

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        init();
      });
    });

    return () => {
      cancelAnimationFrame(timer);
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
      for (const meta of bodiesRef.current) {
        meta.el.style.transform = '';
        meta.el.style.willChange = '';
        meta.el.style.transformStyle = '';
      }
      bodiesRef.current = [];
      initializedRef.current = false;
    };
  }, [init]);

  return containerRef;
}
