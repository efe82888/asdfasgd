import { useMemo, useRef, useState } from 'react';
import {
  X,
  Smartphone,
  Mic,
  Send,
  FileUp,
  RefreshCw,
  CheckCircle2,
  SlidersHorizontal,
  Wifi,
} from 'lucide-react';
import {
  AllSimParams,
  PdfSummaryDoc,
  SimulationId,
  TopicDetectionResult,
} from '../types';
import { buildSummaryFromUploadedFile, SAMPLE_PDF_DOCS } from '../data/samplePdfs';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  roomCode: string;
  onRegenerateRoomCode: () => void;
  phoneConnected: boolean;
  onSetPhoneConnected: (connected: boolean) => void;
  onSendRemoteCommand: (text: string, source: TopicDetectionResult['source']) => void;
  onTransferPdfToBoard: (doc: PdfSummaryDoc) => void;
  activeSim: SimulationId;
  params: AllSimParams;
  onUpdateParams: <K extends keyof AllSimParams>(
    sim: K,
    patch: Partial<AllSimParams[K]>
  ) => void;
}

// Deterministic crisp 21x21 QR matrix visual from 6-digit roomCode
function RoomQrSvg({ code }: { code: string }) {
  const matrix = useMemo(() => {
    const size = 21;
    const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (ox: number, oy: number) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || x === 6 || y === 0 || y === 6;
          const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          grid[oy + y][ox + x] = border || center;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    let seed = parseInt(code, 10) || 482915;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const inFinder =
          (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
        if (!inFinder) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          grid[y][x] = (seed & 1) === 1 || (x + y + seed) % 3 === 0;
        }
      }
    }
    return grid;
  }, [code]);

  return (
    <svg
      viewBox="0 0 21 21"
      className="w-44 h-44 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm"
      role="img"
      aria-label={`Oda ${code} QR Kodu`}
    >
      {matrix.map((row, y) =>
        row.map((cell, x) =>
          cell ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0f172a" /> : null
        )
      )}
    </svg>
  );
}

export default function PhoneBridgeModal({
  isOpen,
  onClose,
  roomCode,
  onRegenerateRoomCode,
  phoneConnected,
  onSetPhoneConnected,
  onSendRemoteCommand,
  onTransferPdfToBoard,
  activeSim,
  params,
  onUpdateParams,
}: Props) {
  const [showSimulator, setShowSimulator] = useState(true);
  const [phoneInput, setPhoneInput] = useState('');
  const [micHolding, setMicHolding] = useState(false);
  const [transferStatus, setTransferStatus] = useState<string | null>(null);
  const phoneFileRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const formattedCode = `${roomCode.slice(0, 3)} ${roomCode.slice(3)}`;

  const handleSimulatedPhoneSpeech = () => {
    onSetPhoneConnected(true);
    setMicHolding(true);
    const sampleVoiceCommands = [
      'Eğik düzlemde açıyı 48 derece yapıp sürtünmeyi sıfırlayalım.',
      'Sıvı basıncında derinliği 9 metreye çıkarıp tuzlu su yapalım.',
      '21 Haziran yaz gündönümüne geçelim.',
      'Dalga boyunu büyütelim ve frekansı 2 Hz yapalım.',
    ];
    const picked = sampleVoiceCommands[Math.floor(Math.random() * sampleVoiceCommands.length)];
    setTimeout(() => {
      setMicHolding(false);
      onSendRemoteCommand(picked, 'phone-mic');
    }, 900);
  };

  const handlePhoneTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    onSetPhoneConnected(true);
    onSendRemoteCommand(phoneInput.trim(), 'phone-command');
    setPhoneInput('');
  };

  const handleTransferSamplePdf = (doc: PdfSummaryDoc) => {
    onSetPhoneConnected(true);
    setTransferStatus(`"${doc.fileName}" tahtaya aktarılıyor...`);
    setTimeout(() => {
      onTransferPdfToBoard({ ...doc, sourceType: 'phone-transfer' });
      setTransferStatus(`"${doc.fileName}" tahtada özetlendi!`);
      setTimeout(() => setTransferStatus(null), 2600);
    }, 550);
  };

  const handlePhoneUploadPdf = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onSetPhoneConnected(true);
    const file = files[0];
    setTransferStatus(`"${file.name}" tahtaya aktarılıyor...`);
    const doc = await buildSummaryFromUploadedFile(file, 'phone-transfer');
    setTimeout(() => {
      onTransferPdfToBoard(doc);
      setTransferStatus(`"${file.name}" tahtada özetlendi!`);
      setTimeout(() => setTransferStatus(null), 2600);
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Telefon Köprüsü & Kablosuz Öğretmen Kumandası
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                QR kod veya 6 haneli oda koduyla telefonu tahtaya bağlayın, kablosuz mikrofon ve PDF aktarın.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Paneli Kapat"
            className="w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-Column Body: Left = Board QR & Pairing, Right = Simulated Teacher Phone */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
          {/* Left: Smartboard Pairing Card */}
          <div className="md:col-span-5 flex flex-col items-center justify-between p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Tahta Eşleştirme Kodu
              </span>
              <div className="flex items-center justify-center gap-2">
                <span className="font-mono text-3xl font-bold tracking-widest text-slate-900 dark:text-white">
                  {formattedCode}
                </span>
                <button
                  onClick={onRegenerateRoomCode}
                  title="Yeni Oda Kodu Üret"
                  className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <RoomQrSvg code={roomCode} />

            <div className="w-full space-y-2.5">
              <div
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold border ${
                  phoneConnected
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {phoneConnected ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Öğretmen Telefonu Bağlı</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-4 h-4 text-amber-500" />
                    <span>Telefon Bağlantısı Bekleniyor</span>
                  </>
                )}
              </div>

              <button
                onClick={() => {
                  onSetPhoneConnected(!phoneConnected);
                  setShowSimulator(true);
                }}
                className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {showSimulator
                  ? phoneConnected
                    ? 'Bağlantıyı Sıfırla'
                    : 'Telefon Kumandasını Bağla & Simüle Et'
                  : 'Telefon Kumandasını Aç / Simüle Et'}
              </button>
            </div>
          </div>

          {/* Right: Interactive Teacher Smartphone Simulator */}
          <div className="md:col-span-7 flex flex-col justify-between">
            {showSimulator ? (
              <div className="rounded-3xl border-4 border-slate-800 dark:border-slate-700 bg-slate-950 text-white p-4 space-y-4 shadow-xl">
                {/* Phone Top Notch / Status */}
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="font-semibold text-white">Öğretmen Telefonu (Simülasyon)</span>
                  <span className="font-mono text-emerald-400">Oda #{roomCode}</span>
                </div>

                {/* 1. Wireless Mic Push-to-Talk */}
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Kablosuz Sınıf Mikrofonu
                    </span>
                    <span className="text-[11px] text-slate-400">Kayıt tutulmaz</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSimulatedPhoneSpeech}
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      micHolding
                        ? 'bg-rose-600 text-white'
                        : 'bg-sky-600 hover:bg-sky-500 text-white'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                    <span>
                      {micHolding
                        ? 'Ses Tahtaya İletiliyor...'
                        : 'Kablosuz Mikrofondan Örnek Komut Gönder'}
                    </span>
                  </button>
                </div>

                {/* 2. Phone Text Command */}
                <form onSubmit={handlePhoneTextSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="Telefondan komut yaz (örn: Basınç sorusu aç)..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Gönder</span>
                  </button>
                </form>

                {/* 3. Phone Quick Simulation Remote Controls */}
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
                    <span>Uzaktan Tahta Kontrolü ({activeSim === 'inclined' ? 'Eğik Düzlem' : activeSim === 'pressure' ? 'Basınç' : activeSim === 'waves' ? 'Dalgalar' : 'Mevsimler'})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {activeSim === 'inclined' && (
                      <>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('inclined', {
                              angle: Math.max(10, params.inclined.angle - 5),
                            });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Açıyı Azalt (-5°)
                        </button>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('inclined', {
                              angle: Math.min(60, params.inclined.angle + 5),
                            });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Açıyı Artır (+5°)
                        </button>
                      </>
                    )}
                    {activeSim === 'pressure' && (
                      <>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('pressure', {
                              subMode: 'liquid',
                              depth: Math.min(10, params.pressure.depth + 2),
                            });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Derinliği Artır (+2m)
                        </button>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('pressure', { subMode: 'solid' });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Katı Basıncına Geç
                        </button>
                      </>
                    )}
                    {activeSim === 'waves' && (
                      <>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('waves', {
                              frequency: Math.min(4, params.waves.frequency + 0.5),
                            });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Frekans +0.5 Hz
                        </button>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('waves', {
                              waveType:
                                params.waves.waveType === 'transverse'
                                  ? 'longitudinal'
                                  : 'transverse',
                            });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Enine / Boyuna Değiştir
                        </button>
                      </>
                    )}
                    {activeSim === 'seasons' && (
                      <>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('seasons', { orbitAngle: 0 });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          21 Haziran’a Git
                        </button>
                        <button
                          onClick={() => {
                            onSetPhoneConnected(true);
                            onUpdateParams('seasons', { orbitAngle: 180 });
                          }}
                          className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          21 Aralık’a Git
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* 4. Wireless PDF Transfer from Phone */}
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Telefondan Tahtaya PDF Aktar
                    </span>
                    <input
                      ref={phoneFileRef}
                      type="file"
                      accept=".pdf,.txt,.md"
                      className="hidden"
                      onChange={(e) => handlePhoneUploadPdf(e.target.files)}
                    />
                    <button
                      type="button"
                      onClick={() => phoneFileRef.current?.click()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:underline cursor-pointer"
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      <span>Dosya Seç</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SAMPLE_PDF_DOCS.slice(0, 2).map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => handleTransferSamplePdf(doc)}
                        className="text-left p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs cursor-pointer"
                      >
                        <div className="font-semibold text-white truncate">{doc.fileName}</div>
                        <div className="text-slate-400 mt-0.5">Tahtaya Gönder & Özetle</div>
                      </button>
                    ))}
                  </div>

                  {transferStatus && (
                    <div className="text-xs font-semibold text-emerald-400 pt-1">
                      {transferStatus}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center p-8 text-center text-slate-500">
                Telefon kumandasını görmek için sol taraftaki butonu kullanın.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
