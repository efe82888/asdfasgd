import { useEffect, useRef } from 'react';
import { WaveParams } from '../../types';

interface Props {
  params: WaveParams;
  isPlaying: boolean;
  isDark: boolean;
}

export default function WaveCanvas({ params, isPlaying, isDark }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);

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
      if (isPlaying) {
        timeRef.current += dt;
      }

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

      const midY = h * 0.54;
      const leftPad = 48;
      const rightPad = w - 32;
      const lambdaPx = params.wavelength;
      const omega = 2 * Math.PI * params.frequency;
      const k = (2 * Math.PI) / lambdaPx;
      const t = timeRef.current;

      // Grid & Equilibrium Axis
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = leftPad; gx < rightPad; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 60);
        ctx.lineTo(gx, h - 36);
        ctx.stroke();
      }
      for (let gy = 60; gy < h - 36; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(leftPad, gy);
        ctx.lineTo(rightPad, gy);
        ctx.stroke();
      }

      // Equilibrium Line
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(leftPad, midY);
      ctx.lineTo(rightPad, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      const lambdaMeters = (params.wavelength / 80).toFixed(2);
      const ampMeters = (params.amplitude / 20).toFixed(2);
      const speedVal = ((params.wavelength / 80) * params.frequency).toFixed(2);

      if (params.waveType === 'transverse') {
        // Transverse Sine Wave
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = leftPad; x <= rightPad; x += 3) {
          const y = midY - params.amplitude * Math.sin(k * (x - leftPad) - omega * t);
          if (x === leftPad) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Soft fill under wave
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.1)' : 'rgba(2, 132, 199, 0.08)';
        ctx.beginPath();
        ctx.moveTo(leftPad, midY);
        for (let x = leftPad; x <= rightPad; x += 4) {
          const y = midY - params.amplitude * Math.sin(k * (x - leftPad) - omega * t);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(rightPad, midY);
        ctx.closePath();
        ctx.fill();

        // Oscillating fixed-x medium particles (shows energy moves, medium oscillates in place)
        const markerX = leftPad + (rightPad - leftPad) * 0.35;
        const markerY = midY - params.amplitude * Math.sin(k * (markerX - leftPad) - omega * t);

        ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(markerX, midY - params.amplitude - 12);
        ctx.lineTo(markerX, midY + params.amplitude + 12);
        ctx.stroke();

        ctx.fillStyle = '#f43f5e';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(markerX, markerY, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Find first two crests in view to draw Wavelength bracket (λ)
        const phaseShift = omega * t;
        const nStart = Math.ceil((-phaseShift + Math.PI / 2) / (2 * Math.PI));
        const crest1X = leftPad + (phaseShift + Math.PI / 2 + (nStart - 1) * 2 * Math.PI) / k;
        const c1 = crest1X < leftPad + 20 ? crest1X + lambdaPx : crest1X;
        const c2 = c1 + lambdaPx;

        if (c2 < rightPad - 20) {
          const bracketY = midY - params.amplitude - 24;
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(c1, bracketY + 12);
          ctx.lineTo(c1, bracketY);
          ctx.lineTo(c2, bracketY);
          ctx.lineTo(c2, bracketY + 12);
          ctx.stroke();

          ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
          ctx.font = '700 14px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`λ = ${lambdaMeters} m`, (c1 + c2) / 2, bracketY - 10);
        }

        // Amplitude (A) marker on first crest or trough
        if (c1 > leftPad + 16 && c1 < rightPad - 16) {
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(c1, midY);
          ctx.lineTo(c1, midY - params.amplitude);
          ctx.stroke();
          ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
          ctx.font = '700 13px "IBM Plex Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`A = ${ampMeters} m`, c1 + 8, midY - params.amplitude / 2);
        }
      } else {
        // Longitudinal Wave (vertical bars / compression & rarefaction)
        const cols = 48;
        const spacing = (rightPad - leftPad) / cols;
        const maxDisp = Math.min(spacing * 1.15, params.amplitude * 0.35);

        for (let i = 0; i <= cols; i++) {
          const eqX = leftPad + i * spacing;
          const disp = maxDisp * Math.sin(k * (eqX - leftPad) - omega * t);
          const curX = eqX + disp;

          // Highlight compression density
          const densityFactor = -Math.cos(k * (eqX - leftPad) - omega * t); // +1 compressed, -1 rarefied
          ctx.strokeStyle =
            densityFactor > 0.35
              ? '#0ea5e9'
              : densityFactor < -0.35
              ? isDark
                ? '#475569'
                : '#cbd5e1'
              : isDark
              ? '#94a3b8'
              : '#64748b';
          ctx.lineWidth = densityFactor > 0.35 ? 3.5 : 2;

          ctx.beginPath();
          ctx.moveTo(curX, midY - 68);
          ctx.lineTo(curX, midY + 68);
          ctx.stroke();

          if (i === 16) {
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(curX, midY, 8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Sıkışma (Yüksek Basınç) ve Gevşeme (Düşük Basınç) Bölgeleri', w / 2, midY + 100);
      }

      // Top Status Banner
      ctx.textAlign = 'left';
      const typeLabel = params.waveType === 'transverse' ? 'Enine Dalga' : 'Boyuna Dalga';
      const banner = `${typeLabel} · Hız v = λ · f = ${speedVal} m/s  |  Periyot T = ${(1 / params.frequency).toFixed(2)} s`;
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

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [params, isPlaying, isDark]);

  return <canvas ref={canvasRef} className="w-full h-full block rounded-xl" />;
}
