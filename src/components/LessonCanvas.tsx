import { useEffect, useRef } from 'react';
import { LessonDefinition, LessonParameters } from '../types';

interface Props { lesson: LessonDefinition; params: LessonParameters; running: boolean; }
const text = (ctx: CanvasRenderingContext2D, value: string, x: number, y: number, color = '#e2e8f0', size = 15) => { ctx.fillStyle = color; ctx.font = `600 ${size}px system-ui`; ctx.fillText(value, x, y); };

export default function LessonCanvas({ lesson, params, running }: Props) {
  const ref = useRef<HTMLCanvasElement>(null); const time = useRef(0);
  useEffect(() => {
    const canvas = ref.current; const ctx = canvas?.getContext('2d'); if (!canvas || !ctx) return;
    let frame = 0; let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(.05, (now-last)/1000); last=now; if(running) time.current+=dt;
      const r=canvas.getBoundingClientRect(), dpr=window.devicePixelRatio||1, w=Math.max(320,r.width), h=Math.max(300,r.height);
      const pixelW = Math.round(w * dpr), pixelH = Math.round(h * dpr);
      if(canvas.width!==pixelW || canvas.height!==pixelH){canvas.width=pixelW;canvas.height=pixelH;} ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
      ctx.fillStyle='#0f172a';ctx.fillRect(0,0,w,h); ctx.strokeStyle='rgba(148,163,184,.15)';ctx.lineWidth=1;
      for(let x=30;x<w;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();} for(let y=30;y<h;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
      if(lesson.scene==='parabola'){ const ox=w/2, oy=h*.58, scale=34; ctx.strokeStyle='#94a3b8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(20,oy);ctx.lineTo(w-20,oy);ctx.moveTo(ox,20);ctx.lineTo(ox,h-24);ctx.stroke();ctx.strokeStyle=lesson.accent;ctx.lineWidth=4;ctx.beginPath();for(let px=20;px<w-20;px+=2){const x=(px-ox)/scale,y=params.a*x*x+params.b*x+params.c,py=oy-y*scale;px===20?ctx.moveTo(px,py):ctx.lineTo(px,py);}ctx.stroke(); const vx=-params.b/(2*params.a),vy=params.a*vx*vx+params.b*vx+params.c;ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.arc(ox+vx*scale,oy-vy*scale,6,0,7);ctx.fill();text(ctx,`Tepe (${vx.toFixed(1)}, ${vy.toFixed(1)})`,24,30,lesson.accent); }
      else if(lesson.scene==='projectile'){ const g=9.8, rad=params.angle*Math.PI/180, vx=params.speed*Math.cos(rad), vy=params.speed*Math.sin(rad), total=2*vy/g, t=Math.min(total,(time.current% (total+1))); ctx.strokeStyle=lesson.accent;ctx.lineWidth=3;ctx.beginPath();for(let s=0;s<=total;s+=.03){const x=55+vx*s*7,y=h-42-(vy*s-.5*g*s*s)*7;s===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();const x=55+vx*t*7,y=h-42-(vy*t-.5*g*t*t)*7;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();text(ctx,`v₀ ${params.speed} m/s · θ ${params.angle}°`,24,30,lesson.accent); }
      else if(lesson.scene==='logic'){ const a=params.inputA,b=params.inputB,out=a&&b; const box=(x:number,y:number,label:string,on:boolean)=>{ctx.fillStyle=on?lesson.accent:'#334155';ctx.fillRect(x,y,115,65);text(ctx,`${label}: ${on?1:0}`,x+18,y+39,on?'#08111f':'#e2e8f0',20)};box(45,100,'A',a);box(45,205,'B',b);ctx.fillStyle='#1e293b';ctx.fillRect(w*.42,130,150,110);text(ctx,'AND',w*.42+45,190,lesson.accent,24);ctx.strokeStyle=out?lesson.accent:'#64748b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(160,133);ctx.lineTo(w*.42,160);ctx.moveTo(160,237);ctx.lineTo(w*.42,210);ctx.moveTo(w*.42+150,185);ctx.lineTo(w-70,185);ctx.stroke();box(w-65,153,'Ç',out);text(ctx,`Çıkış = ${out?1:0}`,24,35,lesson.accent); }
      else { const nodes=lesson.scene==='timeline'?['1919','1920','1921','1923']:lesson.scene==='sentence'?['Özne','Yüklem','Tamlayıcı','Anlam']:['Değer','Niyet','Davranış','Etki']; const y=h/2;ctx.strokeStyle=lesson.accent;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(80,y);ctx.lineTo(w-80,y);ctx.stroke();nodes.forEach((node,i)=>{const x=80+i*(w-160)/(nodes.length-1),active=i<=params.step;ctx.fillStyle=active?lesson.accent:'#334155';ctx.beginPath();ctx.arc(x,y,30,0,7);ctx.fill();text(ctx,node,x-28,y+58,active?'#f8fafc':'#94a3b8',14)});text(ctx,lesson.topic,24,34,lesson.accent,18); }
      frame=requestAnimationFrame(draw);
    }; frame=requestAnimationFrame(draw); return()=>cancelAnimationFrame(frame);
  },[lesson,params,running]);
  return <canvas ref={ref} className="h-full min-h-[360px] w-full rounded-xl" aria-label={`${lesson.title} etkileşimli 2D simülasyonu`} />;
}
