// quadro.mjs — monta quadros 1080×1920 e tira a foto com o Edge/Chrome do computador (sem instalar nada).
//
// Uso direto (folha de teste do elenco): node estilos/cartoon-2d/motor/quadro.mjs <saida.png>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DEFS } from './base.mjs';

export const W = 1080, H = 1920;

export function navegador() {
  const opcoes = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ];
  const nav = opcoes.find((p) => fs.existsSync(p));
  if (!nav) { console.error('Não achei o Edge nem o Chrome.'); process.exit(1); }
  return nav;
}

const svg = (interno, w = W, h = H) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${W} ${H}" style="display:block">${DEFS}${interno}</svg>`;

// fotografa uma página com vários quadros lado a lado (colunas × linhas); devolve uma Promise
export function fotografarGrade(quadros, png, colunas, escala = 1) {
  const w = Math.round(W * escala), h = Math.round(H * escala);
  const linhas = Math.ceil(quadros.length / colunas);
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#000;width:${w * colunas}px;display:flex;flex-wrap:wrap}</style></head><body>${quadros.map((q) => svg(q, w, h)).join('')}</body></html>`;
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'quadro-'));
  const tmp = path.join(pasta, 'q.html');
  fs.writeFileSync(tmp, html);
  return new Promise((ok, falha) => {
    const p = spawn(navegador(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${path.join(pasta, 'perfil')}`,
      '--virtual-time-budget=10000', `--window-size=${w * colunas},${h * linhas}`, `--screenshot=${path.resolve(png)}`, 'file:///' + tmp.replace(/\\/g, '/')], { stdio: 'ignore' });
    p.on('exit', () => {
      try { fs.rmSync(pasta, { recursive: true, force: true }); } catch {}
      fs.existsSync(png) ? ok(png) : falha(new Error('O navegador não gerou a imagem.'));
    });
  });
}

export const fotografar = (interno, png) => fotografarGrade([interno], png, 1);

// ---------- folha de teste do elenco ----------
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { personagem, ELENCO } = await import('./personagem.mjs');
  const { ruaCasinhas } = await import('./cenario.mjs');
  const saida = process.argv[2] || 'elenco.png';
  if (fs.existsSync(saida)) fs.rmSync(saida);
  const pos = (ap, est, x, y, e) => `<g transform="translate(${x},${y}) scale(${e})">${personagem(ap, est)}</g>`;
  const q1 = ruaCasinhas() +
    pos(ELENCO.pai, { expressao: 'desconfiado', bracoE: 'cintura', bracoD: 'cintura' }, 200, 1380, 0.62) +
    pos(ELENCO.mae, { expressao: 'sorriso', bracoE: 'baixo', bracoD: 'acenar' }, 860, 1380, 0.62) +
    pos(ELENCO.vo, { expressao: 'emocionado', bracoE: 'peito', bracoD: 'solto' }, 540, 1500, 0.66) +
    pos(ELENCO.menina, { expressao: 'grito', bracoE: 'alto', bracoD: 'alto', gota: true }, 300, 1880, 0.62) +
    pos(ELENCO.menino, { expressao: 'surpreso', bracoE: 'boca', bracoD: 'apontar' }, 790, 1880, 0.62);
  const exps = ['neutro', 'feliz', 'rindo', 'desconfiado', 'surpreso', 'bravo', 'triste', 'grito', 'assustado', 'sonolento', 'emocionado', 'sorriso'];
  const caras = exps.map((e, i) => {
    const x = 180 + (i % 3) * 360, y = 440 + Math.floor(i / 3) * 440;
    return `<g transform="translate(${x},${y + 560 * 0.95})"><g transform="scale(0.95)">${personagem(i % 2 ? ELENCO.menina : ELENCO.menino, { expressao: e })}</g></g>` +
      `<text x="${x}" y="${y + 120}" font-family="Segoe UI Black, Arial Black" font-size="34" text-anchor="middle" fill="#2a1629">${e}</text>`;
  }).join('');
  const q2 = `<rect width="1080" height="1920" fill="#e9e1cc"/>${caras}`;
  await fotografarGrade([q1, q2], saida, 2, 0.5);
  console.log(`Pronto: ${saida}`);
}
