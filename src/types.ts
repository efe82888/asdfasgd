export type WorkspaceMode = 'simulation' | 'lgs' | 'pdf';

export type SubjectId = 'matematik' | 'fen' | 'turkce' | 'ingilizce' | 'sosyal' | 'din' | 'bilisim';
export type LessonScene = 'parabola' | 'projectile' | 'logic' | 'concept-map' | 'timeline' | 'sentence';

export interface LessonDefinition {
  id: SubjectId;
  title: string;
  topic: string;
  scene: LessonScene;
  accent: string;
  summary: string[];
  rule: string;
  practice: { question: string; choices: string[]; answer: number; explanation: string };
}

export interface TopicDefinition extends LessonDefinition {
  topicId: string;
  focus: string;
  badges: Array<'2D Simülasyon' | 'Özet' | 'Soru & Test' | 'AI Öğretmen'>;
}

export interface LessonParameters {
  a: number;
  b: number;
  c: number;
  speed: number;
  angle: number;
  inputA: boolean;
  inputB: boolean;
  step: number;
}

export type SimulationId = 'inclined' | 'pressure' | 'waves' | 'seasons';

export type CurriculumUnitId =
  | 'basinc'
  | 'basit-makineler'
  | 'dalgalar'
  | 'mevsimler'
  | 'madde'
  | 'elektrik';

export interface InclinedParams {
  angle: number; // degrees 10 - 60
  mass: number; // kg 1 - 20
  friction: number; // coefficient 0.00 - 0.80
}

export interface PressureParams {
  subMode: 'liquid' | 'solid';
  depth: number; // m 1 - 10
  density: number; // g/cm^3 0.8 - 2.0
  containerShape: 'straight' | 'wide' | 'narrow';
  weight: number; // N 10 - 100
  area: number; // m^2 1 - 5
}

export interface WaveParams {
  waveType: 'transverse' | 'longitudinal';
  amplitude: number; // 10 - 80 px (displayed as 0.5 - 4.0 m)
  frequency: number; // Hz 0.5 - 4.0
  wavelength: number; // px 80 - 320 (displayed as 1.0 - 4.0 m)
}

export interface SeasonsParams {
  tilt: number; // degrees 0 - 45 (Earth standard 23.5)
  orbitAngle: number; // degrees 0 - 360 (0=21 Haziran, 90=23 Eylül, 180=21 Aralık, 270=21 Mart)
}

export interface AllSimParams {
  inclined: InclinedParams;
  pressure: PressureParams;
  waves: WaveParams;
  seasons: SeasonsParams;
}

export interface TopicDetectionResult {
  detectedTopic: string;
  unitLabel: string;
  actionSummary: string;
  source: 'board-mic' | 'text-command' | 'phone-mic' | 'phone-command' | 'preset';
  targetMode?: WorkspaceMode;
  targetSim?: SimulationId;
  targetUnit?: CurriculumUnitId;
  timestamp: string;
}

export interface LgsQuestion {
  id: string;
  unitId: CurriculumUnitId;
  unitTitle: string;
  kazanim: string;
  difficulty: 'Temel' | 'Orta' | 'Yeni Nesil';
  stem: string;
  prompt: string;
  diagramType:
    | 'liquid-tanks'
    | 'solid-blocks'
    | 'inclined-ramp'
    | 'seasons-earth'
    | 'matter-ph'
    | 'electric-circuit';
  diagramData: Record<string, number | string>;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctLabel: 'A' | 'B' | 'C' | 'D';
  steps: string[];
  variantIndex: number;
}

export interface PdfSummaryDoc {
  id: string;
  title: string;
  fileName: string;
  pageCount: number;
  fileSize: string;
  unitId: CurriculumUnitId;
  unitTitle: string;
  linkedSim?: SimulationId;
  mainIdea: string;
  bulletPoints: string[];
  formulas: { label: string; expr: string; meaning: string }[];
  keywords: { term: string; simId?: SimulationId }[];
  sourceType: 'sample' | 'uploaded' | 'phone-transfer';
}

export interface SamplePhrase {
  id: string;
  phrase: string;
  tag: string;
}
