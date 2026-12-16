import { CurriculumUnitId, LgsQuestion } from '../types';

export const BASE_LGS_QUESTIONS: LgsQuestion[] = [
  {
    id: 'lgs-basinc-1',
    unitId: 'basinc',
    unitTitle: 'Basınç',
    kazanim: 'F.8.3.1.2 · Sıvı basıncını etkileyen değişkenleri tahmin eder ve test eder.',
    difficulty: 'Yeni Nesil',
    stem: 'Özdeş K, L ve M kaplarının tabanlarındaki sıvı basınçlarını karşılaştırmak isteyen bir öğrenci, kaplara belirtilen yükseklik ve yoğunluklarda sıvılar dolduruyor.',
    prompt: 'Buna göre K, L ve M kaplarının tabanlarına etki eden sıvı basınçları arasındaki ilişki aşağıdakilerden hangisidir?',
    diagramType: 'liquid-tanks',
    diagramData: {
      h1: 4,
      d1: 1,
      label1: 'Su (d=1)',
      h2: 2,
      d2: 2,
      label2: 'Cıva türevi (d=2)',
      h3: 3,
      d3: 1,
      label3: 'Su (d=1)',
    },
    options: [
      { label: 'A', text: 'P_K = P_L > P_M' },
      { label: 'B', text: 'P_L > P_K > P_M' },
      { label: 'C', text: 'P_K > P_L > P_M' },
      { label: 'D', text: 'P_M > P_L > P_K' },
    ],
    correctLabel: 'A',
    steps: [
      '1. Sıvı basıncı formülü: P = h · d · g şeklindedir. Ortam aynı olduğundan g ortaktır.',
      '2. K kabı için: h = 4 br, d = 1 g/cm³ → P_K = 4 · 1 = 4 birim.',
      '3. L kabı için: h = 2 br, d = 2 g/cm³ → P_L = 2 · 2 = 4 birim.',
      '4. M kabı için: h = 3 br, d = 1 g/cm³ → P_M = 3 · 1 = 3 birim.',
      '5. Sonuç olarak P_K = P_L > P_M bulunur. Doğru yanıt A seçeneğidir.',
    ],
    variantIndex: 1,
  },
  {
    id: 'lgs-basinc-2',
    unitId: 'basinc',
    unitTitle: 'Basınç',
    kazanim: 'F.8.3.1.1 · Katı basıncını etkileyen değişkenleri deneyerek keşfeder.',
    difficulty: 'Yeni Nesil',
    stem: 'Özdeş tuğlalar kullanılarak sünger zemin üzerine X ve Y düzenekleri kuruluyor. X düzeneğinde 2 tuğla üst üste, Y düzeneğinde ise 4 tuğla yan yana ikişer katlı olarak yerleştiriliyor.',
    prompt: 'X ve Y düzeneklerinin süngerde oluşturduğu batma miktarları (basınçlar) hakkında ne söylenebilir?',
    diagramType: 'solid-blocks',
    diagramData: {
      g1: 20,
      s1: 1,
      g2: 40,
      s2: 2,
    },
    options: [
      { label: 'A', text: 'X düzeneğinin basıncı Y’den büyüktür.' },
      { label: 'B', text: 'X ve Y düzeneklerinin basınçları eşittir.' },
      { label: 'C', text: 'Y düzeneğinin basıncı X’ten büyüktür.' },
      { label: 'D', text: 'Sadece yüzey alanı büyüdüğü için Y daha fazla batar.' },
    ],
    correctLabel: 'B',
    steps: [
      '1. Katı basıncı P = Ağırlık (G) / Temas Yüzey Alanı (S) ile hesaplanır.',
      '2. X düzeneğinde toplam ağırlık 20 N, temas alanı 1 S → P_X = 20 / 1 = 20 Pa.',
      '3. Y düzeneğinde toplam ağırlık 40 N, temas alanı 2 S → P_Y = 40 / 2 = 20 Pa.',
      '4. Ağırlık ve yüzey alanı aynı oranda (2 kat) arttığı için basınç değişmez: P_X = P_Y.',
    ],
    variantIndex: 1,
  },
  {
    id: 'lgs-makine-1',
    unitId: 'basit-makineler',
    unitTitle: 'Basit Makineler',
    kazanim: 'F.8.5.1.1 · Basit makinelerin sağladığı avantajları örnekler üzerinden açıklar.',
    difficulty: 'Yeni Nesil',
    stem: 'Bir depo görevlisi 120 N ağırlığındaki koliyi 2 metre yüksekliğindeki kamyon kasasına sürtünmesiz bir eğik düzlem kullanarak çıkarmak istiyor.',
    prompt: 'Eğik düzlemin uzunluğu 6 metre olarak seçildiğinde koliyi sabit hızla yukarı çekmek için gereken F kuvveti kaç Newton olur?',
    diagramType: 'inclined-ramp',
    diagramData: {
      load: 120,
      height: 2,
      length: 6,
    },
    options: [
      { label: 'A', text: '20 N' },
      { label: 'B', text: '40 N' },
      { label: 'C', text: '60 N' },
      { label: 'D', text: '120 N' },
    ],
    correctLabel: 'B',
    steps: [
      '1. Sürtünmesiz eğik düzlemde iş prensibi: F · L = P · h (Kuvvet × Yol = Yük × Yükseklik).',
      '2. Verilenleri yerine koyalım: F · 6 = 120 · 2.',
      '3. F · 6 = 240 → F = 240 / 6 = 40 N bulunur.',
      '4. Yoldan 3 kat kayıp vardır; bu nedenle kuvvetten 3 kat kazanç sağlanmıştır.',
    ],
    variantIndex: 1,
  },
  {
    id: 'lgs-mevsim-1',
    unitId: 'mevsimler',
    unitTitle: 'Mevsimler ve İklim',
    kazanim: 'F.8.1.1.1 · Mevsimlerin oluşumuna yönelik tahminlerde bulunur.',
    difficulty: 'Orta',
    stem: 'Dünya’nın Güneş etrafındaki dolanımı sırasında 21 Aralık tarihinde Kuzey Yarım Küre Güneş’ten uzaklaşan eğimde, Güney Yarım Küre ise Güneş’e dönük konumdadır.',
    prompt: '21 Aralık tarihinde Kuzey Yarım Küre’de bulunan Türkiye için aşağıdaki ifadelerden hangisi doğrudur?',
    diagramType: 'seasons-earth',
    diagramData: {
      dateLabel: '21 Aralık',
      tilt: 23.5,
      focusHemisphere: 'Güney',
    },
    options: [
      { label: 'A', text: 'Güneş ışınları öğle vakti Yengeç Dönencesi’ne dik düşer.' },
      { label: 'B', text: 'En uzun gündüz, en kısa gece yaşanır.' },
      { label: 'C', text: 'Kış mevsimi başlar ve en uzun gece yaşanır.' },
      { label: 'D', text: 'Gece ve gündüz süreleri tüm dünyada eşitlenir.' },
    ],
    correctLabel: 'C',
    steps: [
      '1. 21 Aralık tarihinde Güneş ışınları Güney Yarım Küre’deki Oğlak Dönencesi’ne dik gelir.',
      '2. Kuzey Yarım Küre’de (Türkiye dahil) birim yüzeye düşen ışık enerjisi azalır ve kış mevsimi başlar.',
      '3. Bu tarihte Kuzey Yarım Küre’de yılın en uzun gecesi, en kısa gündüzü yaşanır. Yanıt C seçeneğidir.',
    ],
    variantIndex: 1,
  },
  {
    id: 'lgs-madde-1',
    unitId: 'madde',
    unitTitle: 'Madde ve Endüstri',
    kazanim: 'F.8.4.4.1 · Asit ve bazların genel özelliklerini ifade eder ve pH ölçeğini yorumlar.',
    difficulty: 'Orta',
    stem: 'Bir fen bilimleri deneyinde K, L ve M sıvılarının pH değerleri dijital ölçer ile sırasıyla 2,5 - 7,0 ve 11,4 olarak ölçülüyor.',
    prompt: 'Bu sıvılara kırmızı ve mavi turnusol kağıdı batırıldığında gerçekleşecek renk değişimi aşağıdakilerden hangisidir?',
    diagramType: 'matter-ph',
    diagramData: {
      phK: 2.5,
      phL: 7.0,
      phM: 11.4,
    },
    options: [
      { label: 'A', text: 'K mavi turnusolu kırmızıya, M kırmızı turnusolu maviye çevirir.' },
      { label: 'B', text: 'L asidik özellik gösterir ve turnusolu kırmızıya çevirir.' },
      { label: 'C', text: 'M kuvvetli asit olduğu için mermeri aşındırır.' },
      { label: 'D', text: 'K ve M karıştırıldığında yalnızca bazik özellik oluşur.' },
    ],
    correctLabel: 'A',
    steps: [
      '1. pH < 7 olan maddeler asit, pH = 7 nötr, pH > 7 olan maddeler bazdır.',
      '2. K (pH 2,5) asittir → mavi turnusol kağıdını kırmızıya çevirir.',
      '3. L (pH 7,0) nötrdür → turnusol kağıdında renk değişimi oluşturmaz.',
      '4. M (pH 11,4) bazdır → kırmızı turnusol kağıdını maviye çevirir. Doğru cevap A’dır.',
    ],
    variantIndex: 1,
  },
  {
    id: 'lgs-elektrik-1',
    unitId: 'elektrik',
    unitTitle: 'Elektrik Yükleri & Devreler',
    kazanim: 'F.8.7.1.1 · Elektriklenmeyi ve yüklerin birbirine uyguladığı kuvveti açıklar.',
    difficulty: 'Yeni Nesil',
    stem: 'Yalıtkan iplerle asılı X, Y ve Z kürelerinden X küresi pozitif (+) yüklüdür. X küresi Y küresini iterken, Y küresi Z küresini çekmektedir.',
    prompt: 'Z küresinin başlangıçta yüksüz (nötr) olmadığı bilindiğine göre Y ve Z kürelerinin yük cinsleri nedir?',
    diagramType: 'electric-circuit',
    diagramData: {
      xCharge: '+',
      xyAction: 'İter',
      yzAction: 'Çeker',
    },
    options: [
      { label: 'A', text: 'Y: Negatif (-), Z: Pozitif (+)' },
      { label: 'B', text: 'Y: Pozitif (+), Z: Negatif (-)' },
      { label: 'C', text: 'Y: Pozitif (+), Z: Pozitif (+)' },
      { label: 'D', text: 'Y: Nötr, Z: Negatif (-)' },
    ],
    correctLabel: 'B',
    steps: [
      '1. Aynı cins elektrik yükleri birbirini iter, zıt cins yükler birbirini çeker.',
      '2. X (+) yüklü olup Y’yi ittiğine göre Y kesinlikle pozitif (+) yüklüdür.',
      '3. Y (+) yüklü olup nötr olmayan Z’yi çektiğine göre Z kesinlikle negatif (-) yüklüdür.',
      '4. Sonuç: Y (+), Z (-). Doğru seçenek B’dir.',
    ],
    variantIndex: 1,
  },
];

// Procedural Original Question Generator — creates mathematically sound LGS variants with zero copyright risk
export function generateSimilarQuestion(current: LgsQuestion): LgsQuestion {
  const nextVariant = current.variantIndex + 1;

  if (current.diagramType === 'liquid-tanks') {
    const scenarios = [
      { h1: 6, d1: 1, l1: 'Su (d=1)', h2: 3, d2: 2, l2: 'Sıvı Y (d=2)', h3: 2, d3: 2, l3: 'Sıvı Y (d=2)' },
      { h1: 3, d1: 2, l1: 'Tuzlu Su (d=2)', h2: 5, d2: 1, l2: 'Su (d=1)', h3: 4, d3: 1, l3: 'Su (d=1)' },
      { h1: 4, d1: 1, l1: 'Su (d=1)', h2: 4, d2: 2, l2: 'Sıvı Y (d=2)', h3: 2, d3: 2, l3: 'Sıvı Y (d=2)' },
    ];
    const s = scenarios[nextVariant % scenarios.length];
    const pK = s.h1 * s.d1;
    const pL = s.h2 * s.d2;
    const pM = s.h3 * s.d3;

    let relation = '';
    if (pK === pL && pK > pM) relation = 'P_K = P_L > P_M';
    else if (pK > pL && pL > pM) relation = 'P_K > P_L > P_M';
    else if (pL > pK && pK === pM) relation = 'P_L > P_K = P_M';
    else relation = 'P_L > P_K > P_M';

    const distractors = [
      'P_M > P_L > P_K',
      'P_K = P_M > P_L',
      'P_K > P_M > P_L',
      'P_L > P_K > P_M',
      'P_K = P_L > P_M',
      'P_L > P_K = P_M',
    ].filter((item) => item !== relation);

    const correctIdx = nextVariant % 4;
    const labels: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    const options = labels.map((label, idx) => ({
      label,
      text: idx === correctIdx ? relation : distractors[idx % distractors.length],
    }));

    return {
      ...current,
      id: `${current.id}-v${nextVariant}`,
      variantIndex: nextVariant,
      stem: `Yeni Senaryo #${nextVariant}: Laboratuvarda özdeş K, L ve M kaplarına farklı yükseklik ve yoğunluklarda sıvılar doldurulmuştur.`,
      diagramData: {
        h1: s.h1,
        d1: s.d1,
        label1: s.l1,
        h2: s.h2,
        d2: s.d2,
        label2: s.l2,
        h3: s.h3,
        d3: s.d3,
        label3: s.l3,
      },
      options,
      correctLabel: labels[correctIdx],
      steps: [
        '1. Sıvı basıncı derinlik (h) ve sıvı yoğunluğu (d) ile doğru orantılıdır: P = h · d · g.',
        `2. K kabı: ${s.h1} · ${s.d1} = ${pK} birim.`,
        `3. L kabı: ${s.h2} · ${s.d2} = ${pL} birim.`,
        `4. M kabı: ${s.h3} · ${s.d3} = ${pM} birim.`,
        `5. Sıralama: ${relation} olur. Doğru yanıt ${labels[correctIdx]} seçeneğidir.`,
      ],
    };
  }

  if (current.diagramType === 'inclined-ramp') {
    const combos = [
      { load: 150, height: 2, length: 5, ans: 60 },
      { load: 180, height: 3, length: 9, ans: 60 },
      { load: 200, height: 2, length: 8, ans: 50 },
      { load: 160, height: 3, length: 6, ans: 80 },
    ];
    const c = combos[nextVariant % combos.length];
    const ratio = c.length / c.height;
    const wrong1 = Math.round(c.load / 2);
    const wrong2 = c.ans + 20;
    const wrong3 = Math.max(15, c.ans - 15);
    const pool = Array.from(new Set([wrong1, wrong2, wrong3, c.load])).filter((v) => v !== c.ans);
    const correctIdx = nextVariant % 4;
    const labels: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    const options = labels.map((label, idx) => ({
      label,
      text: `${idx === correctIdx ? c.ans : pool[idx % pool.length]} N`,
    }));

    return {
      ...current,
      id: `${current.id}-v${nextVariant}`,
      variantIndex: nextVariant,
      stem: `Özgün Varyasyon #${nextVariant}: Bir işçi ${c.load} N ağırlığındaki kasayı ${c.height} metre yüksekliğindeki platforma sürtünmesiz bir rampa ile çıkaracaktır.`,
      prompt: `Rampa uzunluğu ${c.length} metre olduğunda kasayı sabit hızla çekmek için gereken minimum kuvvet kaç Newton’dur?`,
      diagramData: {
        load: c.load,
        height: c.height,
        length: c.length,
      },
      options,
      correctLabel: labels[correctIdx],
      steps: [
        '1. Sürtünmesiz eğik düzlemde F · L = P · h eşitliği geçerlidir.',
        `2. Değerleri yerleştirelim: F · ${c.length} = ${c.load} · ${c.height}.`,
        `3. F = ${c.load * c.height} / ${c.length} = ${c.ans} N bulunur.`,
        `4. Bu eğik düzlemde kuvvetten ${ratio.toFixed(1)} kat kazanç sağlanmıştır.`,
      ],
    };
  }

  if (current.diagramType === 'solid-blocks') {
    const setups = [
      { g1: 30, s1: 1, g2: 60, s2: 3, ansText: 'X düzeneğinin basıncı Y’den büyüktür.' },
      { g1: 20, s1: 2, g2: 60, s2: 2, ansText: 'Y düzeneğinin basıncı X’ten büyüktür.' },
      { g1: 30, s1: 1, g2: 60, s2: 2, ansText: 'X ve Y düzeneklerinin basınçları eşittir.' },
    ];
    const s = setups[nextVariant % setups.length];
    const p1 = s.g1 / s.s1;
    const p2 = s.g2 / s.s2;
    const allTexts = [
      'X düzeneğinin basıncı Y’den büyüktür.',
      'X ve Y düzeneklerinin basınçları eşittir.',
      'Y düzeneğinin basıncı X’ten büyüktür.',
      'Katı basıncı yalnızca ağırlığa bağlı olduğu için her zaman eşittir.',
    ];
    const correctIdx = allTexts.indexOf(s.ansText);
    const labels: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    return {
      ...current,
      id: `${current.id}-v${nextVariant}`,
      variantIndex: nextVariant,
      stem: `Özgün Varyasyon #${nextVariant}: Özdeş bloklarla hazırlanan X düzeneğinde toplam ${s.g1} N ağırlık ${s.s1} birim yüzeye, Y düzeneğinde ise ${s.g2} N ağırlık ${s.s2} birim yüzeye temas etmektedir.`,
      diagramData: { g1: s.g1, s1: s.s1, g2: s.g2, s2: s.s2 },
      options: labels.map((label, idx) => ({ label, text: allTexts[idx] })),
      correctLabel: labels[correctIdx >= 0 ? correctIdx : 0],
      steps: [
        '1. Katı basıncı P = G / S formülüyle hesaplanır.',
        `2. X düzeneği: ${s.g1} / ${s.s1} = ${p1} Pa.`,
        `3. Y düzeneği: ${s.g2} / ${s.s2} = ${p2} Pa.`,
        `4. Karşılaştırma sonucu: ${s.ansText}`,
      ],
    };
  }

  // Generic clean variant for remaining question types
  const seasonModes = [
    {
      date: '21 Haziran',
      hemisphere: 'Kuzey',
      correct: 'Kuzey Yarım Küre’de yaz başlar ve en uzun gündüz yaşanır.',
      step1: '21 Haziran’da Güneş ışınları Yengeç Dönencesi’ne dik düşer.',
    },
    {
      date: '21 Mart',
      hemisphere: 'Ekvator',
      correct: 'Dünya genelinde gece ve gündüz süreleri 12 saat olarak eşitlenir.',
      step1: '21 Mart ekinoks tarihinde Güneş ışınları Ekvator’a dik düşer.',
    },
    {
      date: '21 Aralık',
      hemisphere: 'Güney',
      correct: 'Kuzey Yarım Küre’de kış başlar ve en uzun gece yaşanır.',
      step1: '21 Aralık’ta Güneş ışınları Oğlak Dönencesi’ne dik düşer.',
    },
  ];
  if (current.diagramType === 'seasons-earth') {
    const sm = seasonModes[nextVariant % seasonModes.length];
    const distractors = [
      'Güneş Dünya’ya en yakın konumda olduğu için tüm dünyada yaz yaşanır.',
      'Güney Yarım Küre’de aynı anda aynı mevsim görülür.',
      'Eksen eğikliği ortadan kalkar ve gölge boyları sıfırlanır.',
    ];
    const labels: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    const correctIdx = nextVariant % 4;
    return {
      ...current,
      id: `${current.id}-v${nextVariant}`,
      variantIndex: nextVariant,
      stem: `Özgün Varyasyon #${nextVariant}: Dünya’nın Güneş etrafındaki konumunun ${sm.date} tarihindeki görünümü incelenmektedir.`,
      prompt: `${sm.date} tarihinde yaşanan mevsimsel durum için hangisi kesinlikle doğrudur?`,
      diagramData: { dateLabel: sm.date, tilt: 23.5, focusHemisphere: sm.hemisphere },
      options: labels.map((label, idx) => ({
        label,
        text: idx === correctIdx ? sm.correct : distractors[idx % distractors.length],
      })),
      correctLabel: labels[correctIdx],
      steps: [
        `1. ${sm.step1}`,
        `2. Eksen eğikliği (23°27′) nedeniyle yarım kürelere düşen enerji farklılık gösterir.`,
        `3. Doğru ifade ${labels[correctIdx]} seçeneğidir.`,
      ],
    };
  }

  return {
    ...current,
    id: `${current.id}-v${nextVariant}`,
    variantIndex: nextVariant,
    stem: `Özgün Varyasyon #${nextVariant}: ${current.stem}`,
  };
}

export function getQuestionsByUnit(unitId: CurriculumUnitId): LgsQuestion[] {
  const matched = BASE_LGS_QUESTIONS.filter((q) => q.unitId === unitId);
  return matched.length > 0 ? matched : BASE_LGS_QUESTIONS;
}
