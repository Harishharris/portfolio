"use client";

import { useEffect, useRef } from "react";

const GRID_SIZE = 64;
const SEGMENT_STEP = 20;
const WAVE_FREQUENCY = 0.011;
const WAVE_SPEED = 4.2;
const WAVE_AMPLITUDE = 7;
const COLOR_BUCKETS = 12;

function buildPalette(steps: number): string[] {
  const palette: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const r = Math.round(36 + (196 - 36) * t);
    const g = Math.round(36 + (62 - 36) * t);
    const b = Math.round(36 + (6 - 36) * t);
    palette.push(`rgb(${r}, ${g}, ${b})`);
  }
  return palette;
}

const WAVE_PALETTE = buildPalette(COLOR_BUCKETS);

function sampleWave(x: number, y: number, timeSec: number) {
  const phase = (x + y) * WAVE_FREQUENCY - timeSec * WAVE_SPEED;
  const wave = Math.sin(phase);
  const crest = Math.pow((wave + 1) * 0.5, 2.1);
  return {
    offset: wave * WAVE_AMPLITUDE,
    crest,
  };
}

/**
 * Full-viewport canvas grid that ripples and illuminates in a medium-fast
 * diagonal wave traveling from the top-left corner to the bottom-right corner.
 */
export function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      const startX = -GRID_SIZE;
      const endX = width + GRID_SIZE;
      const startY = -GRID_SIZE;
      const endY = height + GRID_SIZE;

      const paths = Array.from({ length: COLOR_BUCKETS }, () => new Path2D());

      const appendAxisLines = (horizontal: boolean) => {
        const outerStart = horizontal ? startY : startX;
        const outerEnd = horizontal ? endY : endX;
        const innerStart = horizontal ? startX : startY;
        const innerEnd = horizontal ? endX : endY;

        for (let fixed = outerStart; fixed <= outerEnd; fixed += GRID_SIZE) {
          for (let pos = innerStart; pos < innerEnd; pos += SEGMENT_STEP) {
            const nextPos = pos + SEGMENT_STEP;
            const x1 = horizontal ? pos : fixed;
            const y1 = horizontal ? fixed : pos;
            const x2 = horizontal ? nextPos : fixed;
            const y2 = horizontal ? fixed : nextPos;

            const a = sampleWave(x1, y1, timeSec);
            const b = sampleWave(x2, y2, timeSec);
            const crest = (a.crest + b.crest) * 0.5;
            const bucket = Math.min(
              COLOR_BUCKETS - 1,
              Math.floor(crest * COLOR_BUCKETS)
            );

            const path = paths[bucket];
            path.moveTo(x1 + a.offset, y1 + a.offset);
            path.lineTo(x2 + b.offset, y2 + b.offset);
          }
        }
      };

      appendAxisLines(false);
      appendAxisLines(true);

      for (let i = 0; i < COLOR_BUCKETS; i++) {
        ctx.strokeStyle = WAVE_PALETTE[i];
        ctx.stroke(paths[i]);
      }

      // Highlight grid intersections riding the diagonal wave crests
      for (let gx = startX; gx <= endX; gx += GRID_SIZE) {
        for (let gy = startY; gy <= endY; gy += GRID_SIZE) {
          const point = sampleWave(gx, gy, timeSec);
          if (point.crest > 0.35) {
            const alpha = (point.crest - 0.35) * 0.9;
            ctx.fillStyle = `rgba(208, 64, 0, ${alpha.toFixed(3)})`;
            ctx.fillRect(gx + point.offset - 1.5, gy + point.offset - 1.5, 3, 3);
          }
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (mediaQuery.matches) {
      drawFrame(0);
    } else {
      const startTime = performance.now();
      const render = (now: number) => {
        drawFrame((now - startTime) / 1000);
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
