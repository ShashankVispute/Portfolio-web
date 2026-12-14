import { useEffect, useRef } from 'react';

interface DotWaveCanvasProps {
  className?: string;
  contained?: boolean;
  opacity?: number;
}

export default function DotWaveCanvas({
  className,
  contained = false,
  opacity = 1,
}: DotWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;

    const isMobile = window.innerWidth < 768;
    const COLS = isMobile ? 28 : 46;
    const ROWS = isMobile ? 18 : 28;
    const SPACING = isMobile ? 28 : 38;

    const FOCAL_LENGTH = 380;
    const CAMERA_PITCH = 0.55;

    let count = 0;
    let scrollY = window.scrollY;
    const mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999 };

    const resize = () => {
      if (contained && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      } else {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (contained) {
        const rect = canvas.getBoundingClientRect();
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = e.clientY - rect.top;
      } else {
        mouse.targetX = e.clientX;
        mouse.targetY = e.clientY;
      }
    };

    const handleMouseLeave = () => {
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    /* Pause animation loop when offscreen or tab hidden */
    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          animId = requestAnimationFrame(render);
        } else {
          isVisible = nowVisible;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const sinPitch = Math.sin(CAMERA_PITCH);
    const cosPitch = Math.cos(CAMERA_PITCH);
    const gridWidth = (COLS - 1) * SPACING;
    const gridDepth = (ROWS - 1) * SPACING;

    const render = () => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }

      count += 0.026;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.70;
      const scrollTerm = scrollY * 0.0012;
      const hasMouse = mouse.x > -1000;

      /* Batch dots into 3 paths (dim, bright, cursor-glow) for ~400x fewer canvas draw calls */
      const dimDots: number[] = [];
      const midDots: number[] = [];
      const glowDots: number[] = [];

      for (let r = 0; r < ROWS; r++) {
        const worldZ = r * SPACING - gridDepth / 2 + 100;
        const cosR = Math.cos(r * 0.15 + count * 0.85) * 18;

        for (let c = 0; c < COLS; c++) {
          const worldX = c * SPACING - gridWidth / 2;
          const waveY =
            Math.sin(c * 0.15 + count + scrollTerm) * 24 +
            cosR +
            Math.sin((c + r) * 0.09 + count * 1.2) * 12;

          const rotY = worldZ * sinPitch + waveY * cosPitch;
          const rotZ = worldZ * cosPitch - waveY * sinPitch;

          const perspective = FOCAL_LENGTH / (FOCAL_LENGTH + rotZ + 200);
          if (perspective <= 0) continue;

          const screenX = centerX + worldX * perspective;
          let screenY = centerY + rotY * perspective;

          let mouseDistortion = 0;
          if (hasMouse) {
            const dx = screenX - mouse.x;
            const dy = screenY - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 36100) { // 190^2
              const factor = 1 - Math.sqrt(distSq) / 190;
              mouseDistortion = Math.sin(factor * Math.PI) * 32;
              screenY -= mouseDistortion * perspective;
            }
          }

          const size = Math.max(1.2, 3.4 * perspective);
          if (mouseDistortion > 5) {
            glowDots.push(screenX, screenY, size);
          } else if (perspective > 0.48) {
            midDots.push(screenX, screenY, size);
          } else {
            dimDots.push(screenX, screenY, size);
          }
        }
      }

      if (dimDots.length) {
        ctx.fillStyle = 'rgba(220, 215, 215, 0.16)';
        ctx.beginPath();
        for (let i = 0; i < dimDots.length; i += 3) {
          const s = dimDots[i + 2];
          ctx.rect(dimDots[i], dimDots[i + 1], s, s);
        }
        ctx.fill();
      }

      if (midDots.length) {
        ctx.fillStyle = 'rgba(220, 215, 215, 0.38)';
        ctx.beginPath();
        for (let i = 0; i < midDots.length; i += 3) {
          const s = midDots[i + 2];
          ctx.rect(midDots[i], midDots[i + 1], s, s);
        }
        ctx.fill();
      }

      if (glowDots.length) {
        ctx.fillStyle = 'rgba(229, 30, 42, 0.78)';
        ctx.beginPath();
        for (let i = 0; i < glowDots.length; i += 3) {
          const s = glowDots[i + 2] * 1.15;
          ctx.rect(glowDots[i], glowDots[i + 1], s, s);
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [contained]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: contained ? 'absolute' : 'fixed',
        inset: 0,
        width: contained ? '100%' : '100vw',
        height: contained ? '100%' : '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
      }}
    />
  );
}
