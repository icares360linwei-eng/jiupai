import React, { useEffect, useRef } from 'react';
import { CORRIDOR_NODES } from '../data/jiupaiData';

interface CorridorCanvasOverlayProps {
  activeNodeId: string;
  perspective: 'all' | 'export' | 'import' | 'compliance';
}

interface RouteArc {
  fromId: string;
  toId: string;
  kind: 'export' | 'import';
  ctrlOffsetX: number;
  ctrlOffsetY: number;
}

const ROUTES: RouteArc[] = [
  { fromId: 'T1-01', toId: 'T1-02', kind: 'export', ctrlOffsetX: 2, ctrlOffsetY: -10 },
  { fromId: 'T1-01', toId: 'T1-03', kind: 'export', ctrlOffsetX: -2, ctrlOffsetY: -9 },
  { fromId: 'T1-01', toId: 'T1-04', kind: 'export', ctrlOffsetX: -4, ctrlOffsetY: -18 },
  { fromId: 'T1-05', toId: 'T1-01', kind: 'import', ctrlOffsetX: 8, ctrlOffsetY: 3 },
  { fromId: 'T1-06', toId: 'T1-01', kind: 'import', ctrlOffsetX: -6, ctrlOffsetY: 5 },
];

function evalQuad(t: number, p0: number, p1: number, p2: number): number {
  const mt = 1 - t;
  return mt * mt * p0 + 2 * mt * t * p1 + t * t * p2;
}

export const CorridorCanvasOverlay: React.FC<CorridorCanvasOverlayProps> = ({
  activeNodeId,
  perspective,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let progress = 0;

    const nodeMap = new Map(CORRIDOR_NODES.map((n) => [n.id, n]));

    const drawFrame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (const route of ROUTES) {
        const fromNode = nodeMap.get(route.fromId);
        const toNode = nodeMap.get(route.toId);
        if (!fromNode || !toNode) continue;

        const isVisibleByPerspective =
          perspective === 'all' ||
          (perspective === 'export' && route.kind === 'export') ||
          (perspective === 'import' && route.kind === 'import') ||
          (perspective === 'compliance' && (route.toId === 'T1-02' || route.toId === 'T1-04'));

        const isFocused =
          activeNodeId === 'T1-01' ||
          activeNodeId === route.fromId ||
          activeNodeId === route.toId;

        const x0 = (fromNode.x / 100) * rect.width;
        const y0 = (fromNode.y / 100) * rect.height;
        const x2 = (toNode.x / 100) * rect.width;
        const y2 = (toNode.y / 100) * rect.height;
        const cx = ((fromNode.x + toNode.x) / 2 + route.ctrlOffsetX) / 100 * rect.width;
        const cy = ((fromNode.y + toNode.y) / 2 + route.ctrlOffsetY) / 100 * rect.height;

        const alpha = !isVisibleByPerspective ? 0.08 : isFocused ? 0.92 : 0.32;
        const strokeColor =
          route.kind === 'export'
            ? `rgba(143, 199, 169, ${alpha})`
            : `rgba(216, 167, 94, ${alpha})`;

        // Base luminous arc
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x2, y2);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = isFocused && isVisibleByPerspective ? 2.2 : 1.25;
        if (route.kind === 'import') {
          ctx.setLineDash([5, 5]);
        }
        ctx.stroke();
        ctx.restore();

        // Flowing cargo particle beacons along the Bézier curve
        if (isVisibleByPerspective) {
          const particles = isFocused ? 3 : 1;
          for (let i = 0; i < particles; i++) {
            const t = (progress + i / particles) % 1;
            const px = evalQuad(t, x0, cx, x2);
            const py = evalQuad(t, y0, cy, y2);

            ctx.save();
            ctx.beginPath();
            ctx.arc(px, py, isFocused ? 3.5 : 2.3, 0, Math.PI * 2);
            ctx.fillStyle = route.kind === 'export' ? '#FBF9F5' : '#F4C67A';
            ctx.shadowColor = route.kind === 'export' ? '#5AA27D' : '#C88A3B';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.restore();
          }
        }
      }
    };

    if (prefersReduced) {
      progress = 0.45;
      drawFrame();
      return;
    }

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      progress = (progress + dt * 0.22) % 1;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeNodeId, perspective]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="corridor-bezier-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
