// Folha para revisar o vídeo.
//   node .claude/skills/cartoon-2d/ferramentas/folha.mjs <nome> 1,3.5,6     → desenha esses instantes do filme.mjs (antes de renderizar)
//   node .claude/skills/cartoon-2d/ferramentas/folha.mjs <nome>             → 1 quadro por segundo do vídeo pronto
// Sai em meus-videos/<nome>/folha.png (ou folha-video.jpg).
import fs from 'node:fs';
import path from 'node:path';
import { run, projeto, MOTOR } from './comum.mjs';

const [slug, tempos] = process.argv.slice(2); const P = projeto(slug);
if (tempos) {
  run('node', [path.join(MOTOR, 'render.mjs'), path.join(P, 'filme.mjs'), path.join(P, 'folha.png'), '--amostra', tempos]);
} else {
  const v = path.join(P, `${slug}.mp4`);
  if (!fs.existsSync(v)) { console.error('Ainda não há vídeo pronto. Passe instantes: folha.mjs <nome> 1,3,5'); process.exit(1); }
  const { duracaoAudio } = await import('./comum.mjs');
  const linhas = Math.max(1, Math.ceil(duracaoAudio(v) / 10));
  run('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', v, '-vf', `fps=1,scale=180:-2,tile=10x${linhas}:padding=3`, '-frames:v', '1', '-q:v', '3', path.join(P, 'folha-video.jpg')]);
  console.log(`Pronto: meus-videos/${slug}/folha-video.jpg (1 quadro por segundo, da esquerda para a direita)`);
}
