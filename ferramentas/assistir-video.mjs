// assistir-video.mjs — "assiste" um vídeo para a engenharia reversa (funciona no Windows, Mac e Linux).
//
// Uso:  node ferramentas/assistir-video.mjs "<video.mp4>" <nome-curto> [limiar_corte]
//
// Gera em analises/<nome-curto>/:
//   info.json                 duração, tamanho, fps, nº de cortes, duração média dos planos
//   movimento.csv             frame, t, diferença para o anterior (0-1), brilho, saturação
//   cortes.txt                tempo (s) de cada corte seco detectado
//   planos.csv                nº, início, fim, duração de cada plano
//   chave/plano_NNN.jpg       um quadro em tamanho original no meio de cada plano (para estudar detalhe)
//   cenas/plano_NNN.jpg       folha 4x3 com 12 quadros de cada plano (para estudar movimento)
//   segundos/s_NNN.jpg        1 quadro por segundo, em 540 px de largura
//   visao_geral/geral_NN.jpg  folhas 6x5 com 1 quadro a cada 2 s (60 s por folha)
//   audio.wav                 áudio 16 kHz mono, para transcrever
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const [video, nome, limiarArg] = process.argv.slice(2);
if (!video || !nome) { console.error('Uso: node ferramentas/assistir-video.mjs "<video.mp4>" <nome-curto> [limiar_corte]'); process.exit(1); }
if (!fs.existsSync(video)) { console.error(`Não achei o vídeo: ${video}`); process.exit(1); }
if (!/^[a-z0-9-]+$/.test(nome)) { console.error('Use só letras minúsculas, números e hífen no nome curto.'); process.exit(1); }
const LIMIAR = Number(limiarArg ?? 0.3);
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(RAIZ, 'analises', nome);
const VID = path.resolve(video);
for (const d of ['chave', 'cenas', 'segundos', 'visao_geral']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: OUT, ...opts });
  if (r.status !== 0) { console.error(`✗ ${cmd} falhou:\n${r.stderr}`); process.exit(1); }
  return r.stdout;
}
const ff = (args) => run('ffmpeg', ['-nostdin', '-y', '-v', 'error', ...args]);

const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', VID]));
const vs = probe.streams.find((s) => s.codec_type === 'video');
const [fn, fd] = vs.r_frame_rate.split('/').map(Number);
const FPS = Math.round(fn / fd);
const DUR = Number(probe.format.duration);
console.log(`Vídeo: ${vs.width}×${vs.height}, ${FPS} fps, ${DUR.toFixed(1)} s`);

console.log('1/6 Medindo movimento, brilho e saturação de cada quadro...');
// caminho relativo no filtro: "C:" quebraria a sintaxe do ffmpeg
ff(['-i', VID, '-an', '-vf', `fps=${FPS},scale=320:-2,signalstats,select='gte(scene,0)',metadata=print:file=.stats.txt`, '-f', 'null', '-']);
const linhas = fs.readFileSync(path.join(OUT, '.stats.txt'), 'utf8').split(/\r?\n/);
const quadros = []; let atual = null;
for (const l of linhas) {
  if (l.startsWith('frame:')) { atual = { diff: 0, y: 0, s: 0 }; quadros.push(atual); continue; }
  if (!atual) continue;
  const m = l.match(/^lavfi\.(signalstats\.YAVG|signalstats\.SATAVG|scene_score)=(.+)$/);
  if (!m) continue;
  if (m[1] === 'scene_score') atual.diff = Number(m[2]);
  else if (m[1].endsWith('YAVG')) atual.y = Number(m[2]);
  else atual.s = Number(m[2]);
}
fs.rmSync(path.join(OUT, '.stats.txt'));
fs.writeFileSync(path.join(OUT, 'movimento.csv'), 'frame,t,diff,brilho,saturacao\n' +
  quadros.map((q, i) => `${i + 1},${(i / FPS).toFixed(3)},${q.diff.toFixed(4)},${q.y.toFixed(1)},${q.s.toFixed(1)}`).join('\n') + '\n');

console.log(`2/6 Detectando cortes (limiar ${LIMIAR})...`);
const cortes = [];
quadros.forEach((q, i) => { const t = i / FPS; if (i > 1 && q.diff >= LIMIAR && (!cortes.length || t - cortes.at(-1) > 0.25)) cortes.push(t); });
fs.writeFileSync(path.join(OUT, 'cortes.txt'), cortes.map((t) => t.toFixed(3)).join('\n') + '\n');
const limites = [0, ...cortes, DUR];
const planos = limites.slice(0, -1).map((ini, i) => ({ n: i + 1, ini, fim: limites[i + 1], dur: limites[i + 1] - ini }));
fs.writeFileSync(path.join(OUT, 'planos.csv'), 'plano,inicio,fim,duracao\n' + planos.map((p) => `${p.n},${p.ini.toFixed(2)},${p.fim.toFixed(2)},${p.dur.toFixed(2)}`).join('\n') + '\n');
console.log(`    ${cortes.length} cortes, ${planos.length} planos`);

console.log('3/6 Tirando um quadro-chave e uma folha de movimento por plano...');
for (const p of planos) {
  const n = String(p.n).padStart(3, '0');
  ff(['-ss', (p.ini + p.dur / 2).toFixed(3), '-i', VID, '-frames:v', '1', '-q:v', '2', `chave/plano_${n}.jpg`]);
  const r = 12 / (p.dur + 0.001);
  ff(['-ss', p.ini.toFixed(3), '-t', p.dur.toFixed(3), '-i', VID, '-vf', `fps=${r},scale=270:-2,tile=4x3:padding=3`, '-frames:v', '1', '-q:v', '3', `cenas/plano_${n}.jpg`]);
}

console.log('4/6 Um quadro por segundo...');
ff(['-i', VID, '-vf', 'fps=1,scale=540:-2', '-q:v', '3', '-start_number', '0', 'segundos/s_%03d.jpg']);

console.log('5/6 Folhas de visão geral...');
ff(['-i', VID, '-vf', 'fps=1/2,scale=180:-2,tile=6x5:padding=3', '-q:v', '3', 'visao_geral/geral_%02d.jpg']);

console.log('6/6 Extraindo o áudio...');
ff(['-i', VID, '-vn', '-ac', '1', '-ar', '16000', 'audio.wav']);

const durs = planos.map((p) => p.dur).sort((a, b) => a - b);
const info = {
  arquivo: path.basename(VID), largura: vs.width, altura: vs.height, fps: FPS, duracao_s: +DUR.toFixed(2),
  limiar_corte: LIMIAR, cortes: cortes.length, planos: planos.length,
  plano_mediana_s: +durs[Math.floor(durs.length / 2)].toFixed(2), plano_media_s: +(DUR / planos.length).toFixed(2),
  brilho_medio: +(quadros.reduce((a, q) => a + q.y, 0) / quadros.length).toFixed(1),
  saturacao_media: +(quadros.reduce((a, q) => a + q.s, 0) / quadros.length).toFixed(1),
  quadros_quase_parados_pct: +(100 * quadros.filter((q) => q.diff < 0.005).length / quadros.length).toFixed(1),
};
fs.writeFileSync(path.join(OUT, 'info.json'), JSON.stringify(info, null, 2));
console.log(`\nPronto: analises/${nome}`);
console.log(info);
