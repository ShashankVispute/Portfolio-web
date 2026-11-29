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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const isMobile = window.innerWidth < 768;
    const COLS = isMobile ? 42 : 72;
    const ROWS = isMobile ? 26 : 44;
    const SPACING = isMobile ? 22 : 30;

    const FOCAL_LENGTH = 380;
    const CAMERA_PITCH = 0.55; // 3D Pitch looking down onto grid matrix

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

    const render = () => {
      count += 0.026;

      // Smooth cursor interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.09;
      mouse.y += (mouse.targetY - mouse.y) * 0.09;

      ctx.clearRect(0, 0, width, height);

      // Position grid origin at the bottom portion of viewport (top stays clear & blank)
      const centerX = width * 0.5;
      const centerY = height * 0.70;

      const gridWidth = (COLS - 1) * SPACING;
      const gridDepth = (ROWS - 1) * SPACING;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const worldX = c * SPACING - gridWidth / 2;
          const worldZ = r * SPACING - gridDepth / 2 + 100;

          // 3D undulating terrain equation
          let waveY =
            Math.sin(c * 0.15 + count + scrollY * 0.0012) * 24 +
            Math.cos(r * 0.15 + count * 0.85) * 18 +
            Math.sin((c + r) * 0.09 + count * 1.2) * 12;

          // 3D rotation matrix looking down onto grid
          const rotY = worldZ * Math.sin(CAMERA_PITCH) + waveY * Math.cos(CAMERA_PITCH);
          const rotZ = worldZ * Math.cos(CAMERA_PITCH) - waveY * Math.sin(CAMERA_PITCH);

          const perspective = FOCAL_LENGTH / (FOCAL_LENGTH + rotZ + 200);
          if (perspective <= 0) continue;

          const screenX = centerX + worldX * perspective;
          const screenY = centerY + rotY * perspective;

          // Mouse cursor ripple distortion
          let mouseDistortion = 0;
          if (mouse.x > -1000) {
            const dx = screenX - mouse.x;
            const dy = screenY - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 190;

            if (dist < radius) {
              const factor = (1 - dist / radius);
              mouseDistortion = Math.sin(factor * Math.PI) * 32;
            }
          }

          const finalScreenY = screenY - mouseDistortion * perspective;

          // Soft, non-glaring dot brightness
          const dotRadius = Math.max(0.6, 2.0 * perspective);
          const baseAlpha = Math.min(0.5, Math.max(0.06, (perspective - 0.12) * 0.6));
          const opacity = Math.min(0.7, baseAlpha + (mouseDistortion > 0 ? 0.22 : 0));

          ctx.beginPath();
          ctx.arc(screenX, finalScreenY, dotRadius, 0, Math.PI * 2);

          if (mouseDistortion > 5) {
            // Soft crimson glow distortion near cursor
            ctx.fillStyle = `rgba(220, 60, 80, ${opacity * 1.1})`;
          } else {
            // Subtle off-white dot grid
            ctx.fillStyle = `rgba(220, 215, 215, ${opacity})`;
          }
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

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
