import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export default function QrRoomCode({ value }: { value: string }) {
  const [src, setSrc] = useState('');
  useEffect(() => { let live = true; QRCode.toDataURL(value, { width: 300, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#111827', light: '#ffffff' } }).then(url => { if (live) setSrc(url); }).catch(() => { if (live) setSrc(''); }); return () => { live = false; }; }, [value]);
  return src ? <img src={src} width="220" height="220" className="rounded-xl bg-white p-3" alt="Telefonla taranacak oda bağlantısı QR kodu" /> : <div className="grid h-[220px] w-[220px] place-items-center rounded-xl bg-white text-sm text-slate-600">QR hazırlanıyor…</div>;
}
