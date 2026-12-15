// tira-movimento.mjs — folha com 24 quadros seguidos de um trecho, para estudar um movimento.
// Uso: node ferramentas/tira-movimento.mjs "<video.mp4>" <segundo_inicial> <passo_em_quadros> <saida.jpg>
// Passo 1 = 24 quadros seguidos (0,8 s a 30 fps). Passo 3 = 2,4 s. Lê da esquerda para a direita.
import { spawnSync } from 'node:child_process';
const [video, ini, passo, saida] = process.argv.slice(2);
if (!video || !ini || !passo || !saida) { console.error('Uso: node ferramentas/tira-movimento.mjs "<video>" <segundo> <passo> <saida.jpg>'); process.exit(1); }
const r = spawnSync('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-ss', String(ini), '-i', video, '-vf',
  `select='not(mod(n\\,${Number(passo)}))',scale=270:-2,tile=6x4:padding=2`, '-frames:v', '1', '-q:v', '3', saida], { encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
console.log(`Pronto: ${saida}`);
