import React, { useEffect, useId, useRef } from 'react';
import { cn } from '../lib/utils';

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  alphaSpeed: number;
  color: string;
}

export const SparklesCore = ({
  id,
  className,
  background = 'transparent',
  minSize = 0.5,
  maxSize = 2,
  speed = 0.7,
  particleColor = '#8b5cf6',
  particleDensity = 70,
}: ParticlesProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const generatedId = useId();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const colors = [particleColor, '#ec4899', '#f97316'];
    const count = Math.max(15, Math.min(particleDensity, 85));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let isVisible = true;
    let particles: SparkleParticle[] = [];

    const createParticle = (w: number, h: number): SparkleParticle => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = (0.12 + Math.random() * 0.35) * Math.max(speed, 0.2);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        radius: minSize + Math.random() * Math.max(0.2, maxSize - minSize),
        alpha: 0.2 + Math.random() * 0.6,
        alphaDir: Math.random() > 0.5 ? 1 : -1,
        alphaSpeed: (0.004 + Math.random() * 0.01) * Math.max(speed, 0.3),
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        particles = Array.from({ length: count }, () =>
          createParticle(width, height)
        );
      } else {
        for (const p of particles) {
          if (p.x > width) p.x = Math.random() * width;
          if (p.y > height) p.y = Math.random() * height;
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          else if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          else if (p.y > height) p.y = 0;

          p.alpha += p.alphaDir * p.alphaSpeed;
          if (p.alpha >= 0.85) {
            p.alpha = 0.85;
            p.alphaDir = -1;
          } else if (p.alpha <= 0.15) {
            p.alpha = 0.15;
            p.alphaDir = 1;
          }
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!isVisible || document.hidden) {
        animationFrameId = 0;
        return;
      }
      drawFrame();
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!animationFrameId && isVisible && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) drawFrame();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [minSize, maxSize, speed, particleColor, particleDensity]);

  return (
    <div
      ref={containerRef}
      id={id || generatedId}
      className={cn('relative w-full h-full pointer-events-none', className)}
      style={{ backgroundColor: background }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
