import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  dotenv.config({ path: '.env.local' });
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'simulation-generator-api',
        configureServer(server) {
          server.middlewares.use('/api/generate-simulation', async (req, res) => {
            if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
            const apiKey = process.env.GEMINI_API_KEY;
            if (!apiKey) { res.statusCode = 503; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ error: 'GEMINI_API_KEY tanımlı değil.' })); return; }
            let body = '';
            req.on('data', (chunk) => { body += chunk; });
            req.on('end', async () => {
              try {
                const prompt = String(JSON.parse(body).prompt || '').slice(0, 700);
                const ai = new GoogleGenAI({ apiKey });
                const response = await ai.models.generateContent({ model: 'gemini-flash-latest', contents: `8. sınıf için şu isteği yalnızca JSON olarak sınıflandır: ${prompt}. Şema: {"subject":"matematik|fen|turkce|ingilizce|sosyal|din|bilisim","params":{"a":number,"b":number,"c":number,"speed":number,"angle":number,"inputA":boolean,"inputB":boolean,"step":number},"note":"kısa Türkçe açıklama"}. Yalnızca güvenli bu şemayı kullan.` });
                const text = response.text?.replace(/^```json|```$/g, '').trim() || '{}';
                res.setHeader('content-type', 'application/json'); res.end(text);
              } catch { res.statusCode = 502; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ error: 'Yapay zekâ yanıtı oluşturulamadı.' })); }
            });
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
