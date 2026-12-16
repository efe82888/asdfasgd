import { useEffect, useRef } from 'react';
import { InclinedParams } from '../../types';

interface Props {
  params: InclinedParams;
  isPlaying: boolean;
  isDark: boolean;
  resetSignal: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  label: string,
  labelOffsetX = 0,
  labelOffsetY = 0
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;

  const angle = Math.atan2(dy, dx);
  const headLen = 11;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 7), y2 - headLen * Math.sin(angle - Math.PI / 7));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 7), y2 - headLen * Math.sin(angle + Math.PI / 7));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '600 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lx = x2 + labelOffsetX;
    const ly = y2 + labelOffsetY;
    const metrics = ctx.measureText(label);
    const padX = 6;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.beginPath();
    ctx.roundRect(lx - metrics.width / 2 - padX, ly - 11, metrics.width + padX * 2, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, lx, ly);
  }
  ctx.restore();
}

export default function InclinedPlaneCanvas({ params, isPlaying, isDark, resetSignal }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simStateRef = useRef({ s: 0.14, v: 0 }); // s in [0.08, 0.85] along slope

  useEffect(() => {
    simStateRef.current = { s: 0.14, v: 0 };
  }, [resetSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(320, rect.width);
      const h = Math.max(260, rect.height);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const g = 10; // m/s^2
      const rad = (params.angle * Math.PI) / 180;
      const G = params.mass * g;
      const Gx = G * Math.sin(rad);
      const N = G * Math.cos(rad);
      const fsMax = params.friction * N;
      const isSliding = Gx > fsMax + 0.05;
      const netForce = isSliding ? Gx - fsMax : 0;
      const accel = netForce / params.mass;
      const fsActual = isSliding ? fsMax : Gx;

      if (isPlaying) {
        if (isSliding) {
          simStateRef.current.v += accel * dt * 0.28;
          simStateRef.current.s += simStateRef.current.v * dt;
          if (simStateRef.current.s > 0.84) {
            simStateRef.current.s = 0.12;
            simStateRef.current.v = 0;
          }
        } else {
          simStateRef.current.v = 0;
        }
      }

      // Draw subtle grid
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      const gridStep = 36;
      for (let gx = 0; gx < w; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Ramp geometry
      const marginX = Math.max(48, w * 0.09);
      const baseY = h - 52;
      const maxRampWidth = w - marginX * 2;
      const maxRampHeight = h - 135;

      let rampRun = maxRampWidth * 0.84;
      let rampRise = rampRun * Math.tan(rad);
      if (rampRise > maxRampHeight) {
        rampRise = maxRampHeight;
        rampRun = rampRise / Math.tan(rad);
      }

      const startX = (w - rampRun) / 2;
      const topX = startX;
      const topY = baseY - rampRise;
      const bottomX = startX + rampRun;
      const bottomY = baseY;

      // Ground line
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(marginX * 0.5, baseY);
      ctx.lineTo(w - marginX * 0.5, baseY);
      ctx.stroke();

      // Ramp body fill
      const rampGrad = ctx.createLinearGradient(topX, topY, bottomX, bottomY);
      if (isDark) {
        rampGrad.addColorStop(0, '#1e293b');
        rampGrad.addColorStop(1, '#0f172a');
      } else {
        rampGrad.addColorStop(0, '#e2e8f0');
        rampGrad.addColorStop(1, '#cbd5e1');
      }
      ctx.fillStyle = rampGrad;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.lineTo(bottomX, bottomY);
      ctx.lineTo(topX, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Surface roughness dots along slope proportional to friction
      const slopeLen = Math.hypot(rampRun, rampRise);
      const ux = (bottomX - topX) / slopeLen;
      const uy = (bottomY - topY) / slopeLen;
      const nx = uy; // outward normal pointing up-right
      const ny = -ux;

      if (params.friction > 0.02) {
        const tickCount = Math.floor(slopeLen / 16);
        ctx.fillStyle = isDark ? 'rgba(251, 191, 36, 0.7)' : 'rgba(180, 83, 9, 0.7)';
        for (let i = 1; i < tickCount; i++) {
          const t = i / tickCount;
          const px = topX + ux * slopeLen * t;
          const py = topY + uy * slopeLen * t;
          const r = 1 + params.friction * 2.5;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Icy smooth highlight
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.lineTo(bottomX, bottomY);
        ctx.stroke();
      }

      // Angle arc at bottom-right vertex
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(bottomX, bottomY, 48, Math.PI, Math.PI + rad, false);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
      ctx.font = '700 15px "IBM Plex Mono", monospace';
      ctx.fillText(`θ = ${params.angle}°`, bottomX - 115, bottomY - 14);
      ctx.restore();

      // Crate block position on slope
      const boxW = 58 + params.mass * 0.9;
      const boxH = 42 + params.mass * 0.6;
      const posAlong = simStateRef.current.s * slopeLen;
      const contactX = topX + ux * posAlong;
      const contactY = topY + uy * posAlong;
      const centerX = contactX + nx * (boxH / 2);
      const centerY = contactY + ny * (boxH / 2);

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rad);

      // Crate shadow
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.roundRect(-boxW / 2 + 3, -boxH / 2 + 4, boxW, boxH, 8);
      ctx.fill();

      // Crate body
      ctx.fillStyle = isSliding ? '#0284c7' : '#059669';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, 8);
      ctx.fill();
      ctx.stroke();

      // Mass label on crate
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 16px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${params.mass} kg`, 0, 0);
      ctx.restore();

      // Draw Force Vectors from center of mass
      const scale = 0.85;
      const gLen = Math.min(130, Math.max(42, G * scale));
      const nLen = gLen * Math.cos(rad);
      const gxLen = gLen * Math.sin(rad);
      const fsLen = (fsActual / G) * gLen;

      // Weight G (straight down)
      drawArrow(ctx, centerX, centerY, centerX, centerY + gLen, '#ef4444', `G = ${G.toFixed(0)} N`, 0, 16);

      // Normal Force N (perpendicular up-right)
      drawArrow(
        ctx,
        centerX,
        centerY,
        centerX + nx * nLen,
        centerY + ny * nLen,
        '#38bdf8',
        `N = ${N.toFixed(1)} N`,
        22,
        -12
      );

      // Parallel Gravity component Gx (down slope)
      drawArrow(
        ctx,
        centerX,
        centerY,
        centerX + ux * gxLen,
        centerY + uy * gxLen,
        '#f59e0b',
        `Gx = ${Gx.toFixed(1)} N`,
        26,
        14
      );

      // Friction Force fs (up slope)
      if (fsActual > 0.5) {
        drawArrow(
          ctx,
          centerX,
          centerY,
          centerX - ux * fsLen,
          centerY - uy * fsLen,
          '#a855f7',
          `fs = ${fsActual.toFixed(1)} N`,
          -22,
          -16
        );
      }

      // Live Physics Status Banner top-left of Canvas
      ctx.save();
      const statusText = isSliding
        ? `▶ KAYIYOR · İvme a = ${accel.toFixed(2)} m/s²`
        : `■ DENGEDE · Net Kuvvet = 0 N`;
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(statusText).width;
      ctx.fillStyle = isSliding
        ? isDark
          ? 'rgba(2, 132, 199, 0.25)'
          : 'rgba(2, 132, 199, 0.14)'
        : isDark
        ? 'rgba(5, 150, 105, 0.25)'
        : 'rgba(5, 150, 105, 0.14)';
      ctx.strokeStyle = isSliding ? '#0284c7' : '#059669';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(18, 16, tw + 28, 36, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.textBaseline = 'middle';
      ctx.fillText(statusText, 32, 34);

      // Max friction threshold readout top-right
      const infoText = `fs(maks) = ${fsMax.toFixed(1)} N  |  Gx = ${Gx.toFixed(1)} N`;
      ctx.font = '600 13px "IBM Plex Mono", monospace';
      const iw = ctx.measureText(infoText).width;
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(w - iw - 42, 16, iw + 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.fillText(infoText, w - iw - 30, 33);
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [params, isPlaying, isDark]);

  return <canvas ref={canvasRef} className="w-full h-full block rounded-xl" />;
}
