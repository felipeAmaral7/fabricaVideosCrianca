// Cria os efeitos sonoros simples (boing, vush, pop, plim...) só com o ffmpeg, sem baixar nada.
// Rode: node .claude/skills/cartoon-2d/ferramentas/criar-sons-simples.mjs
// Eles ficam em .claude/skills/cartoon-2d/sons-simples/ e só são usados quando a pasta sons/ da pessoa não tem o som.
import fs from 'node:fs';
import path from 'node:path';
import { run, SKILL } from './comum.mjs';

const DIR = path.join(SKILL, 'sons-simples');
fs.mkdirSync(DIR, { recursive: true });

// varredura de frequência de f0 a f1 em d segundos (fase integrada, sem estalo)
const varre = (f0, f1, d) => `sin(2*PI*(${f0}*t+(${f1 - f0})*t*t/(2*${d})))`;
const tom = (expr, d, env) => ['-f', 'lavfi', '-i', `aevalsrc=exprs='(${expr})*(${env})':s=48000:d=${d}`];
const ruido = (d, cor = 'pink') => ['-f', 'lavfi', '-i', `anoisesrc=d=${d}:c=${cor}:r=48000:a=0.8`];

const SONS = {
  // pulo de desenho: sobe com tremidinho
  pulo: { args: tom(`${varre(160, 620, 0.38)}*(1+0.25*sin(2*PI*22*t))`, 0.38, 'exp(-3*t)'), af: 'lowpass=f=5000' },
  // subir / sair voando: sobe mais longo
  sobe: { args: tom(varre(300, 1300, 0.6), 0.6, 'sin(PI*t/0.6)'), af: 'lowpass=f=6000' },
  // cair / afundar: desce
  desce: { args: tom(varre(1100, 220, 0.6), 0.6, 'sin(PI*t/0.6)'), af: 'lowpass=f=6000' },
  // vento de passar rápido (voo, corrida, troca de lugar)
  vush: { args: ruido(0.7), af: "highpass=f=500,lowpass=f=3500,volume='pow(sin(PI*t/0.7),3)':eval=frame,volume=3" },
  // vush curto
  vupt: { args: ruido(0.32), af: "highpass=f=900,lowpass=f=5000,volume='pow(sin(PI*t/0.32),2)':eval=frame,volume=2.5" },
  // aparecer, estourar, ideia
  pop: { args: tom(varre(1000, 260, 0.09), 0.09, 'exp(-30*t)'), af: 'lowpass=f=4000' },
  // brilho, mágica, coisa bonita
  plim: { args: tom('0.5*sin(2*PI*1568*t)+0.4*sin(2*PI*2349*t)+0.25*sin(2*PI*3136*t)', 0.9, 'exp(-5*t)'), af: 'aecho=0.8:0.6:90:0.3' },
  // batida, queda, pouso
  tum: { args: tom(`${varre(150, 45, 0.3)}`, 0.3, 'exp(-11*t)'), af: 'lowpass=f=900,volume=1.6' },
  // passo, toque leve, piscadinha
  tic: { args: tom('sin(2*PI*1800*t)', 0.04, 'exp(-120*t)'), af: 'highpass=f=600' },
  // susto, revelação (sobe e para)
  tcham: { args: tom('0.5*sin(2*PI*523*t)+0.4*sin(2*PI*659*t)+0.35*sin(2*PI*784*t)', 0.8, 'min(1,40*t)*exp(-3.5*t)'), af: 'aecho=0.8:0.5:60:0.25' },
};

for (const [nome, s] of Object.entries(SONS)) {
  run('ffmpeg', ['-nostdin', '-y', '-v', 'error', ...s.args, '-af', `${s.af},alimiter=limit=0.7,aformat=channel_layouts=stereo`, '-ar', '48000', '-c:a', 'pcm_s16le', path.join(DIR, `${nome}.wav`)]);
}
console.log(`Pronto: ${Object.keys(SONS).length} sons simples em .claude/skills/cartoon-2d/sons-simples/ (${Object.keys(SONS).join(', ')})`);
