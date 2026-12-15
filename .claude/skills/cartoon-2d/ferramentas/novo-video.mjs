// Cria um projeto de vídeo a partir da voz e da música de fundo da pessoa.
// Rode: node .claude/skills/cartoon-2d/ferramentas/novo-video.mjs <nome> <caminho-da-voz> [caminho-da-musica] [--pausas-originais]
//
// Cria meus-videos/<nome>/ com:
//   assets/audio/voz-original.wav, voz.wav (pausas longas encurtadas), musica.wav
//   assets/audio/transcript.json e PALAVRAS.txt (tempo de cada palavra)
//   filme.mjs (onde os planos são escritos), legendas.json (palavras em destaque)
import fs from 'node:fs';
import path from 'node:path';
import { run, RAIZ, SKILL, duracaoAudio } from './comum.mjs';
import { guardarMusica } from './mixar.mjs';
import { encurtarPausas } from './pausas.mjs';
import { transcrever } from './transcrever.mjs';

const args = process.argv.slice(2);
const [slug, audio, musica] = args.filter((a) => !a.startsWith('--'));
if (!slug || !audio) { console.error('Uso: node .claude/skills/cartoon-2d/ferramentas/novo-video.mjs <nome> <voz> [musica]'); process.exit(1); }
if (!/^[a-z0-9-]+$/.test(slug)) { console.error('Use só letras minúsculas, números e hífen no nome.'); process.exit(1); }
if (!fs.existsSync(audio)) { console.error(`Não achei a voz: ${audio}`); process.exit(1); }
if (musica && !fs.existsSync(musica)) { console.error(`Não achei a música: ${musica}`); process.exit(1); }
const P = path.join(RAIZ, 'meus-videos', slug);
if (fs.existsSync(P)) { console.error(`meus-videos/${slug} já existe.`); process.exit(1); }
const A = path.join(P, 'assets', 'audio');
fs.mkdirSync(A, { recursive: true });

const vozOriginal = path.join(A, 'voz-original.wav');
run('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', audio, '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', vozOriginal]);
let pausas = null;
if (args.includes('--pausas-originais')) fs.copyFileSync(vozOriginal, path.join(A, 'voz.wav'));
else pausas = encurtarPausas(vozOriginal, path.join(A, 'voz.wav'));
const voz = duracaoAudio(path.join(A, 'voz.wav'));
const total = Math.round((voz + 1.0) * 10) / 10; // 1 s de respiro depois da última frase
const musicaS = musica ? guardarMusica(P, musica) : 0;

// filme.mjs a partir do modelo
const motorRel = path.relative(P, path.join(SKILL, 'motor')).replace(/\\/g, '/');
const modelo = fs.readFileSync(path.join(SKILL, 'ferramentas', 'modelo-filme.mjs'), 'utf8')
  .replaceAll('__MOTOR__', motorRel).replaceAll('__TOTAL__', String(total)).replaceAll('__VOZ__', voz.toFixed(2)).replaceAll('__NOME__', slug);
fs.writeFileSync(path.join(P, 'filme.mjs'), modelo);
fs.writeFileSync(path.join(P, 'legendas.json'), JSON.stringify({ destaques: [], trocas: {}, palavrasPorLegenda: 2 }, null, 2) + '\n');

console.log('… transcrevendo a voz em português');
const palavras = transcrever(P);

if (pausas) console.log(`\nPausas: ${pausas.cortes} encurtadas · voz ${pausas.antes.toFixed(1)} s → ${voz.toFixed(1)} s` + (palavras ? ` · ${(palavras / voz).toFixed(2)} palavras por segundo` : ''));
if (voz < 60) console.log(`\n⚠ A voz tem ${voz.toFixed(1)} s, menos de 1 minuto. O vídeo vai ficar curto demais para o TikTok.`);
if (voz > 80) console.log(`\n⚠ A voz tem ${voz.toFixed(1)} s, mais de 80 s.`);
if (!musica) console.log('\n⚠ Sem música de fundo. Para colocar depois: node .claude/skills/cartoon-2d/ferramentas/mixar.mjs <nome> <musica>');
else if (musicaS < total - 1) console.log(`\n⚠ A música tem ${musicaS.toFixed(1)} s e o vídeo ${total} s: ela vai recomeçar do início para cobrir o vídeo todo.`);
console.log(`\nProjeto: meus-videos/${slug}\nVoz: ${voz.toFixed(1)} s · vídeo: ${total} s${palavras ? ` · ${palavras} palavras (PALAVRAS.txt)` : ' · SEM transcrição'}${musica ? ` · música: ${musicaS.toFixed(1)} s` : ''}`);
