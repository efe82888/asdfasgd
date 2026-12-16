import {
  Atom,
  BookOpenCheck,
  FileText,
  Mic,
  MicOff,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  Smartphone,
} from 'lucide-react';
import { CurriculumUnitId, WorkspaceMode } from '../types';
import { CURRICULUM_UNITS } from '../data/simulations';

interface Props {
  activeMode: WorkspaceMode;
  onChangeMode: (mode: WorkspaceMode) => void;
  selectedUnit: CurriculumUnitId;
  onSelectUnit: (unit: CurriculumUnitId) => void;
  roomCode: string;
  phoneConnected: boolean;
  onOpenPhoneBridge: () => void;
  isListening: boolean;
  onToggleListening: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function TopBar({
  activeMode,
  onChangeMode,
  selectedUnit,
  onSelectUnit,
  roomCode,
  phoneConnected,
  onOpenPhoneBridge,
  isListening,
  onToggleListening,
  isDark,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
}: Props) {
  const formattedRoom = `${roomCode.slice(0, 3)}-${roomCode.slice(3)}`;

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 py-2.5">
      <div className="max-w-[1680px] mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
            AT
          </div>
          <span className="font-display font-bold text-lg lg:text-xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            Akıllı Tahta Ders Asistanı
          </span>
        </div>

        {/* Center Scene Switcher + Unit Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <nav
            aria-label="Ana Çalışma Sahneleri"
            className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
          >
            <button
              onClick={() => onChangeMode('simulation')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer ${
                activeMode === 'simulation'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
              }`}
            >
              <Atom className="w-4 h-4" />
              <span>2D Simülasyon</span>
            </button>
            <button
              onClick={() => onChangeMode('lgs')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer ${
                activeMode === 'lgs'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
              }`}
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>LGS Soruları</span>
            </button>
            <button
              onClick={() => onChangeMode('pdf')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer ${
                activeMode === 'pdf'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>PDF Özet</span>
            </button>
          </nav>

          <select
            aria-label="Ders ve Ünite Seçici"
            value={selectedUnit}
            onChange={(e) => onSelectUnit(e.target.value as CurriculumUnitId)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold min-h-[44px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {CURRICULUM_UNITS.map((unit) => (
              <option key={unit.id} value={unit.id}>
                Ünite: {unit.label}
              </option>
            ))}
          </select>
        </div>

        {/* Right Classroom Actions: Phone Bridge, Mic, Theme, Fullscreen */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenPhoneBridge}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
              phoneConnected
                ? 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-sky-500'
            }`}
          >
            <Smartphone className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span className="font-mono">{formattedRoom}</span>
            <span className="hidden sm:inline text-xs opacity-80">
              · {phoneConnected ? 'Telefon Bağlı' : 'QR Bağla'}
            </span>
          </button>

          <button
            onClick={onToggleListening}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
              isListening
                ? 'bg-rose-600 text-white shadow-sm'
                : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title="Tahta Mikrofonu"
          >
            {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span className="hidden md:inline">{isListening ? 'Dinliyor' : 'Mikrofon'}</span>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Açık Sınıf Moduna Geç' : 'Karanlık Sınıf Moduna Geç'}
            title={isDark ? 'Açık Sınıf Modu' : 'Karanlık Sınıf Modu'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 min-h-[44px] text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            <span className="hidden xl:inline">{isDark ? 'Açık Sınıf' : 'Karanlık'}</span>
          </button>

          <button
            onClick={onToggleFullscreen}
            aria-label="Tam Ekran Geçişi"
            title="Tam Ekran (F11)"
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
