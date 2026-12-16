import { useRef, useState } from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  PlayCircle,
  Check,
  BookOpenCheck,
} from 'lucide-react';
import { CurriculumUnitId, PdfSummaryDoc, SimulationId } from '../../types';
import { SAMPLE_PDF_DOCS, buildSummaryFromUploadedFile } from '../../data/samplePdfs';

interface Props {
  activeDoc: PdfSummaryDoc;
  onSelectDoc: (doc: PdfSummaryDoc) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  onGenerateQuestionFromPdf: (unitId: CurriculumUnitId) => void;
}

export default function PdfSummarizer({
  activeDoc,
  onSelectDoc,
  onOpenSimulation,
  onGenerateQuestionFromPdf,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    setIsAnalyzing(true);
    setTimeout(async () => {
      const parsed = await buildSummaryFromUploadedFile(file, 'uploaded');
      onSelectDoc(parsed);
      setIsAnalyzing(false);
    }, 350);
  };

  return (
    <section className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
      {/* Sample PDF Picker + Upload Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full p-1 bg-slate-200/75 dark:bg-slate-800 rounded-xl">
          {SAMPLE_PDF_DOCS.map((doc) => {
            const active = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                onClick={() => onSelectDoc(doc)}
                className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70'
                }`}
              >
                {doc.unitTitle} Özeti
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.md"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files)}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity min-h-[44px] whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>{isAnalyzing ? 'PDF Okunuyor...' : 'Tahtadan PDF Seç'}</span>
          </button>
        </div>
      </div>

      {/* Main Summary Body */}
      <div className="flex-1 overflow-y-auto p-5 lg:p-6 space-y-5">
        {/* Document Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span className="font-mono">{activeDoc.fileName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeDoc.pageCount} Sayfa</span>
              <span aria-hidden="true">·</span>
              <span>{activeDoc.fileSize}</span>
              {activeDoc.sourceType === 'phone-transfer' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Telefondan Aktarıldı
                  </span>
                </>
              )}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {activeDoc.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeDoc.linkedSim && (
              <button
                onClick={() => onOpenSimulation(activeDoc.linkedSim!)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-600/30 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 font-semibold text-sm hover:bg-sky-100 dark:hover:bg-sky-900/50 min-h-[46px] cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>İlgili Simülasyonu Aç</span>
              </button>
            )}
            <button
              onClick={() => onGenerateQuestionFromPdf(activeDoc.unitId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm min-h-[46px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Özetten LGS Sorusu Üret</span>
            </button>
          </div>
        </div>

        {/* Main Idea */}
        <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900/60">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-800 dark:text-sky-300 mb-1.5">
            <BookOpenCheck className="w-4 h-4" />
            <span>Ana Fikir & Ders Özeti</span>
          </div>
          <p className="text-base lg:text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
            {activeDoc.mainIdea}
          </p>
        </div>

        {/* Bullet Points + Formulas Two-Column Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 space-y-2.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Tahta Maddeleri (Sınıf Notu)
            </h3>
            <ul className="space-y-2.5">
              {activeDoc.bulletPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-base text-slate-800 dark:text-slate-100"
                >
                  <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-5 space-y-4">
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Kritik Formüller & Kurallar
              </h3>
              <div className="space-y-2.5">
                {activeDoc.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {f.label}
                    </div>
                    <div className="text-xl font-mono font-bold text-sky-700 dark:text-sky-400 my-1">
                      {f.expr}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">{f.meaning}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Key Concepts */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Anahtar Kavramlar (Simülasyona Bağlı)
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeDoc.keywords.map((kw, idx) =>
                  kw.simId ? (
                    <button
                      key={idx}
                      onClick={() => onOpenSimulation(kw.simId!)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sky-500/40 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-200 text-sm font-semibold hover:bg-sky-100 dark:hover:bg-sky-900/50 transition-colors cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>{kw.term}</span>
                    </button>
                  ) : (
                    <span
                      key={idx}
                      className="px-3 py-2 text-sm text-slate-600 dark:text-slate-400 font-medium"
                    >
                      · {kw.term}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
