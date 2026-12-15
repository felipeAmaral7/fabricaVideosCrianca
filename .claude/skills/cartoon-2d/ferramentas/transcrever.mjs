// Transcreve a voz do projeto (tempo de cada palavra) e gera PALAVRAS.txt.
// Rode: node .claude/skills/cartoon-2d/ferramentas/transcrever.mjs <nome>
// A ferramenta de transcrição (HyperFrames) pede Node 22 ou mais novo. Se o Node ativo for mais velho,
// este script procura um Node 22 instalado pelo nvm e usa ele só para isso.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { run, projeto, HF, nodeMaior } from './comum.mjs';

export function acharNode22() {
  if (nodeMaior() >= 22) return { node: process.execPath, npx: null };
  const bases = [process.env.NVM_HOME, path.join(os.homedir(), 'AppData', 'Local', 'nvm'), path.join(os.homedir(), '.nvm', 'versions', 'node')].filter(Boolean);
  for (const b of bases) {
    if (!fs.existsSync(b)) continue;
    const vs = fs.readdirSync(b).filter((v) => /^v?(\d+)\./.test(v) && Number(v.replace(/^v/, '').split('.')[0]) >= 22).sort().reverse();
    for (const v of vs) {
      const dir = path.join(b, v);
      const node = [path.join(dir, 'node.exe'), path.join(dir, 'bin', 'node')].find((p) => fs.existsSync(p));
      const npx = [path.join(dir, 'node_modules', 'npm', 'bin', 'npx-cli.js'), path.join(dir, 'lib', 'node_modules', 'npm', 'bin', 'npx-cli.js')].find((p) => fs.existsSync(p));
      if (node && npx) return { node, npx };
    }
  }
  return null;
}

export function transcrever(P) {
  const n22 = acharNode22();
  if (!n22) {
    console.log('\n⚠ Não transcrevi a voz: a transcrição precisa do Node 22 ou mais novo, e não achei nenhum.');
    console.log('  Peça permissão à pessoa e instale (Windows com nvm: `nvm install 22`). Depois rode transcrever.mjs.');
    return false;
  }
  const args = ['--yes', HF, 'transcribe', 'assets/audio/voz.wav', '--model', 'small', '--language', 'pt', '--json'];
  // o npx chama "node" de novo por dentro: o Node 22 precisa vir primeiro no PATH (só para este comando)
  const chave = Object.keys(process.env).find((k) => k.toLowerCase() === 'path') || 'PATH';
  const env = { ...process.env, [chave]: path.dirname(n22.node) + path.delimiter + (process.env[chave] || '') };
  const r = n22.npx ? run(n22.node, [n22.npx, ...args], { cwd: P, quiet: true, allowFail: true, env })
    : run(process.platform === 'win32' ? 'npx.cmd' : 'npx', args, { cwd: P, quiet: true, allowFail: true, shell: process.platform === 'win32' });
  const tp = path.join(P, 'assets', 'audio', 'transcript.json');
  if (r.status !== 0 || !fs.existsSync(tp)) { console.log(`\n⚠ A transcrição falhou:\n${r.stderr || r.stdout}`); return false; }
  const d = JSON.parse(fs.readFileSync(tp, 'utf8')); const w = Array.isArray(d) ? d : d.words;
  fs.writeFileSync(path.join(P, 'PALAVRAS.txt'), w.map((x) => `${x.start.toFixed(2)}\t${x.text}`).join('\n') + '\n');
  return w.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const slug = process.argv[2]; const P = projeto(slug);
  const n = transcrever(P);
  if (n) console.log(`✓ ${n} palavras: meus-videos/${slug}/PALAVRAS.txt`);
  else process.exit(1);
}
