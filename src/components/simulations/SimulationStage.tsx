import { useState } from 'react';
import { Play, Pause, RotateCcw, BookOpen } from 'lucide-react';
import { AllSimParams, SimulationId } from '../../types';
import { SIMULATION_CATALOG } from '../../data/simulations';
import InclinedPlaneCanvas from './InclinedPlaneCanvas';
import PressureCanvas from './PressureCanvas';
import WaveCanvas from './WaveCanvas';
import SeasonsCanvas from './SeasonsCanvas';

interface Props {
  activeSim: SimulationId;
  onSelectSim: (id: SimulationId) => void;
  params: AllSimParams;
  isDark: boolean;
  onResetSim: (id: SimulationId) => void;
  onOpenRelatedLgs: () => void;
}

export default function SimulationStage({
  activeSim,
  onSelectSim,
  params,
  isDark,
  onResetSim,
  onOpenRelatedLgs,
}: Props) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const meta = SIMULATION_CATALOG.find((s) => s.id === activeSim) || SIMULATION_CATALOG[0];

  const handleReset = () => {
    onResetSim(activeSim);
    setResetSignal((n) => n + 1);
    setIsPlaying(true);
  };

  return (
    <section className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
      {/* Simulation Selector Tabs + Playback Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90">
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/75 dark:bg-slate-800 rounded-xl overflow-x-auto max-w-full">
          {SIMULATION_CATALOG.map((sim) => {
            const active = sim.id === activeSim;
            return (
              <button
                key={sim.id}
                onClick={() => onSelectSim(sim.id)}
                className={`px-3.5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70'
                }`}
              >
                {sim.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition-opacity min-h-[44px] whitespace-nowrap cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Duraklat' : 'Başlat'}</span>
          </button>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
            title="Varsayılan değerlere sıfırla"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Sıfırla</span>
          </button>

          <button
            onClick={onOpenRelatedLgs}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-sky-600/30 text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Konu Sorusu</span>
          </button>
        </div>
      </div>

      {/* Main 60 FPS Canvas Viewport */}
      <div className="relative flex-1 min-h-[360px] lg:min-h-[440px] p-3 bg-slate-100/70 dark:bg-[#080d1a]">
        {activeSim === 'inclined' && (
          <InclinedPlaneCanvas
            params={params.inclined}
            isPlaying={isPlaying}
            isDark={isDark}
            resetSignal={resetSignal}
          />
        )}
        {activeSim === 'pressure' && (
          <PressureCanvas params={params.pressure} isPlaying={isPlaying} isDark={isDark} />
        )}
        {activeSim === 'waves' && (
          <WaveCanvas params={params.waves} isPlaying={isPlaying} isDark={isDark} />
        )}
        {activeSim === 'seasons' && (
          <SeasonsCanvas params={params.seasons} isPlaying={isPlaying} isDark={isDark} />
        )}
      </div>

      {/* Bottom Concept & Formula Strip */}
      <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{meta.unitLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-sky-700 dark:text-sky-400 font-semibold">{meta.formula}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">{meta.description}</p>
        </div>
      </div>
    </section>
  );
}
