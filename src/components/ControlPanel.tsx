import { useState } from 'react';
import {
  Mic,
  MicOff,
  Send,
  ShieldCheck,
  Radio,
  Minus,
  Plus,
  Smartphone,
} from 'lucide-react';
import {
  AllSimParams,
  SimulationId,
  TopicDetectionResult,
} from '../types';
import { SAMPLE_CLASSROOM_PHRASES } from '../data/simulations';

interface Props {
  activeSim: SimulationId;
  params: AllSimParams;
  onUpdateParams: <K extends keyof AllSimParams>(
    sim: K,
    patch: Partial<AllSimParams[K]>
  ) => void;
  onSubmitCommand: (
    text: string,
    source: TopicDetectionResult['source']
  ) => void;
  detection: TopicDetectionResult;
  isListening: boolean;
  onToggleListening: () => void;
  liveTranscript: string;
  onOpenPhoneBridge: () => void;
}

interface TactileSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  formatValue?: (val: number) => string;
  onChange: (val: number) => void;
}

function TactileSlider({
  label,
  value,
  min,
  max,
  step,
  unit,
  formatValue,
  onChange,
}: TactileSliderProps) {
  const display = formatValue ? formatValue(value) : `${value}`;
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</span>
        <span className="font-mono tabular-nums text-base font-bold text-sky-700 dark:text-sky-400">
          {display} {unit}
        </span>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, Number((value - step).toFixed(2))))}
          aria-label={`${label} azalt`}
          className="w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          style={{
            background: `linear-gradient(to right, #0284c7 ${pct}%, rgba(148,163,184,0.35) ${pct}%)`,
          }}
          className="smartboard-slider flex-1"
        />
        <button
          type="button"
          onClick={() => onChange(Math.min(max, Number((value + step).toFixed(2))))}
          aria-label={`${label} artır`}
          className="w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function ControlPanel({
  activeSim,
  params,
  onUpdateParams,
  onSubmitCommand,
  detection,
  isListening,
  onToggleListening,
  liveTranscript,
  onOpenPhoneBridge,
}: Props) {
  const [commandInput, setCommandInput] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    onSubmitCommand(commandInput.trim(), 'text-command');
    setCommandInput('');
  };

  return (
    <aside className="flex flex-col gap-4 h-full">
      {/* 1. Speech & Quick Command Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Sesli Komut & Ders Algılama
          </h2>
          <button
            onClick={onOpenPhoneBridge}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Telefon Mikrofonu</span>
          </button>
        </div>

        {/* Big Touch Mic Button + Text Input */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleListening}
            className={`inline-flex items-center justify-center gap-2 px-4 rounded-xl font-semibold text-sm min-h-[48px] shrink-0 transition-colors cursor-pointer ${
              isListening
                ? 'bg-rose-600 text-white'
                : 'bg-sky-600 hover:bg-sky-700 text-white'
            }`}
          >
            {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            <span>{isListening ? 'Dinleniyor...' : 'Konuş'}</span>
          </button>

          <form onSubmit={handleFormSubmit} className="flex-1 flex items-center gap-1.5 min-w-0">
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="Örn: Açıyı 45 derece yap..."
              className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm min-h-[48px] focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="submit"
              aria-label="Komutu Uygula"
              className="w-12 h-12 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center shrink-0 hover:opacity-90 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {liveTranscript && (
          <div className="px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-100 font-medium">
            Canlı Algılanan Ses: “{liveTranscript}”
          </div>
        )}

        {/* Quick Sample Lesson Sentences */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Örnek Ders Cümleleri (Tek Dokunuş):
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[152px] overflow-y-auto pr-1">
            {SAMPLE_CLASSROOM_PHRASES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSubmitCommand(item.phrase, 'preset')}
                className="text-left px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 hover:border-sky-500 hover:bg-sky-50/60 dark:hover:bg-sky-950/30 transition-colors cursor-pointer"
              >
                <div className="text-xs font-bold text-sky-700 dark:text-sky-400">{item.tag}</div>
                <div className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1">
                  “{item.phrase}”
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Instant Topic Detection Card */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
            <Radio className="w-3.5 h-3.5" />
            <span>Anlık Konu Algılama</span>
          </span>
          <span className="font-mono">{detection.timestamp}</span>
        </div>
        <div className="font-display font-bold text-base text-slate-900 dark:text-white">
          {detection.detectedTopic}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{detection.unitLabel}</div>
        <p className="text-sm text-slate-700 dark:text-slate-300 pt-1 leading-snug">
          {detection.actionSummary}
        </p>
      </div>

      {/* 3. Thick Tactile Parameter Control Sliders */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Simülasyon Parametreleri
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {activeSim === 'inclined' && 'Eğik Düzlem'}
            {activeSim === 'pressure' && 'Basınç'}
            {activeSim === 'waves' && 'Dalgalar'}
            {activeSim === 'seasons' && 'Mevsimler'}
          </span>
        </div>

        {activeSim === 'inclined' && (
          <div className="space-y-2.5">
            <TactileSlider
              label="Eğim Açısı (θ)"
              value={params.inclined.angle}
              min={10}
              max={60}
              step={1}
              unit="°"
              onChange={(val) => onUpdateParams('inclined', { angle: val })}
            />
            <TactileSlider
              label="Cisim Kütlesi (m)"
              value={params.inclined.mass}
              min={1}
              max={20}
              step={1}
              unit="kg"
              onChange={(val) => onUpdateParams('inclined', { mass: val })}
            />
            <TactileSlider
              label="Sürtünme Katsayısı (μ)"
              value={params.inclined.friction}
              min={0}
              max={0.8}
              step={0.05}
              unit=""
              formatValue={(v) => v.toFixed(2)}
              onChange={(val) => onUpdateParams('inclined', { friction: val })}
            />
          </div>
        )}

        {activeSim === 'pressure' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => onUpdateParams('pressure', { subMode: 'liquid' })}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  params.pressure.subMode === 'liquid'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Sıvı Basıncı
              </button>
              <button
                type="button"
                onClick={() => onUpdateParams('pressure', { subMode: 'solid' })}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  params.pressure.subMode === 'solid'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Katı Basıncı
              </button>
            </div>

            {params.pressure.subMode === 'liquid' ? (
              <>
                <TactileSlider
                  label="Sıvı Derinliği (h)"
                  value={params.pressure.depth}
                  min={1}
                  max={10}
                  step={1}
                  unit="m"
                  onChange={(val) => onUpdateParams('pressure', { depth: val })}
                />
                <TactileSlider
                  label="Sıvı Yoğunluğu (d)"
                  value={params.pressure.density}
                  min={0.8}
                  max={2.0}
                  step={0.2}
                  unit="g/cm³"
                  formatValue={(v) => v.toFixed(1)}
                  onChange={(val) => onUpdateParams('pressure', { density: val })}
                />
                <div className="grid grid-cols-3 gap-1.5 pt-1">
                  {(
                    [
                      { id: 'straight', label: 'Düz Kap' },
                      { id: 'wide', label: 'Genişleyen' },
                      { id: 'narrow', label: 'Daralan' },
                    ] as const
                  ).map((shape) => (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => onUpdateParams('pressure', { containerShape: shape.id })}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        params.pressure.containerShape === shape.id
                          ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {shape.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <TactileSlider
                  label="Cisim Ağırlığı (G)"
                  value={params.pressure.weight}
                  min={10}
                  max={100}
                  step={10}
                  unit="N"
                  onChange={(val) => onUpdateParams('pressure', { weight: val })}
                />
                <TactileSlider
                  label="Temas Yüzey Alanı (S)"
                  value={params.pressure.area}
                  min={1}
                  max={5}
                  step={1}
                  unit="m²"
                  onChange={(val) => onUpdateParams('pressure', { area: val })}
                />
              </>
            )}
          </div>
        )}

        {activeSim === 'waves' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => onUpdateParams('waves', { waveType: 'transverse' })}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  params.waves.waveType === 'transverse'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Enine Dalga
              </button>
              <button
                type="button"
                onClick={() => onUpdateParams('waves', { waveType: 'longitudinal' })}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  params.waves.waveType === 'longitudinal'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Boyuna Dalga
              </button>
            </div>
            <TactileSlider
              label="Genlik (A)"
              value={params.waves.amplitude}
              min={15}
              max={80}
              step={5}
              unit="m"
              formatValue={(v) => (v / 20).toFixed(2)}
              onChange={(val) => onUpdateParams('waves', { amplitude: val })}
            />
            <TactileSlider
              label="Frekans (f)"
              value={params.waves.frequency}
              min={0.5}
              max={4.0}
              step={0.25}
              unit="Hz"
              formatValue={(v) => v.toFixed(2)}
              onChange={(val) => onUpdateParams('waves', { frequency: val })}
            />
            <TactileSlider
              label="Dalga Boyu (λ)"
              value={params.waves.wavelength}
              min={80}
              max={320}
              step={20}
              unit="m"
              formatValue={(v) => (v / 80).toFixed(2)}
              onChange={(val) => onUpdateParams('waves', { wavelength: val })}
            />
          </div>
        )}

        {activeSim === 'seasons' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: '21 Haz (Yaz)', angle: 0 },
                { label: '23 Eyl (Ekinoks)', angle: 90 },
                { label: '21 Ara (Kış)', angle: 180 },
                { label: '21 Mar (Ekinoks)', angle: 270 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onUpdateParams('seasons', { orbitAngle: preset.angle })}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    Math.abs(params.seasons.orbitAngle - preset.angle) < 15
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <TactileSlider
              label="Yörünge Konumu"
              value={params.seasons.orbitAngle}
              min={0}
              max={360}
              step={5}
              unit="°"
              onChange={(val) => onUpdateParams('seasons', { orbitAngle: val })}
            />
            <TactileSlider
              label="Eksen Eğikliği"
              value={params.seasons.tilt}
              min={0}
              max={45}
              step={0.5}
              unit="°"
              formatValue={(v) => v.toFixed(1)}
              onChange={(val) => onUpdateParams('seasons', { tilt: val })}
            />
            <button
              type="button"
              onClick={() => onUpdateParams('seasons', { tilt: 23.5 })}
              className="w-full py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Dünya Standardına Dön (23.5°)
            </button>
          </div>
        )}
      </div>

      {/* 4. Transparent Privacy & Originality Assurance */}
      <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
        <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Gizlilik & Özgün İçerik:
          </span>{' '}
          Sınıf içi ses verileri yalnızca anlık konu algılama için bellek içinde işlenir, kalıcı kayıt tutulmaz. Sorular telifsiz özgün kazanım şablonlarıyla üretilir.
        </div>
      </div>
    </aside>
  );
}
