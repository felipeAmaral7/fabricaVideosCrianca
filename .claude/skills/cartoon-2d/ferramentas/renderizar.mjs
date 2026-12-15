// Renderiza o vídeo final e mistura a voz, a música de fundo e os efeitos sonoros.
// Rode: node .claude/skills/cartoon-2d/ferramentas/renderizar.mjs <nome>
// Leva uns 15 s de processamento por segundo de vídeo (um vídeo de 70 s ≈ 18 min): rode em segundo plano.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { run, projeto, MOTOR } from './comum.mjs';
import { mixar } from './mixar.mjs';

const slug = process.argv[2]; const P = projeto(slug);
const filme = (await import(pathToFileURL(path.join(P, 'filme.mjs')).href)).default;
const { somaCenas } = await import(pathToFileURL(path.join(MOTOR, 'animacao.mjs')).href);
const soma = somaCenas(filme);
if (filme.duracao && Math.abs(soma - filme.duracao) > 0.5)
  console.log(`⚠ Os planos somam ${soma.toFixed(1)} s e o vídeo tem ${filme.duracao} s. ${soma < filme.duracao ? 'O último plano vai ficar parado no fim.' : 'O fim dos planos vai ser cortado.'}`);
const tmp = path.join(P, '_render.mp4');
run('node', [path.join(MOTOR, 'render.mjs'), path.join(P, 'filme.mjs'), tmp]);
const com = await mixar(P, slug, tmp);
fs.rmSync(tmp, { force: true });
console.log(`\n✓ Vídeo pronto (voz${com.musica ? ', música' : ', sem música'}${com.efeitos ? ', efeitos' : ''}): meus-videos/${slug}/${slug}.mp4`);
