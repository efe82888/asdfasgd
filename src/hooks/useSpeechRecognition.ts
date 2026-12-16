import { useCallback, useEffect, useRef, useState } from 'react';

type SpeechResultLike = { 0: { transcript: string } };
type RecognitionLike = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void; abort: () => void; onresult: ((event: { results: ArrayLike<SpeechResultLike> }) => void) | null; onerror: ((event: { error: string }) => void) | null; onend: (() => void) | null; };
type SpeechWindow = Window & { SpeechRecognition?: new () => RecognitionLike; webkitSpeechRecognition?: new () => RecognitionLike; };

export type MicStatus = 'idle' | 'listening' | 'unsupported' | 'denied' | 'no-speech' | 'error';
export function useSpeechRecognition(onFinalText: (text: string) => void) {
  const [status, setStatus] = useState<MicStatus>('idle'); const [transcript, setTranscript] = useState(''); const recognition = useRef<RecognitionLike | null>(null);
  const stop = useCallback(() => { recognition.current?.stop(); recognition.current = null; setStatus('idle'); }, []);
  const start = useCallback(async () => {
    const SpeechCtor = (window as SpeechWindow).SpeechRecognition || (window as SpeechWindow).webkitSpeechRecognition;
    if (!SpeechCtor) { setStatus('unsupported'); return; }
    try { await navigator.mediaDevices?.getUserMedia({ audio: true }); } catch { setStatus('denied'); return; }
    try { const next = new SpeechCtor(); next.lang = 'tr-TR'; next.interimResults = true; next.continuous = false;
      next.onresult = (event) => { const value = event.results[event.results.length - 1]?.[0]?.transcript?.trim() || ''; setTranscript(value); if (value) onFinalText(value); };
      next.onerror = (event) => setStatus(event.error === 'not-allowed' || event.error === 'service-not-allowed' ? 'denied' : event.error === 'no-speech' ? 'no-speech' : 'error');
      next.onend = () => setStatus(current => current === 'listening' ? 'idle' : current); recognition.current = next; setTranscript(''); setStatus('listening'); next.start();
    } catch { setStatus('error'); }
  }, [onFinalText]);
  useEffect(() => () => { recognition.current?.abort(); recognition.current = null; }, []);
  return { status, transcript, start, stop };
}
