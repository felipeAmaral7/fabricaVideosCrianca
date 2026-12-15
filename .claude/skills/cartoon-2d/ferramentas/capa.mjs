// Gera a capa (thumbnail): um instante do próprio filme, sem legendas, com um título grande por cima.
// Rode: node .claude/skills/cartoon-2d/ferramentas/capa.mjs <nome> <segundo> "TÍTULO" ["linha menor"]
// No título, *palavra* fica em laranja e | quebra a linha. Ex.: "VOCÊ SAI|*VOANDO* DE SAUDADE"
// Sai em meus-videos/<nome>/capa.png (1080×1920). O título fica no alto, entre 300 e 700 px.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { projeto, MOTOR } from './comum.mjs';

const [slug, seg, titulo, sub] = process.argv.slice(2);
const P = projeto(slug);
const t = parseFloat(seg);
if (!Number.isFinite(t) || !titulo) { console.error('Uso: capa.mjs <nome> <segundo> "TÍTULO" ["linha menor"]'); process.exit(1); }
const imp = (f) => import(pathToFileURL(f).href);
const filme = (await imp(path.join(P, 'filme.mjs'))).default;
const { quadro } = await imp(path.join(MOTOR, 'animacao.mjs'));
const { fotografar } = await imp(path.join(MOTOR, 'quadro.mjs'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const linhas = titulo.split('|').map((l) => l.trim());
const maior = Math.max(...linhas.map((l) => l.replace(/\*/g, '').length));
const tam = Math.max(90, Math.min(150, Math.round(1500 / Math.max(maior, 1))));
const fonte = `font-family="Montserrat, 'Segoe UI Black', 'Arial Black', sans-serif" font-weight="900" text-anchor="middle"`;
const tspans = (l) => l.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => p.startsWith('*') ? `<tspan fill="#e8501a">${esc(p.slice(1, -1))}</tspan>` : esc(p)).join('');
let y = 340, txt = '';
for (const l of linhas) {
  txt += `<text x="546" y="${y + 8}" ${fonte} font-size="${tam}" fill="#1d1020" opacity=".55">${esc(l.replace(/\*/g, ''))}</text>`;
  txt += `<text x="540" y="${y}" ${fonte} font-size="${tam}" fill="none" stroke="#1d1020" stroke-width="${Math.round(tam / 5)}" stroke-linejoin="round">${esc(l.replace(/\*/g, ''))}</text>`;
  txt += `<text x="540" y="${y}" ${fonte} font-size="${tam}" fill="#fff">${tspans(l)}</text>`;
  y += tam * 1.08;
}
if (sub) txt += `<rect x="${540 - sub.length * 17 - 30}" y="${y - 20}" width="${sub.length * 34 + 60}" height="78" rx="39" fill="#1d1020" opacity=".85"/><text x="540" y="${y + 34}" ${fonte} font-size="52" fill="#fff">${esc(sub)}</text>`;
const saida = path.join(P, 'capa.png');
if (fs.existsSync(saida)) fs.rmSync(saida);
await fotografar(quadro(filme, Math.round(t * (filme.fps || 30)), { semLegendas: true }) + txt, saida);
console.log(`Pronto: meus-videos/${slug}/capa.png`);
