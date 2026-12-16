import {
  AllSimParams,
  CurriculumUnitId,
  SimulationId,
  SamplePhrase,
  WorkspaceMode,
} from '../types';

export interface SimulationMeta {
  id: SimulationId;
  title: string;
  shortTitle: string;
  unitId: CurriculumUnitId;
  unitLabel: string;
  formula: string;
  description: string;
}

export const SIMULATION_CATALOG: SimulationMeta[] = [
  {
    id: 'inclined',
    title: 'Eğik Düzlem & Sürtünme Kuvveti',
    shortTitle: 'Eğik Düzlem',
    unitId: 'basit-makineler',
    unitLabel: 'Basit Makineler · Kuvvet ve Hareket',
    formula: 'Gx = m·g·sin(θ)  |  fs = μ·m·g·cos(θ)',
    description:
      'Eğim açısı, cisim kütlesi ve yüzey sürtünme katsayısını değiştirerek kayma sınırını ve kuvvet vektörlerini gözlemleyin.',
  },
  {
    id: 'pressure',
    title: 'Sıvı & Katı Basıncı Laboratuvarı',
    shortTitle: 'Sıvı & Katı Basıncı',
    unitId: 'basinc',
    unitLabel: '8. Sınıf Fen · Basınç Ünitesi',
    formula: 'Psıvı = h·d·g  |  Pkatı = G / S',
    description:
      'Sıvılarda derinlik, yoğunluk ve kap şeklinin basınca etkisini; katılarda ise ağırlık ve yüzey alanı ilişkisini inceleyin.',
  },
  {
    id: 'waves',
    title: 'Dalga Hareketi, Frekans & Dalga Boyu',
    shortTitle: 'Dalga Hareketi',
    unitId: 'dalgalar',
    unitLabel: 'Fizik · Dalgalar ve Titreşim',
    formula: 'v = λ · f  |  T = 1 / f',
    description:
      'Genlik, frekans ve dalga boyu değişiminin enine ve boyuna dalgalardaki yayılma hızına ve enerjiye etkisini canlı izleyin.',
  },
  {
    id: 'seasons',
    title: 'Mevsimler & Eksen Eğikliği',
    shortTitle: 'Mevsimler & Eksen',
    unitId: 'mevsimler',
    unitLabel: '8. Sınıf Fen · Mevsimler ve İklim',
    formula: 'Dünya Eksen Eğikliği = 23° 27′ (23.5°)',
    description:
      'Güneş ışınlarının geliş açısının Kuzey ve Güney yarım kürelerde birim yüzeye düşen enerji miktarını nasıl değiştirdiğini keşfedin.',
  },
];

export const DEFAULT_SIM_PARAMS: AllSimParams = {
  inclined: {
    angle: 32,
    mass: 6,
    friction: 0.25,
  },
  pressure: {
    subMode: 'liquid',
    depth: 6,
    density: 1.0,
    containerShape: 'straight',
    weight: 60,
    area: 2,
  },
  waves: {
    waveType: 'transverse',
    amplitude: 48,
    frequency: 1.5,
    wavelength: 180,
  },
  seasons: {
    tilt: 23.5,
    orbitAngle: 0, // 21 Haziran
  },
};

export const CURRICULUM_UNITS: { id: CurriculumUnitId; label: string; simId?: SimulationId }[] = [
  { id: 'basit-makineler', label: 'Basit Makineler (Eğik Düzlem)', simId: 'inclined' },
  { id: 'basinc', label: 'Basınç (Katı & Sıvı)', simId: 'pressure' },
  { id: 'dalgalar', label: 'Dalgalar ve Frekans', simId: 'waves' },
  { id: 'mevsimler', label: 'Mevsimler ve İklim', simId: 'seasons' },
  { id: 'madde', label: 'Madde ve Endüstri' },
  { id: 'elektrik', label: 'Elektrik Yükleri & Devreler' },
];

export const SAMPLE_CLASSROOM_PHRASES: SamplePhrase[] = [
  {
    id: 'p1',
    phrase: 'Eğik düzlemde açıyı 42 derece yapalım ve sürtünmeyi 0.15 değerine düşürelim.',
    tag: 'Eğik Düzlem',
  },
  {
    id: 'p2',
    phrase: 'Sıvı basıncında derinliği 8 metreye çıkarıp yoğunluğu tuzlu su yapalım.',
    tag: 'Sıvı Basıncı',
  },
  {
    id: 'p3',
    phrase: 'Katı basıncına geçip temas yüzey alanını küçültelim.',
    tag: 'Katı Basıncı',
  },
  {
    id: 'p4',
    phrase: 'Dalga boyunu büyütelim ve frekansı 2.5 Hz seviyesine getirelim.',
    tag: 'Dalgalar',
  },
  {
    id: 'p5',
    phrase: '21 Aralık kış gündönümünde güneş ışınlarının eğimini inceleyelim.',
    tag: 'Mevsimler',
  },
  {
    id: 'p6',
    phrase: 'Basınç ünitesinden yeni nesil bir LGS sorusu açalım.',
    tag: 'LGS Sorusu',
  },
];

export interface ParsedCommandOutcome {
  targetMode?: WorkspaceMode;
  targetSim?: SimulationId;
  targetUnit?: CurriculumUnitId;
  detectedTopic: string;
  unitLabel: string;
  actionSummary: string;
  paramUpdates?: Partial<{
    inclined: Partial<AllSimParams['inclined']>;
    pressure: Partial<AllSimParams['pressure']>;
    waves: Partial<AllSimParams['waves']>;
    seasons: Partial<AllSimParams['seasons']>;
  }>;
}

function normalizeTr(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

function extractNumberAfter(norm: string, keywords: string[]): number | null {
  for (const kw of keywords) {
    const idx = norm.indexOf(kw);
    if (idx !== -1) {
      const slice = norm.slice(idx, idx + 36);
      const match = slice.match(/(\d+(?:[.,]\d+)?)/);
      if (match) {
        return parseFloat(match[1].replace(',', '.'));
      }
    }
  }
  return null;
}

export function parseClassroomCommand(
  rawInput: string,
  currentParams: AllSimParams,
  currentSim: SimulationId
): ParsedCommandOutcome {
  const norm = normalizeTr(rawInput.trim());

  // Check if user specifically asks for PDF summary
  if (norm.includes('pdf') || norm.includes('ozet') || norm.includes('ders notu')) {
    return {
      targetMode: 'pdf',
      detectedTopic: 'Ders Notu & PDF Özetleyici',
      unitLabel: 'Akıllı İçerik Özeti',
      actionSummary: 'PDF Özet sahnesi açıldı; anahtar kavramlar ve formüller hazır.',
    };
  }

  // Check if user asks for LGS question
  if (norm.includes('lgs') || norm.includes('soru') || norm.includes('test')) {
    let unit: CurriculumUnitId = 'basinc';
    let unitName = 'Basınç';
    if (norm.includes('egik') || norm.includes('makine')) {
      unit = 'basit-makineler';
      unitName = 'Basit Makineler';
    } else if (norm.includes('mevsim') || norm.includes('iklim') || norm.includes('eksen')) {
      unit = 'mevsimler';
      unitName = 'Mevsimler ve İklim';
    } else if (norm.includes('madde') || norm.includes('asit') || norm.includes('periyodik')) {
      unit = 'madde';
      unitName = 'Madde ve Endüstri';
    } else if (norm.includes('elektrik') || norm.includes('devre') || norm.includes('yuk')) {
      unit = 'elektrik';
      unitName = 'Elektrik Yükleri';
    }
    return {
      targetMode: 'lgs',
      targetUnit: unit,
      detectedTopic: `LGS Soru Motoru · ${unitName}`,
      unitLabel: `8. Sınıf Fen · ${unitName}`,
      actionSummary: `${unitName} ünitesinden yeni nesil LGS sorusu tahtaya yansıtıldı.`,
    };
  }

  // Simulation 1: Inclined Plane
  if (
    norm.includes('egik') ||
    norm.includes('surtunme') ||
    norm.includes('aci') ||
    norm.includes('kutle') ||
    (currentSim === 'inclined' && (norm.includes('kay') || norm.includes('derece')))
  ) {
    const updates: Partial<AllSimParams['inclined']> = {};
    const actions: string[] = [];

    const angleVal = extractNumberAfter(norm, ['aci', 'egim', 'derece']);
    if (angleVal !== null && angleVal >= 10 && angleVal <= 60) {
      updates.angle = Math.round(angleVal);
      actions.push(`Açı ${updates.angle}°`);
    } else if (norm.includes('artir') || norm.includes('buyut') || norm.includes('yuksel')) {
      if (norm.includes('aci') || norm.includes('egim')) {
        updates.angle = Math.min(60, currentParams.inclined.angle + 10);
        actions.push(`Açı ${updates.angle}°`);
      }
    } else if (norm.includes('azalt') || norm.includes('dusur') || norm.includes('kucult')) {
      if (norm.includes('aci') || norm.includes('egim')) {
        updates.angle = Math.max(10, currentParams.inclined.angle - 10);
        actions.push(`Açı ${updates.angle}°`);
      }
    }

    const fricVal = extractNumberAfter(norm, ['surtunme', 'katsayi']);
    if (fricVal !== null && fricVal >= 0 && fricVal <= 0.8) {
      updates.friction = Number(fricVal.toFixed(2));
      actions.push(`Sürtünme μ=${updates.friction}`);
    } else if (norm.includes('surtunmesiz') || norm.includes('buz')) {
      updates.friction = 0;
      actions.push('Sürtünmesiz yüzey (μ=0)');
    } else if (norm.includes('surtunme') && (norm.includes('azalt') || norm.includes('dusur'))) {
      updates.friction = Math.max(0, Number((currentParams.inclined.friction - 0.15).toFixed(2)));
      actions.push(`Sürtünme μ=${updates.friction}`);
    } else if (norm.includes('surtunme') && (norm.includes('artir') || norm.includes('yuksel'))) {
      updates.friction = Math.min(0.8, Number((currentParams.inclined.friction + 0.15).toFixed(2)));
      actions.push(`Sürtünme μ=${updates.friction}`);
    }

    const massVal = extractNumberAfter(norm, ['kutle', 'agirlik', 'kg']);
    if (massVal !== null && massVal >= 1 && massVal <= 20) {
      updates.mass = Math.round(massVal);
      actions.push(`Kütle ${updates.mass} kg`);
    }

    return {
      targetMode: 'simulation',
      targetSim: 'inclined',
      targetUnit: 'basit-makineler',
      detectedTopic: 'Eğik Düzlem & Sürtünme Kuvveti',
      unitLabel: 'Basit Makineler · Kuvvet ve Hareket',
      actionSummary:
        actions.length > 0
          ? `Eğik düzlem güncellendi: ${actions.join(', ')}.`
          : 'Eğik düzlem ve kuvvet vektörleri simülasyonu sahneye getirildi.',
      paramUpdates: { inclined: updates },
    };
  }

  // Simulation 2: Pressure
  if (
    norm.includes('basinc') ||
    norm.includes('sivi') ||
    norm.includes('kati') ||
    norm.includes('derinlik') ||
    norm.includes('yogunluk') ||
    norm.includes('yuzey alan') ||
    norm.includes('tuzlu su')
  ) {
    const updates: Partial<AllSimParams['pressure']> = {};
    const actions: string[] = [];

    if (norm.includes('kati') || norm.includes('yuzey alan') || norm.includes('sunger')) {
      updates.subMode = 'solid';
      actions.push('Katı Basıncı modu');
    } else if (norm.includes('sivi') || norm.includes('derinlik') || norm.includes('tuzlu')) {
      updates.subMode = 'liquid';
      actions.push('Sıvı Basıncı modu');
    }

    const depthVal = extractNumberAfter(norm, ['derinlik', 'yukseklik', 'metre']);
    if (depthVal !== null && depthVal >= 1 && depthVal <= 10) {
      updates.depth = Math.round(depthVal);
      actions.push(`Derinlik ${updates.depth} m`);
    } else if (norm.includes('derinlik') && (norm.includes('artir') || norm.includes('cikar'))) {
      updates.depth = Math.min(10, currentParams.pressure.depth + 2);
      actions.push(`Derinlik ${updates.depth} m`);
    }

    if (norm.includes('tuzlu')) {
      updates.density = 1.6;
      actions.push('Yoğunluk 1.6 g/cm³ (Tuzlu Su)');
    } else if (norm.includes('yag')) {
      updates.density = 0.8;
      actions.push('Yoğunluk 0.8 g/cm³ (Yağ)');
    } else if (norm.includes('civa')) {
      updates.density = 2.0;
      actions.push('Yoğunluk 2.0 g/cm³ (Yoğun Sıvı)');
    } else {
      const densVal = extractNumberAfter(norm, ['yogunluk']);
      if (densVal !== null && densVal >= 0.8 && densVal <= 2.0) {
        updates.density = Number(densVal.toFixed(1));
        actions.push(`Yoğunluk ${updates.density} g/cm³`);
      }
    }

    if (norm.includes('yuzey') && (norm.includes('kucult') || norm.includes('azalt') || norm.includes('daralt'))) {
      updates.subMode = 'solid';
      updates.area = 1;
      actions.push('Temas Alanı 1 m² (Basınç arttı)');
    } else if (norm.includes('yuzey') && (norm.includes('buyut') || norm.includes('artir'))) {
      updates.subMode = 'solid';
      updates.area = 4;
      actions.push('Temas Alanı 4 m² (Basınç azaldı)');
    }

    return {
      targetMode: 'simulation',
      targetSim: 'pressure',
      targetUnit: 'basinc',
      detectedTopic: 'Sıvı & Katı Basıncı',
      unitLabel: '8. Sınıf Fen · Basınç',
      actionSummary:
        actions.length > 0
          ? `Basınç laboratuvarı güncellendi: ${actions.join(', ')}.`
          : 'Sıvı ve katı basıncı simülasyonu açıldı.',
      paramUpdates: { pressure: updates },
    };
  }

  // Simulation 3: Waves
  if (
    norm.includes('dalga') ||
    norm.includes('frekans') ||
    norm.includes('genlik') ||
    norm.includes('boyuna') ||
    norm.includes('enine')
  ) {
    const updates: Partial<AllSimParams['waves']> = {};
    const actions: string[] = [];

    if (norm.includes('boyuna')) {
      updates.waveType = 'longitudinal';
      actions.push('Boyuna Dalga');
    } else if (norm.includes('enine')) {
      updates.waveType = 'transverse';
      actions.push('Enine Dalga');
    }

    const freqVal = extractNumberAfter(norm, ['frekans', 'hz']);
    if (freqVal !== null && freqVal >= 0.5 && freqVal <= 4.0) {
      updates.frequency = Number(freqVal.toFixed(1));
      actions.push(`Frekans ${updates.frequency} Hz`);
    } else if (norm.includes('frekans') && (norm.includes('dusur') || norm.includes('azalt'))) {
      updates.frequency = Math.max(0.5, Number((currentParams.waves.frequency - 0.5).toFixed(1)));
      actions.push(`Frekans ${updates.frequency} Hz`);
    } else if (norm.includes('frekans') && (norm.includes('artir') || norm.includes('yuksel'))) {
      updates.frequency = Math.min(4.0, Number((currentParams.waves.frequency + 0.5).toFixed(1)));
      actions.push(`Frekans ${updates.frequency} Hz`);
    }

    if (norm.includes('dalga boyu') && (norm.includes('buyut') || norm.includes('artir'))) {
      updates.wavelength = Math.min(320, currentParams.waves.wavelength + 60);
      actions.push(`Dalga Boyu ${(updates.wavelength / 80).toFixed(1)} m`);
    } else if (norm.includes('dalga boyu') && (norm.includes('kucult') || norm.includes('azalt'))) {
      updates.wavelength = Math.max(80, currentParams.waves.wavelength - 50);
      actions.push(`Dalga Boyu ${(updates.wavelength / 80).toFixed(1)} m`);
    }

    if (norm.includes('genlik') && (norm.includes('artir') || norm.includes('buyut'))) {
      updates.amplitude = Math.min(80, currentParams.waves.amplitude + 16);
      actions.push('Genlik artırıldı');
    } else if (norm.includes('genlik') && (norm.includes('azalt') || norm.includes('kucult'))) {
      updates.amplitude = Math.max(15, currentParams.waves.amplitude - 16);
      actions.push('Genlik azaltıldı');
    }

    return {
      targetMode: 'simulation',
      targetSim: 'waves',
      targetUnit: 'dalgalar',
      detectedTopic: 'Dalga Hareketi & Frekans',
      unitLabel: 'Fizik · Dalgalar ve Titreşim',
      actionSummary:
        actions.length > 0
          ? `Dalga simülasyonu güncellendi: ${actions.join(', ')}.`
          : 'Canlı dalga hareketi ve frekans/dalga boyu simülasyonu açıldı.',
      paramUpdates: { waves: updates },
    };
  }

  // Simulation 4: Seasons & Axial Tilt
  if (
    norm.includes('mevsim') ||
    norm.includes('eksen') ||
    norm.includes('haziran') ||
    norm.includes('aralik') ||
    norm.includes('mart') ||
    norm.includes('eylul') ||
    norm.includes('gundonumu') ||
    norm.includes('ekinoks') ||
    norm.includes('gunes isin')
  ) {
    const updates: Partial<AllSimParams['seasons']> = {};
    const actions: string[] = [];

    if (norm.includes('haziran') || norm.includes('yaz')) {
      updates.orbitAngle = 0;
      actions.push('21 Haziran (Kuzeyde Yaz Gündönümü)');
    } else if (norm.includes('eylul')) {
      updates.orbitAngle = 90;
      actions.push('23 Eylül (Sonbahar Ekinoksu)');
    } else if (norm.includes('aralik') || norm.includes('kis')) {
      updates.orbitAngle = 180;
      actions.push('21 Aralık (Kuzeyde Kış Gündönümü)');
    } else if (norm.includes('mart') || norm.includes('ilkbahar')) {
      updates.orbitAngle = 270;
      actions.push('21 Mart (İlkbahar Ekinoksu)');
    }

    const tiltVal = extractNumberAfter(norm, ['egiklik', 'eksen']);
    if (tiltVal !== null && tiltVal >= 0 && tiltVal <= 45) {
      updates.tilt = tiltVal;
      actions.push(`Eksen Eğikliği ${tiltVal}°`);
    } else if (norm.includes('sifir') || norm.includes('egik olmasa')) {
      updates.tilt = 0;
      actions.push('Eksen Eğikliği 0° (Mevsim farkı yok)');
    }

    return {
      targetMode: 'simulation',
      targetSim: 'seasons',
      targetUnit: 'mevsimler',
      detectedTopic: 'Mevsimler & Eksen Eğikliği',
      unitLabel: '8. Sınıf Fen · Mevsimler ve İklim',
      actionSummary:
        actions.length > 0
          ? `Güneş ışını & eksen modeli güncellendi: ${actions.join(', ')}.`
          : 'Mevsimler ve eksen eğikliği simülasyonu açıldı.',
      paramUpdates: { seasons: updates },
    };
  }

  // Fallback smart response
  return {
    detectedTopic: 'Genel Ders Komutu',
    unitLabel: 'Akıllı Tahta Asistanı',
    actionSummary: `"${rawInput}" algılandı. İsterseniz simülasyon adı (eğik düzlem, basınç, dalga, mevsim) veya "LGS sorusu" diyebilirsiniz.`,
  };
}
