// Confere se o computador tem o que o estilo precisa. Rode: node .claude/skills/cartoon-2d/ferramentas/preparar.mjs
// Não instala nada sozinho: diz o que falta e como instalar (com permissão da pessoa).
import fs from 'node:fs';
import path from 'node:path';
import { run, nodeMaior, SKILL, RAIZ } from './comum.mjs';
import { acharNode22 } from './transcrever.mjs';

const ok = (m) => console.log('  ✓ ' + m), falta = (m) => console.log('  ✗ ' + m);
let problemas = 0;
const tem = (cmd) => run(cmd, ['-version'], { quiet: true, allowFail: true }).status === 0;
nodeMaior() >= 18 ? ok(`Node ${process.versions.node}`) : (falta('Node 18 ou mais novo'), problemas++);
tem('ffmpeg') && tem('ffprobe') ? ok('ffmpeg e ffprobe') : (falta('ffmpeg (Windows: winget install --id Gyan.FFmpeg -e)'), problemas++);
const navs = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'];
navs.some((p) => fs.existsSync(p)) ? ok('Edge ou Chrome (desenha os quadros)') : (falta('Edge ou Chrome'), problemas++);
const n22 = acharNode22();
n22 ? ok(`Node 22 para a transcrição (${n22.node})`) : (falta('Node 22 para transcrever a voz (Windows com nvm: nvm install 22; não precisa trocar o Node ativo)'), problemas++);
{
  const dirSimples = path.join(SKILL, 'sons-simples');
  const qtd = () => (fs.existsSync(dirSimples) ? fs.readdirSync(dirSimples).filter((f) => f.endsWith('.wav')).length : 0);
  if (!qtd() && tem('ffmpeg')) run('node', [path.join(SKILL, 'ferramentas', 'criar-sons-simples.mjs')], { quiet: true, allowFail: true });
  qtd() ? ok(`${qtd()} sons simples (pulo, vush, pop...)`) : falta('sons simples (rode criar-sons-simples.mjs)');
  const dirSons = path.join(RAIZ, 'sons');
  const meus = fs.existsSync(dirSons) ? fs.readdirSync(dirSons).filter((f) => /\.(wav|mp3|ogg|m4a|flac|aac)$/i.test(f)).length : 0;
  console.log(`  ${meus ? '✓' : '·'} ${meus} efeito(s) seu(s) em sons/${meus ? '' : ' (opcional: a lista do que juntar está em sons/LEIA-ME.md)'}`);
}
console.log(problemas ? `\n${problemas} item(ns) para resolver.` : '\nTudo pronto.');
process.exit(problemas ? 1 : 0);
