import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  ListChecks,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { CurriculumUnitId, LgsQuestion } from '../../types';
import { CURRICULUM_UNITS } from '../../data/simulations';
import { getQuestionsByUnit, generateSimilarQuestion } from '../../data/lgsQuestions';

interface Props {
  selectedUnit: CurriculumUnitId;
  onSelectUnit: (unit: CurriculumUnitId) => void;
  externalTriggerCount: number;
  externalRevealSolution: boolean;
}

function QuestionDiagram({ question }: { question: LgsQuestion }) {
  const d = question.diagramData;

  if (question.diagramType === 'liquid-tanks') {
    const h1 = Number(d.h1 || 4);
    const h2 = Number(d.h2 || 2);
    const h3 = Number(d.h3 || 3);
    const maxH = Math.max(h1, h2, h3, 5);
    const tanks = [
      { name: 'K', h: h1, dens: Number(d.d1 || 1), label: String(d.label1 || 'Su') },
      { name: 'L', h: h2, dens: Number(d.d2 || 2), label: String(d.label2 || 'Sıvı Y') },
      { name: 'M', h: h3, dens: Number(d.d3 || 1), label: String(d.label3 || 'Su') },
    ];

    return (
      <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200 dark:border-slate-800 p-2">
        {tanks.map((t, idx) => {
          const x = 42 + idx * 126;
          const liqH = (t.h / maxH) * 95;
          const yBot = 132;
          return (
            <g key={t.name}>
              <rect
                x={x}
                y={yBot - liqH}
                width={74}
                height={liqH}
                rx={2}
                fill={t.dens > 1 ? '#0d9488' : '#0ea5e9'}
                fillOpacity={0.68}
              />
              <polyline
                points={`${x},26 ${x},${yBot} ${x + 74},${yBot} ${x + 74},26`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-slate-600 dark:text-slate-300"
              />
              <text
                x={x + 37}
                y={152}
                textAnchor="middle"
                className="fill-slate-800 dark:fill-slate-200 text-[13px] font-bold"
              >
                {t.name} ({t.h}h)
              </text>
              <text
                x={x + 37}
                y={167}
                textAnchor="middle"
                className="fill-slate-500 dark:fill-slate-400 text-[10px]"
              >
                {t.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (question.diagramType === 'inclined-ramp') {
    const load = Number(d.load || 120);
    const height = Number(d.height || 2);
    const length = Number(d.length || 6);
    return (
      <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200 dark:border-slate-800 p-2">
        <line x1="36" y1="145" x2="385" y2="145" stroke="currentColor" strokeWidth="2.5" className="text-slate-400" />
        <polygon
          points="80,145 340,145 340,48"
          fill="#0284c7"
          fillOpacity="0.16"
          stroke="#0284c7"
          strokeWidth="2.5"
        />
        <g transform="translate(178, 88) rotate(-20.4)">
          <rect x="-24" y="-18" width="48" height="36" rx="4" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" fill="#ffffff" className="text-[12px] font-bold">
            {load} N
          </text>
        </g>
        <line x1="205" y1="78" x2="270" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <polygon points="274,52 263,51 267,60" fill="#f59e0b" />
        <text x="242" y="47" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-bold">
          F = ?
        </text>
        <text x="200" y="133" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">
          L = {length} m
        </text>
        <text x="355" y="102" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">
          h = {height} m
        </text>
      </svg>
    );
  }

  if (question.diagramType === 'solid-blocks') {
    const g1 = Number(d.g1 || 20);
    const s1 = Number(d.s1 || 1);
    const g2 = Number(d.g2 || 40);
    const s2 = Number(d.s2 || 2);
    return (
      <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200 dark:border-slate-800 p-2">
        {/* Sponge base */}
        <rect x="40" y="122" width="140" height="24" rx="4" fill="#f59e0b" fillOpacity="0.45" stroke="#d97706" strokeWidth="1.5" />
        <rect x="240" y="122" width="140" height="24" rx="4" fill="#f59e0b" fillOpacity="0.45" stroke="#d97706" strokeWidth="1.5" />
        {/* Block X */}
        <rect x="85" y="54" width={40 + s1 * 14} height="68" rx="4" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
        <text x={85 + (40 + s1 * 14) / 2} y="92" textAnchor="middle" fill="#ffffff" className="text-[12px] font-bold">
          {g1} N
        </text>
        <text x="110" y="164" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
          X · S = {s1} br²
        </text>
        {/* Block Y */}
        <rect x="265" y="64" width={44 + s2 * 24} height="58" rx="4" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
        <text x={265 + (44 + s2 * 24) / 2} y="96" textAnchor="middle" fill="#ffffff" className="text-[12px] font-bold">
          {g2} N
        </text>
        <text x="310" y="164" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
          Y · S = {s2} br²
        </text>
      </svg>
    );
  }

  if (question.diagramType === 'seasons-earth') {
    const dateLabel = String(d.dateLabel || '21 Aralık');
    return (
      <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-950 rounded-xl border border-slate-800 p-2">
        <circle cx="58" cy="88" r="28" fill="#fbbf24" />
        <line x1="95" y1="62" x2="218" y2="62" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="95" y1="88" x2="212" y2="88" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="95" y1="114" x2="218" y2="114" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
        <g transform="translate(268, 88) rotate(23.5)">
          <circle cx="0" cy="0" r="44" fill="#0284c7" />
          <line x1="-44" y1="0" x2="44" y2="0" stroke="#fde047" strokeWidth="2" />
          <line x1="0" y1="-58" x2="0" y2="58" stroke="#f43f5e" strokeWidth="2.5" />
        </g>
        <text x="342" y="42" className="fill-amber-300 text-[13px] font-bold">
          {dateLabel}
        </text>
        <text x="342" y="62" className="fill-slate-300 text-[11px]">
          Eksen: 23.5°
        </text>
      </svg>
    );
  }

  if (question.diagramType === 'matter-ph') {
    return (
      <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200 dark:border-slate-800 p-2">
        <defs>
          <linearGradient id="phGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <rect x="40" y="95" width="340" height="22" rx="11" fill="url(#phGrad)" />
        <text x="45" y="136" className="fill-red-500 text-[11px] font-bold">0 (Asit)</text>
        <text x="210" y="136" textAnchor="middle" className="fill-emerald-500 text-[11px] font-bold">7 (Nötr)</text>
        <text x="375" y="136" textAnchor="end" className="fill-blue-500 text-[11px] font-bold">14 (Baz)</text>
        <circle cx="100" cy="76" r="16" fill="#ef4444" />
        <text x="100" y="80" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">K: {d.phK}</text>
        <circle cx="210" cy="76" r="16" fill="#10b981" />
        <text x="210" y="80" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">L: {d.phL}</text>
        <circle cx="318" cy="76" r="16" fill="#3b82f6" />
        <text x="318" y="80" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">M: {d.phM}</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 175" className="w-full h-44 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200 dark:border-slate-800 p-2">
      <line x1="90" y1="20" x2="90" y2="95" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
      <circle cx="90" cy="95" r="22" fill="#0284c7" />
      <text x="90" y="100" textAnchor="middle" fill="#fff" className="text-[14px] font-bold">X (+)</text>

      <line x1="210" y1="20" x2="225" y2="95" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
      <circle cx="225" cy="95" r="22" fill="#64748b" />
      <text x="225" y="100" textAnchor="middle" fill="#fff" className="text-[14px] font-bold">Y (?)</text>

      <line x1="330" y1="20" x2="310" y2="95" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
      <circle cx="310" cy="95" r="22" fill="#475569" />
      <text x="310" y="100" textAnchor="middle" fill="#fff" className="text-[14px] font-bold">Z (?)</text>

      <text x="155" y="148" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-bold">
        X ↔ Y: İter
      </text>
      <text x="270" y="148" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
        Y ↔ Z: Çeker
      </text>
    </svg>
  );
}

export default function LgsEngine({
  selectedUnit,
  onSelectUnit,
  externalTriggerCount,
  externalRevealSolution,
}: Props) {
  const unitQuestions = getQuestionsByUnit(selectedUnit);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState<LgsQuestion>(unitQuestions[0]);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(1);

  useEffect(() => {
    const list = getQuestionsByUnit(selectedUnit);
    setQuestionIdx(0);
    setActiveQuestion(list[0]);
    setSelectedOption(null);
    setShowSolution(false);
    setRevealedSteps(1);
  }, [selectedUnit, externalTriggerCount]);

  useEffect(() => {
    if (externalRevealSolution) {
      setShowSolution(true);
      setRevealedSteps(activeQuestion.steps.length);
    }
  }, [externalRevealSolution, activeQuestion.steps.length]);

  const handleGenerateSimilar = () => {
    const similar = generateSimilarQuestion(activeQuestion);
    setActiveQuestion(similar);
    setSelectedOption(null);
    setShowSolution(false);
    setRevealedSteps(1);
  };

  const handleNextBaseQuestion = () => {
    const list = getQuestionsByUnit(selectedUnit);
    const nextIdx = (questionIdx + 1) % list.length;
    setQuestionIdx(nextIdx);
    setActiveQuestion(list[nextIdx]);
    setSelectedOption(null);
    setShowSolution(false);
    setRevealedSteps(1);
  };

  const isCorrect = selectedOption === activeQuestion.correctLabel;

  return (
    <section className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
      {/* Unit Selection Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full p-1 bg-slate-200/75 dark:bg-slate-800 rounded-xl">
          {CURRICULUM_UNITS.map((u) => {
            const active = u.id === selectedUnit;
            return (
              <button
                key={u.id}
                onClick={() => onSelectUnit(u.id)}
                className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70'
                }`}
              >
                {u.label.split(' (')[0]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Telifsiz Özgün LGS Motoru</span>
        </div>
      </div>

      {/* Main Question Content Area */}
      <div className="flex-1 overflow-y-auto p-5 lg:p-6 space-y-5">
        {/* Question Metadata & Kazanım */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sky-700 dark:text-sky-400">{activeQuestion.unitTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{activeQuestion.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs">{activeQuestion.kazanim}</span>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Varyasyon #{activeQuestion.variantIndex}
          </span>
        </div>

        {/* Question Stem + Dynamic SVG Diagram */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-7 space-y-3">
            <p className="text-lg lg:text-xl leading-relaxed text-slate-800 dark:text-slate-100 font-medium">
              {activeQuestion.stem}
            </p>
            <p className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white leading-snug">
              {activeQuestion.prompt}
            </p>
          </div>
          <div className="xl:col-span-5">
            <QuestionDiagram question={activeQuestion} />
          </div>
        </div>

        {/* Touch-Friendly A / B / C / D Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {activeQuestion.options.map((opt) => {
            const isSelected = selectedOption === opt.label;
            const isRightOption = opt.label === activeQuestion.correctLabel;

            let optionStyle =
              'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 hover:border-sky-500 text-slate-800 dark:text-slate-100';

            if (selectedOption !== null) {
              if (isSelected && isRightOption) {
                optionStyle =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/40';
              } else if (isSelected && !isRightOption) {
                optionStyle =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100 ring-2 ring-rose-500/40';
              } else if (isRightOption) {
                optionStyle =
                  'border-emerald-500/60 bg-emerald-50/40 dark:bg-emerald-950/25 text-slate-800 dark:text-slate-100';
              }
            }

            return (
              <button
                key={opt.label}
                onClick={() => setSelectedOption(opt.label)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all min-h-[60px] cursor-pointer ${optionStyle}`}
              >
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-lg shrink-0 ${
                    isSelected
                      ? isRightOption
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {opt.label}
                </span>
                <span className="text-base lg:text-lg font-medium flex-1">{opt.text}</span>
                {selectedOption !== null && isRightOption && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {isSelected && !isRightOption && (
                  <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {selectedOption !== null && (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 rounded-xl border ${
              isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2.5 text-base font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Doğru Yanıt! ({activeQuestion.correctLabel}) — Tebrikler.</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>
                    Seçiminiz ({selectedOption}) yanlış. Doğru yanıt {activeQuestion.correctLabel} seçeneğidir.
                  </span>
                </>
              )}
            </div>
            {!showSolution && (
              <button
                onClick={() => {
                  setShowSolution(true);
                  setRevealedSteps(activeQuestion.steps.length);
                }}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold cursor-pointer"
              >
                Çözümü Aç
              </button>
            )}
          </div>
        )}

        {/* Action Toolbar: Similar Question + Step-by-Step Solution */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={handleGenerateSimilar}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-base transition-colors min-h-[50px] cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Benzer Soru Üret</span>
          </button>

          <button
            onClick={() => setShowSolution((s) => !s)}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-base transition-colors min-h-[50px] cursor-pointer"
          >
            <ListChecks className="w-5 h-5" />
            <span>{showSolution ? 'Çözümü Gizle' : 'Adım Adım Çözümü Göster'}</span>
          </button>

          {unitQuestions.length > 1 && (
            <button
              onClick={handleNextBaseQuestion}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-base min-h-[50px] cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Diğer Örnek Soru</span>
            </button>
          )}
        </div>

        {/* Step-by-Step Solution Drawer */}
        {showSolution && (
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Adım Adım Tahta Çözümü
              </h3>
              <div className="flex items-center gap-2">
                {revealedSteps < activeQuestion.steps.length && (
                  <button
                    onClick={() => setRevealedSteps((r) => Math.min(activeQuestion.steps.length, r + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 text-white text-sm font-semibold cursor-pointer"
                  >
                    <span>Sonraki Adım</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
                {revealedSteps < activeQuestion.steps.length && (
                  <button
                    onClick={() => setRevealedSteps(activeQuestion.steps.length)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    Tümünü Göster
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              {activeQuestion.steps.slice(0, revealedSteps).map((step, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-base text-slate-800 dark:text-slate-100 font-medium"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
