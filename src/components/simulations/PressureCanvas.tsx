import { useEffect, useRef } from 'react';
import { PressureParams } from '../../types';

interface Props {
  params: PressureParams;
  isPlaying: boolean;
  isDark: boolean;
}

export default function PressureCanvas({ params, isPlaying, isDark }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);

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
      if (isPlaying) phaseRef.current += dt * 3.2;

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

      // Subtle background grid
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 36) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 36) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      if (params.subMode === 'liquid') {
        // LIQUID PRESSURE: P = h * d * g (g=10)
        const g = 10;
        const pressureKpa = params.depth * params.density * g; // kPa
        const tankBottomY = h - 46;
        const maxTankH = h - 115;
        const tankTopY = tankBottomY - maxTankH;
        const centerX = w * 0.34;
        const baseW = 150;

        let topW = baseW;
        if (params.containerShape === 'wide') topW = baseW * 1.45;
        if (params.containerShape === 'narrow') topW = baseW * 0.65;

        const liquidFrac = params.depth / 10;
        const liquidY = tankBottomY - maxTankH * liquidFrac;

        // Calculate interpolated container width at liquidY
        const fracFromBottom = liquidFrac;
        const widthAtSurface = baseW + (topW - baseW) * fracFromBottom;

        // Liquid color based on density
        let liqColorTop = 'rgba(14, 165, 233, 0.55)';
        let liqColorBot = 'rgba(2, 132, 199, 0.85)';
        let liqLabel = 'Saf Su';
        if (params.density < 0.95) {
          liqColorTop = 'rgba(250, 204, 21, 0.55)';
          liqColorBot = 'rgba(217, 119, 6, 0.82)';
          liqLabel = 'Sıvı Yağ';
        } else if (params.density > 1.3 && params.density < 1.8) {
          liqColorTop = 'rgba(45, 212, 191, 0.6)';
          liqColorBot = 'rgba(13, 148, 136, 0.88)';
          liqLabel = 'Tuzlu Su';
        } else if (params.density >= 1.8) {
          liqColorTop = 'rgba(148, 163, 184, 0.72)';
          liqColorBot = 'rgba(71, 85, 105, 0.94)';
          liqLabel = 'Yoğun Sıvı';
        }

        // Draw liquid polygon with animated surface ripple
        const grad = ctx.createLinearGradient(0, liquidY, 0, tankBottomY);
        grad.addColorStop(0, liqColorTop);
        grad.addColorStop(1, liqColorBot);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(centerX - baseW / 2, tankBottomY);
        ctx.lineTo(centerX + baseW / 2, tankBottomY);
        ctx.lineTo(centerX + widthAtSurface / 2, liquidY);
        const steps = 16;
        for (let i = steps; i >= 0; i--) {
          const rx = centerX - widthAtSurface / 2 + (widthAtSurface * i) / steps;
          const ry = liquidY + Math.sin(phaseRef.current + i * 0.6) * 2.5;
          ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fill();

        // Draw Tank Outline
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX - topW / 2, tankTopY);
        ctx.lineTo(centerX - baseW / 2, tankBottomY);
        ctx.lineTo(centerX + baseW / 2, tankBottomY);
        ctx.lineTo(centerX + topW / 2, tankTopY);
        ctx.stroke();

        // Depth Ruler on left of tank
        const rulerX = centerX - Math.max(baseW, topW) / 2 - 36;
        ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rulerX, tankTopY);
        ctx.lineTo(rulerX, tankBottomY);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '600 12px "IBM Plex Mono", monospace';
        ctx.textAlign = 'right';
        for (let m = 0; m <= 10; m += 2) {
          const tickY = tankBottomY - (maxTankH * m) / 10;
          ctx.beginPath();
          ctx.moveTo(rulerX - 6, tickY);
          ctx.lineTo(rulerX + 6, tickY);
          ctx.stroke();
          ctx.fillText(`${m}m`, rulerX - 10, tickY + 4);
        }

        // Draw 3 pressure water jets from right wall (proportional to local depth!)
        const jetHeights = [0.25, 0.55, 0.85];
        jetHeights.forEach((relH) => {
          const holeY = tankBottomY - maxTankH * relH;
          if (holeY > liquidY + 8) {
            const localDepth = ((holeY - liquidY) / maxTankH) * 10;
            const tFrac = 1 - relH;
            const wallX = centerX + (baseW / 2 + ((topW - baseW) / 2) * relH);

            // Hole nozzle
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(wallX, holeY, 4.5, 0, Math.PI * 2);
            ctx.fill();

            // Parabolic stream
            const range = Math.sqrt(localDepth * params.density) * (w * 0.085);
            const dropH = tankBottomY - holeY;
            ctx.strokeStyle = params.density < 0.95 ? '#fbbf24' : '#38bdf8';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(wallX, holeY);
            for (let t = 0.05; t <= 1.01; t += 0.08) {
              const sx = wallX + range * t;
              const sy = holeY + dropH * t * t;
              ctx.lineTo(sx, sy);
            }
            ctx.stroke();

            // Animated droplet pulse along curve
            const pulseT = (phaseRef.current * 0.45 + tFrac) % 1;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(wallX + range * pulseT, holeY + dropH * pulseT * pulseT, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Right Side: Manometer Dial & Live Equation Card
        const gaugeX = w * 0.78;
        const gaugeY = h * 0.42;
        const gaugeR = Math.min(82, w * 0.13);

        // Dial background
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(gaugeX, gaugeY, gaugeR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gauge arc
        const maxP = 200; // kPa
        const ratio = Math.min(1, pressureKpa / maxP);
        const startA = Math.PI * 0.75;
        const endA = Math.PI * 2.25;
        ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(gaugeX, gaugeY, gaugeR - 14, startA, endA);
        ctx.stroke();

        ctx.strokeStyle = pressureKpa > 120 ? '#ef4444' : pressureKpa > 65 ? '#f59e0b' : '#0ea5e9';
        ctx.beginPath();
        ctx.arc(gaugeX, gaugeY, gaugeR - 14, startA, startA + (endA - startA) * ratio);
        ctx.stroke();

        // Needle
        const needleA = startA + (endA - startA) * ratio;
        ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(gaugeX, gaugeY);
        ctx.lineTo(gaugeX + Math.cos(needleA) * (gaugeR - 22), gaugeY + Math.sin(needleA) * (gaugeR - 22));
        ctx.stroke();

        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 20px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${pressureKpa.toFixed(1)} kPa`, gaugeX, gaugeY + gaugeR + 30);
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText(`${liqLabel} · d = ${params.density.toFixed(1)} g/cm³`, gaugeX, gaugeY + gaugeR + 54);

        // Status banner top-left
        ctx.textAlign = 'left';
        const shapeName =
          params.containerShape === 'straight'
            ? 'Düz Kap'
            : params.containerShape === 'wide'
            ? 'Genişleyen Kap'
            : 'Daralan Kap';
        const banner = `SIVI BASINCI · ${shapeName} · P = ${params.depth} × ${params.density.toFixed(1)} × 10 = ${pressureKpa.toFixed(0)} kPa`;
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        const bw = ctx.measureText(banner).width;
        ctx.fillStyle = isDark ? 'rgba(14, 165, 233, 0.2)' : 'rgba(14, 165, 233, 0.12)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(18, 16, bw + 26, 36, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText(banner, 31, 39);
      } else {
        // SOLID PRESSURE: P = G / S
        const solidP = params.weight / params.area; // Pa
        const foamTopBaseY = h * 0.64;
        const sinkPx = Math.min(68, solidP * 0.68);
        const blockW = 64 + params.area * 46;
        const blockH = 56 + params.weight * 0.55;
        const centerX = w * 0.5;
        const blockLeft = centerX - blockW / 2;
        const blockRight = centerX + blockW / 2;
        const contactY = foamTopBaseY + sinkPx;
        const blockTopY = contactY - blockH;

        // Draw Sponge / Foam Surface compressing under block
        const foamGrad = ctx.createLinearGradient(0, foamTopBaseY, 0, h - 32);
        foamGrad.addColorStop(0, isDark ? '#d97706' : '#fbbf24');
        foamGrad.addColorStop(1, isDark ? '#78350f' : '#d97706');
        ctx.fillStyle = foamGrad;

        ctx.beginPath();
        ctx.moveTo(w * 0.12, h - 32);
        ctx.lineTo(w * 0.12, foamTopBaseY);
        ctx.lineTo(blockLeft - 24, foamTopBaseY);
        ctx.quadraticCurveTo(blockLeft - 6, foamTopBaseY, blockLeft, contactY);
        ctx.lineTo(blockRight, contactY);
        ctx.quadraticCurveTo(blockRight + 6, foamTopBaseY, blockRight + 24, foamTopBaseY);
        ctx.lineTo(w * 0.88, foamTopBaseY);
        ctx.lineTo(w * 0.88, h - 32);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw Solid Block
        ctx.fillStyle = isDark ? '#0284c7' : '#0369a1';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(blockLeft, blockTopY, blockW, blockH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '700 18px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`G = ${params.weight} N`, centerX, blockTopY + blockH / 2 - 4);
        ctx.font = '600 13px "IBM Plex Mono", monospace';
        ctx.fillText(`Temas Alanı S = ${params.area} m²`, centerX, blockTopY + blockH / 2 + 18);

        // Downward Weight Force Arrows
        const arrowCount = Math.max(2, Math.min(5, params.area + 1));
        for (let i = 0; i < arrowCount; i++) {
          const ax = blockLeft + ((i + 0.5) / arrowCount) * blockW;
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(ax, blockTopY - 38);
          ctx.lineTo(ax, blockTopY - 6);
          ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(ax, blockTopY - 4);
          ctx.lineTo(ax - 6, blockTopY - 14);
          ctx.lineTo(ax + 6, blockTopY - 14);
          ctx.closePath();
          ctx.fill();
        }

        // Batma derinliği indicator
        ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(blockLeft - 60, foamTopBaseY);
        ctx.lineTo(blockRight + 60, foamTopBaseY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isDark ? '#fde68a' : '#78350f';
        ctx.font = '700 14px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Batma: ${sinkPx.toFixed(0)} mm`, blockRight + 32, contactY - 6);

        // Top Banner
        const banner = `KATI BASINCI · P = ${params.weight} N / ${params.area} m² = ${solidP.toFixed(1)} Pa`;
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        const bw = ctx.measureText(banner).width;
        ctx.fillStyle = isDark ? 'rgba(217, 119, 6, 0.25)' : 'rgba(245, 158, 11, 0.16)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(18, 16, bw + 26, 36, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText(banner, 31, 39);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [params, isPlaying, isDark]);

  return <canvas ref={canvasRef} className="w-full h-full block rounded-xl" />;
}
