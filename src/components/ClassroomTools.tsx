import { useEffect, useState } from 'react';
import { Bell, Eye, EyeOff, RotateCcw, Timer } from 'lucide-react';

interface Props { topic: string; focus: boolean; onFocus: () => void; }
export default function ClassroomTools({ topic, focus, onFocus }: Props) {
  const [seconds,setSeconds]=useState(0),[active,setActive]=useState(false);
  useEffect(()=>{if(!active)return;const id=window.setInterval(()=>setSeconds(x=>x+1),1000);return()=>window.clearInterval(id);},[active]);
  const clock=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  return <section className="no-print mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto]"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-600">Ders akışı</p><p className="mt-1 font-semibold text-slate-800">1. Keşfet <span className="mx-1 text-slate-300">→</span> 2. Uygula <span className="mx-1 text-slate-300">→</span> 3. Değerlendir</p><p className="mt-1 text-sm text-slate-500">Bugünün konusu: {topic}</p></div><div className="flex items-center gap-2 rounded-lg bg-slate-100 px-4"><Timer className="h-5 w-5 text-violet-600"/><span className="font-mono text-xl font-bold text-slate-800">{clock}</span><button onClick={()=>setActive(x=>!x)} className="min-h-[44px] rounded px-3 font-semibold text-violet-700">{active?'Duraklat':'Başlat'}</button><button onClick={()=>{setActive(false);setSeconds(0)}} aria-label="Sayacı sıfırla" className="p-2 text-slate-600"><RotateCcw className="h-4 w-4"/></button></div><button onClick={onFocus} className="min-h-[52px] rounded-lg border border-slate-300 px-4 font-semibold text-slate-700">{focus?<EyeOff className="mr-2 inline h-5 w-5"/>:<Eye className="mr-2 inline h-5 w-5"/>}{focus?'Odak modundan çık':'Odak modu'}</button><div className="sr-only"><Bell/></div></section>;
}
