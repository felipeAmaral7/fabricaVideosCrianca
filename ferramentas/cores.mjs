// cores.mjs — lê a cor (hex) de pontos de uma imagem ou de um instante de um vídeo.
// Uso: node ferramentas/cores.mjs <imagem.jpg | video.mp4@segundo> x,y [x,y ...]
// Cada ponto é a média de um quadradinho de 5×5 px, para fugir do ruído da compressão.
import { spawnSync } from 'node:child_process';
const [fonte, ...pontos] = process.argv.slice(2);
if (!fonte || !pontos.length) { console.error('Uso: node ferramentas/cores.mjs <imagem | video.mp4@segundo> x,y [x,y ...]'); process.exit(1); }
const m = fonte.match(/^(.*)@([\d.]+)$/);
const entrada = m ? ['-ss', m[2], '-i', m[1]] : ['-i', fonte];
for (const p of pontos) {
  const [x, y] = p.split(',').map(Number);
  const r = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', ...entrada, '-frames:v', '1', '-vf', `crop=5:5:${x - 2}:${y - 2}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 20 });
  if (r.status !== 0) { console.error(String(r.stderr)); process.exit(1); }
  const b = r.stdout; const s = [0, 0, 0];
  for (let i = 0; i < b.length; i += 3) for (let c = 0; c < 3; c++) s[c] += b[i + c];
  const n = b.length / 3;
  console.log(`${x},${y}\t#${s.map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('')}`);
}
