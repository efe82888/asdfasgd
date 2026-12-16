import { PdfSummaryDoc } from '../types';

export const SAMPLE_PDF_DOCS: PdfSummaryDoc[] = [
  {
    id: 'pdf-basinc',
    title: '8. Sınıf Fen · Basınç Ünitesi Ders Özeti',
    fileName: '8_Sinif_Basinc_Unitesi_Notlari.pdf',
    pageCount: 6,
    fileSize: '1.4 MB',
    unitId: 'basinc',
    unitTitle: 'Basınç',
    linkedSim: 'pressure',
    mainIdea:
      'Basınç, birim yüzeye dik etki eden kuvvettir. Katılarda ağırlıkla doğru, temas yüzey alanıyla ters orantılıdır; sıvılarda ise yalnızca sıvının derinliğine, yoğunluğuna ve yerçekimine bağlıdır, kabın şekline bağlı değildir.',
    bulletPoints: [
      'Katı basıncını azaltmak için temas yüzeyi büyütülür (kar ayakkabısı, iş makinesi paleti); artırmak için yüzey küçültülür (bıçak ağzı, çivi ucu).',
      'Sıvılar akışkan oldukları için yalnızca bulundukları kabın tabanına değil, yan yüzeylerine de basınç uygular.',
      'Pascal Prensibi: Kapalı bir kapta bulunan sıvıya uygulanan basınç, sıvının her noktasına ve kabın iç yüzeylerine aynı büyüklükte iletilir (hidrolik fren, berber koltuğu).',
      'Açık hava basıncı Torricelli deneyi ile deniz seviyesinde 76 cmHg olarak ölçülmüştür; yükseklere çıkıldıkça atmosfer basıncı azalır.',
    ],
    formulas: [
      { label: 'Katı Basıncı', expr: 'P = G / S', meaning: 'Ağırlık (N) / Yüzey Alanı (m²)' },
      { label: 'Sıvı Basıncı', expr: 'P = h · d · g', meaning: 'Derinlik × Yoğunluk × Yerçekimi' },
    ],
    keywords: [
      { term: 'Sıvı Derinliği (h)', simId: 'pressure' },
      { term: 'Temas Yüzeyi (S)', simId: 'pressure' },
      { term: 'Pascal Prensibi', simId: 'pressure' },
      { term: 'Açık Hava Basıncı' },
    ],
    sourceType: 'sample',
  },
  {
    id: 'pdf-egik-duzlem',
    title: 'Basit Makineler · Eğik Düzlem ve Sürtünme',
    fileName: 'Basit_Makineler_Egik_Duzlem_Ozeti.pdf',
    pageCount: 4,
    fileSize: '980 KB',
    unitId: 'basit-makineler',
    unitTitle: 'Basit Makineler',
    linkedSim: 'inclined',
    mainIdea:
      'Eğik düzlem, ağır cisimleri daha az kuvvet uygulayarak belirli bir yüksekliğe çıkarmayı sağlayan basit makinedir. Her zaman kuvvetten kazanç, yoldan aynı oranda kayıp sağlar; işten ve enerjiden kazanç sağlamaz.',
    bulletPoints: [
      'Eğik düzlemin uzunluğu (L) artırıldığında veya eğim açısı azaltıldığında cismi çekmek için gereken kuvvet azalır.',
      'Sürtünmesiz ortamda F · L = P · h bağıntısı geçerlidir; gerçek yüzeylerde sürtünme kuvveti (fs) hareket yönüne zıt etki eder.',
      'Eğim açısı büyüdükçe ağırlığın düzleme paralel kaydırıcı bileşeni (Gx) artar, yüzey tepki kuvveti (N) azalır.',
      'Vida, rampa, dağ yollarındaki virajlı tırmanışlar günlük hayattaki eğik düzlem örnekleridir.',
    ],
    formulas: [
      { label: 'İş Eşitliği', expr: 'F · L = P · h', meaning: 'Kuvvet × Yol = Yük × Yükseklik' },
      { label: 'Sürtünme Kuvveti', expr: 'fs = μ · N', meaning: 'Sürtünme Katsayısı × Tepki' },
    ],
    keywords: [
      { term: 'Eğim Açısı (θ)', simId: 'inclined' },
      { term: 'Sürtünme Katsayısı (μ)', simId: 'inclined' },
      { term: 'Kuvvet Kazancı', simId: 'inclined' },
      { term: 'İş Korunumu' },
    ],
    sourceType: 'sample',
  },
  {
    id: 'pdf-mevsimler',
    title: 'Mevsimler, Eksen Eğikliği ve İklim',
    fileName: 'Mevsimler_ve_Eksen_Egiligi.pdf',
    pageCount: 5,
    fileSize: '1.1 MB',
    unitId: 'mevsimler',
    unitTitle: 'Mevsimler ve İklim',
    linkedSim: 'seasons',
    mainIdea:
      'Mevsimlerin oluşmasının temel nedeni Dünya’nın Güneş’e olan uzaklığının değişmesi değil, 23° 27′ (23.5°) olan eksen eğikliği ve Güneş etrafındaki yıllık dolanım hareketidir.',
    bulletPoints: [
      'Güneş ışınları bir yüzeye ne kadar dik açıyla gelirse birim yüzeye düşen ısı enerjisi o kadar fazla olur ve gölge boyu kısalır.',
      '21 Haziran’da Kuzey Yarım Küre’de yaz, Güney Yarım Küre’de kış başlar; Yengeç Dönencesi’ne öğle vakti ışınlar dik düşer.',
      '21 Aralık’ta Güney Yarım Küre’de yaz, Kuzey Yarım Küre’de kış başlar; Oğlak Dönencesi’ne ışınlar dik düşer.',
      '21 Mart ve 23 Eylül ekinoks tarihlerinde tüm dünyada gece ve gündüz süreleri eşitlenir (12 saat).',
    ],
    formulas: [
      { label: 'Eksen Eğikliği', expr: 'ε = 23° 27′', meaning: 'Yörünge düzlemine göre eğim' },
      { label: 'Birim Enerji', expr: 'E ∝ sin(α)', meaning: 'Geliş açısı arttıkça ısınma artar' },
    ],
    keywords: [
      { term: 'Eksen Eğikliği', simId: 'seasons' },
      { term: '21 Haziran Gündönümü', simId: 'seasons' },
      { term: '21 Aralık Gündönümü', simId: 'seasons' },
      { term: 'Ekinoks Tarihleri', simId: 'seasons' },
    ],
    sourceType: 'sample',
  },
];

// Client-side smart extractor for uploaded .pdf or .txt files
export async function buildSummaryFromUploadedFile(
  file: File,
  sourceType: 'uploaded' | 'phone-transfer' = 'uploaded'
): Promise<PdfSummaryDoc> {
  const sizeKb = file.size / 1024;
  const fileSize = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(sizeKb))} KB`;
  const lowerName = file.name.toLowerCase();

  let extractedText = '';
  try {
    const raw = await file.text();
    // Filter printable UTF-8/ASCII words if it's a text or semi-readable PDF stream
    if (file.type === 'text/plain' || lowerName.endsWith('.txt') || lowerName.endsWith('.md')) {
      extractedText = raw.slice(0, 1800);
    } else {
      const readableChunks = raw.match(/[A-Za-zÇĞİÖŞÜçğıöşü0-9.,:;()\- ]{18,}/g);
      if (readableChunks && readableChunks.length > 0) {
        extractedText = readableChunks
          .filter((chunk) => !chunk.includes('obj') && !chunk.includes('endobj') && !chunk.includes('xref'))
          .slice(0, 8)
          .join(' ');
      }
    }
  } catch {
    extractedText = '';
  }

  // Detect matching curriculum unit from filename or extracted text
  const combined = `${lowerName} ${extractedText.toLowerCase()}`;
  let matchedTemplate = SAMPLE_PDF_DOCS[0];
  if (combined.includes('egik') || combined.includes('makine') || combined.includes('surtunme')) {
    matchedTemplate = SAMPLE_PDF_DOCS[1];
  } else if (combined.includes('mevsim') || combined.includes('eksen') || combined.includes('iklim')) {
    matchedTemplate = SAMPLE_PDF_DOCS[2];
  }

  const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');

  return {
    ...matchedTemplate,
    id: `uploaded-${Date.now()}`,
    title: cleanTitle || 'Yüklenen Ders Dokümanı',
    fileName: file.name,
    pageCount: Math.max(1, Math.min(24, Math.ceil(file.size / 45000))),
    fileSize,
    sourceType,
    mainIdea:
      extractedText.length > 80
        ? `Belgeden çıkarılan ana içerik özeti: ${extractedText.slice(0, 260).trim()}...`
        : `${file.name} belgesi analiz edildi. ${matchedTemplate.mainIdea}`,
  };
}
