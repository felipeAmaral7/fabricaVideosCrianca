// Funções compartilhadas pelas ferramentas do estilo "cartoon 2D com contorno".
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const RAIZ = path.resolve(SKILL, '..', '..', '..');
export const MOTOR = path.join(SKILL, 'motor');
export const HF = 'hyperframes@0.9.16'; // usado só para transcrever a voz
const WIN = process.platform === 'win32';

export function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { stdio: opts.quiet ? 'pipe' : 'inherit', encoding: 'utf8', shell: opts.shell ?? false, cwd: opts.cwd || RAIZ, env: opts.env || process.env, maxBuffer: 1 << 28 });
  if (r.status !== 0 && !opts.allowFail) { console.error(`\nFalhou: ${cmd} ${args.join(' ')}\n${r.stderr || ''}`); process.exit(r.status || 1); }
  return r;
}
export const npx = (args, opts = {}) => run(WIN ? 'npx.cmd' : 'npx', ['--yes', HF, ...args], { ...opts, shell: WIN });

export function projeto(slug) {
  if (!slug) { console.error('Informe o nome do vídeo. Ex.: node .claude/skills/cartoon-2d/ferramentas/renderizar.mjs meu-video'); process.exit(1); }
  const p = path.join(RAIZ, 'meus-videos', slug);
  if (!fs.existsSync(p)) { console.error(`Não achei meus-videos/${slug}`); process.exit(1); }
  return p;
}

export function duracaoAudio(arquivo) {
  const r = run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arquivo], { quiet: true });
  return parseFloat(r.stdout.trim());
}

export const nodeMaior = () => Number(process.versions.node.split('.')[0]);
