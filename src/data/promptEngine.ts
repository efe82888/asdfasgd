import { DEFAULT_LESSON_PARAMS } from './lessons';
import { TOPICS } from './lessons';
import { LessonParameters, SubjectId } from '../types';

export interface SimulationRequest { subject: SubjectId; topicId: string; params: LessonParameters; note: string; }
const numberAfter = (input: string, word: string) => { const match = input.match(new RegExp(`${word}\\s*(?:=|:|ol(?:sun)?|yap)?\\s*(\\d+(?:[.,]\\d+)?)`, 'i')); return match ? Number(match[1].replace(',', '.')) : undefined; };
export function buildSimulationFromPrompt(raw: string, selectedSubject: SubjectId, selectedTopicId: string): SimulationRequest {
  const input = raw.toLocaleLowerCase('tr-TR'); const params = { ...DEFAULT_LESSON_PARAMS };
  let subject: SubjectId = selectedSubject;
  if (input.includes('mat') || input.includes('parabol') || input.includes('grafik') || input.includes('denklem')) subject='matematik';
  else if (input.includes('fen') || input.includes('atış') || input.includes('kuvvet') || input.includes('mevsim')) subject='fen';
  else if (input.includes('türkçe') || input.includes('fiilimsi') || input.includes('cümle')) subject='turkce';
  else if (input.includes('inkılap') || input.includes('tarih') || input.includes('atatürk')) subject='sosyal';
  else if (input.includes('ingilizce') || input.includes('friendship') || input.includes('teen')) subject='ingilizce';
  else if (input.includes('din') || input.includes('kader') || input.includes('zekât') || input.includes('zekat')) subject='din';
  const degrees = input.match(/(\d+(?:[.,]\d+)?)\s*derece/i)?.[1];
  const metersPerSecond = input.match(/(\d+(?:[.,]\d+)?)\s*m\s*\/\s*s/i)?.[1];
  const angle = degrees ? Number(degrees.replace(',', '.')) : numberAfter(input, 'açı'), speed = metersPerSecond ? Number(metersPerSecond.replace(',', '.')) : numberAfter(input, 'hız'), a = numberAfter(input, 'a katsayısı'), b = numberAfter(input, 'b katsayısı'), c = numberAfter(input, 'c katsayısı');
  if (angle !== undefined) params.angle = Math.max(15, Math.min(75, angle)); if (speed !== undefined) params.speed = Math.max(10, Math.min(42, speed)); if (a !== undefined) params.a = Math.max(-3, Math.min(3, a)); if (b !== undefined) params.b = Math.max(-6, Math.min(6, b)); if (c !== undefined) params.c = Math.max(-6, Math.min(6, c));
  if (input.includes('a=1') || input.includes('a 1')) params.inputA = true; if (input.includes('a=0') || input.includes('a 0')) params.inputA = false; if (input.includes('b=1') || input.includes('b 1')) params.inputB = true; if (input.includes('b=0') || input.includes('b 0')) params.inputB = false;
  const topic = TOPICS.find(item => input.includes(item.topic.toLocaleLowerCase('tr-TR'))) || TOPICS.find(item => item.topicId === selectedTopicId && item.id === subject) || TOPICS.find(item => item.id === subject)!;
  return { subject, topicId: topic.topicId, params, note: `${topic.title} · ${topic.topic} için simülasyon oluşturuldu.` };
}
