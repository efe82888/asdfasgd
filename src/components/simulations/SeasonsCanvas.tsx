import { useEffect, useRef } from 'react';
import { SeasonsParams } from '../../types';

interface Props {
  params: SeasonsParams;
  isPlaying: boolean;
  isDark: boolean;
}

function getDateInfo(orbitDeg: number) {
  const norm = ((orbitDeg % 360) + 360) % 360;
  // 0 = 21 Haziran (North tilted toward Sun)
  // 90 = 23 Eylül
  // 180 = 21 Aralık (North tilted away from Sun)
  // 270 = 21 Mart
  if (norm < 45 || norm >= 315) {
    return {
      dateLabel: '21 Haziran Civarı (Yaz Gündönümü)',
      northSeason: 'Yaz (Uzun Gündüz)',
      southSeason: 'Kış (Uzun Gece)',
      subsolar: 'Yengeç Dönencesi (23.5° K)',
    };
  }
  if (norm >= 45 && norm < 135) {
    return {
      dateLabel: '23 Eylül Civarı (Sonbahar Ekinoksu)',
      northSeason: 'Sonbahar (12s Gece/Gündüz)',
      southSeason: 'İlkbahar (12s Gece/Gündüz)',
      subsolar: 'Ekvator (0°)',
    };
  }
  if (norm >= 135 && norm < 225) {
    return {
      dateLabel: '21 Aralık Civarı (Kış Gündönümü)',
      northSeason: 'Kış (Uzun Gece)',
      southSeason: 'Yaz (Uzun Gündüz)',
      subsolar: 'Oğlak Dönencesi (23.5° G)',
    };
  }
  return {
    dateLabel: '21 Mart Civarı (İlkbahar Ekinoksu)',
    northSeason: 'İlkbahar (12s Gece/Gündüz)',
    southSeason: 'Sonbahar (12s Gece/Gündüz)',
    subsolar: 'Ekvator (0°)',
  };
}

export default function SeasonsCanvas({ params, isPlaying, isDark }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseRef = useRef(0);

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
      if (isPlaying) pulseRef.current += dt * 2.2;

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

      // Space backdrop subtle stars in dark mode or clean grid in light mode
      if (isDark) {
        ctx.fillStyle = '#090f1d';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
        for (let i = 0; i < 36; i++) {
          const sx = ((i * 197) % w);
          const sy = ((i * 113) % h);
          ctx.beginPath();
          ctx.arc(sx, sy, (i % 2) + 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Effective tilt toward Sun based on orbitAngle:
      // At 0° (21 Haziran), North pole tilts toward left (where Sun rays come from): effectiveTilt = -tilt
      // At 180° (21 Aralık), North pole tilts away from Sun: effectiveTilt = +tilt
      const orbitRad = (params.orbitAngle * Math.PI) / 180;
      const effectiveTiltDeg = -params.tilt * Math.cos(orbitRad);
      const effectiveTiltRad = (effectiveTiltDeg * Math.PI) / 180;

      // Sun on the left edge
      const sunX = 48;
      const sunY = h * 0.54;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 85);
      sunGrad.addColorStop(0, '#fef08a');
      sunGrad.addColorStop(0.55, '#f59e0b');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 85, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GÜNEŞ', sunX, sunY + 4);

      // Earth Globe in center-left
      const earthX = w * 0.42;
      const earthY = h * 0.54;
      const earthR = Math.min(110, Math.min(w * 0.17, h * 0.3));

      // Parallel Sun Rays hitting Earth
      const rayCount = 7;
      for (let i = -3; i <= 3; i++) {
        const ry = earthY + (i * earthR) / 3.4;
        const hitX = earthX - Math.sqrt(Math.max(0, earthR * earthR - (ry - earthY) * (ry - earthY)));
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sunX + 42, ry);
        ctx.lineTo(hitX - 4, ry);
        ctx.stroke();

        // Animated light pulse packet
        const pulseX = sunX + 46 + ((pulseRef.current * 90 + i * 25) % Math.max(40, hitX - sunX - 56));
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(pulseX, ry, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Earth Sphere
      ctx.save();
      ctx.translate(earthX, earthY);
      ctx.rotate(effectiveTiltRad);

      // Day side ocean
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(0, 0, earthR, 0, Math.PI * 2);
      ctx.fill();

      // Simple stylized landmass patches
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(-earthR * 0.25, -earthR * 0.28, earthR * 0.28, earthR * 0.18, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(earthR * 0.1, earthR * 0.22, earthR * 0.22, earthR * 0.26, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Equator & Tropics
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-earthR, 0);
      ctx.lineTo(earthR, 0);
      ctx.stroke();

      // Tropics (dashed)
      const tropicY = earthR * Math.sin((23.5 * Math.PI) / 180);
      const tropicHalfW = Math.sqrt(Math.max(0, earthR * earthR - tropicY * tropicY));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-tropicHalfW, -tropicY);
      ctx.lineTo(tropicHalfW, -tropicY);
      ctx.moveTo(-tropicHalfW, tropicY);
      ctx.lineTo(tropicHalfW, tropicY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rotation Axis Stick
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -earthR - 26);
      ctx.lineTo(0, earthR + 26);
      ctx.stroke();

      ctx.fillStyle = '#fda4af';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Kuzey (K)', 0, -earthR - 34);
      ctx.fillText('Güney (G)', 0, earthR + 40);
      ctx.restore();

      // Night hemisphere shadow (aligned vertically with Sun on the left!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthR + 0.5, -Math.PI / 2, Math.PI / 2, false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(2, 6, 23, 0.66)';
      ctx.fill();

      // Terminator line (Aydınlanma Çemberi)
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(earthX, earthY - earthR);
      ctx.lineTo(earthX, earthY + earthR);
      ctx.stroke();
      ctx.restore();

      // Right Side: Energy Concentration Inset Card
      const cardX = w * 0.66;
      const cardY = 72;
      const cardW = w * 0.31;
      const cardH = h - 94;

      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.85)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 12);
      ctx.fill();
      ctx.stroke();

      // Calculate solar angle at Northern mid-latitude (40° N, Turkey)
      const northIncidence = Math.max(15, Math.min(90, 50 - effectiveTiltDeg));
      const southIncidence = Math.max(15, Math.min(90, 50 + effectiveTiltDeg));
      const northEnergyPct = Math.round(Math.sin((northIncidence * Math.PI) / 180) * 100);
      const southEnergyPct = Math.round(Math.sin((southIncidence * Math.PI) / 180) * 100);

      const info = getDateInfo(params.orbitAngle);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Birim Yüzey Enerjisi', cardX + 16, cardY + 28);

      // North Hemisphere Beam Spot
      const spotCx = cardX + cardW / 2;
      const spotNorthY = cardY + 76;
      const stretchN = 1 / Math.max(0.38, Math.sin((northIncidence * Math.PI) / 180));
      ctx.fillStyle = northEnergyPct > 70 ? 'rgba(245, 158, 11, 0.85)' : 'rgba(56, 189, 248, 0.55)';
      ctx.beginPath();
      ctx.ellipse(spotCx, spotNorthY, Math.min(cardW * 0.36, 22 * stretchN), 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Kuzey (Türkiye): %${northEnergyPct} Yoğunluk`, cardX + 16, spotNorthY + 34);
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText(`Mevsim: ${info.northSeason}`, cardX + 16, spotNorthY + 52);

      // Divider
      ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(cardX + 16, spotNorthY + 68);
      ctx.lineTo(cardX + cardW - 16, spotNorthY + 68);
      ctx.stroke();

      // South Hemisphere Beam Spot
      const spotSouthY = spotNorthY + 104;
      const stretchS = 1 / Math.max(0.38, Math.sin((southIncidence * Math.PI) / 180));
      ctx.fillStyle = southEnergyPct > 70 ? 'rgba(245, 158, 11, 0.85)' : 'rgba(56, 189, 248, 0.55)';
      ctx.beginPath();
      ctx.ellipse(spotCx, spotSouthY, Math.min(cardW * 0.36, 22 * stretchS), 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Güney Yarım Küre: %${southEnergyPct} Yoğunluk`, cardX + 16, spotSouthY + 34);
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.fillText(`Mevsim: ${info.southSeason}`, cardX + 16, spotSouthY + 52);

      // Top Status Banner
      ctx.textAlign = 'left';
      const banner = `${info.dateLabel} · Eksen: ${params.tilt.toFixed(1)}° · Dik Gelen: ${info.subsolar}`;
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      const bw = ctx.measureText(banner).width;
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.14)';
      ctx.strokeStyle = '#d97706';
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
