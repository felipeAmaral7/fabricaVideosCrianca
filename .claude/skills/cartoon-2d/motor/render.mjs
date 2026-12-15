// render.mjs — renderiza um filme em MP4 usando o Edge/Chrome do computador e o ffmpeg.
//
//   node estilos/cartoon-2d/motor/render.mjs <filme.mjs> <saida.mp4> [--audio voz.wav] [--paralelo 3]
//   node estilos/cartoon-2d/motor/render.mjs <filme.mjs> <folha.jpg> --amostra 0.5,2,4.2   (folha com alguns instantes)
//
// Como funciona: o navegador fotografa 8 quadros de uma vez (grade 4×2) e o ffmpeg separa a grade de volta em quadros.
// Grades maiores saem com partes pretas (o navegador não termina de pintar). Cada lote é conferido e refeito se precisar.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { fotografarGrade } from './quadro.mjs';
import { quadro, totalQuadros } from './animacao.mjs';

const args = process.argv.slice(2);
const opc = (nome, def) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : def; };
const [arqFilme, saida] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!arqFilme || !saida) { console.error('Uso: node render.mjs <filme.mjs> <saida.mp4> [--audio voz.wav] | <folha.jpg> --amostra 1,2,3'); process.exit(1); }
const filme = (await import(pathToFileURL(path.resolve(arqFilme)).href)).default;
const fps = filme.fps || 30;

const amostra = opc('--amostra');
if (amostra) {
  const ts = amostra.split(',').map(Number);
  await fotografarGrade(ts.map((t) => quadro(filme, Math.round(t * fps))), path.resolve(saida.replace(/\.\w+$/, '.png')), Math.min(ts.length, 4), 0.5);
  console.log(`Pronto: ${saida.replace(/\.\w+$/, '.png')}`);
  process.exit(0);
}

const COL = 4, LIN = 2, POR = COL * LIN;
const total = totalQuadros(filme);
const lotes = Math.ceil(total / POR);
const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'render-'));
const paralelo = Number(opc('--paralelo', 4));
console.log(`${total} quadros (${(total / fps).toFixed(1)} s), ${lotes} lotes de ${POR}`);
const t0 = Date.now();
let feitos = 0;
// quadros da grade com mais de 6% de pixels pretos puros (sinal de que o navegador não terminou de pintar)
function quadrosPretos(png, validos = POR) {
  const r = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-i', png, '-vf', `untile=${COL}x${LIN},blackframe=amount=0:threshold=24,metadata=print:key=lavfi.blackframe.pblack:file=-`, '-f', 'null', '-'], { encoding: 'utf8' });
  return [...(r.stdout || '').matchAll(/pblack=(\d+)/g)].map((m, i) => [i, +m[1]]).filter(([i, p]) => p > 6 && i < validos).map(([i]) => i);
}
async function lote(i) {
  const qs = [];
  for (let f = i * POR; f < (i + 1) * POR; f++) qs.push(f < total ? quadro(filme, f) : '');
  const png = path.join(pasta, `g_${String(i).padStart(4, '0')}.png`);
  for (let tentativa = 1; ; tentativa++) {
    if (fs.existsSync(png)) fs.rmSync(png);
    await fotografarGrade(qs, png, COL);
    const pretos = quadrosPretos(png, Math.min(POR, total - i * POR));
    if (!pretos.length) break;
    if (tentativa === 3) { console.log(`\n  ⚠ lote ${i}: quadros com partes pretas mesmo depois de 3 tentativas (${pretos.join(', ')})`); break; }
  }
  feitos++;
  process.stdout.write(`\r  ${feitos}/${lotes} lotes · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
const fila = Array.from({ length: lotes }, (_, i) => i);
await Promise.all(Array.from({ length: paralelo }, async () => { while (fila.length) await lote(fila.shift()); }));
console.log('\n  juntando os quadros no vídeo...');
const audio = opc('--audio');
const r = spawnSync('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-framerate', `${fps}/${POR}`, '-i', path.join(pasta, 'g_%04d.png'),
  ...(audio ? ['-i', audio] : []), '-vf', `untile=${COL}x${LIN},setpts=N/(${fps}*TB),fps=${fps}`, '-frames:v', String(total),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', ...(audio ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), path.resolve(saida)], { encoding: 'utf8' });
fs.rmSync(pasta, { recursive: true, force: true });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
console.log(`Pronto: ${saida} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
