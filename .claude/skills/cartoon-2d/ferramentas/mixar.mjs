// Mistura a voz, a música de fundo e os efeitos sonoros no vídeo pronto, sem renderizar a imagem de novo.
// Rode: node .claude/skills/cartoon-2d/ferramentas/mixar.mjs <nome> [arquivo-da-musica] [--volume=<dB>] [--efeitos=<dB>]
//   arquivo-da-musica: troca (ou coloca) a música do projeto.
//   --volume: ajusta a música em relação ao padrão. Ex.: --volume=3 (mais alta), --volume=-4 (mais baixa). Fica salvo.
//   --efeitos: o mesmo para os efeitos sonoros. Ex.: --efeitos=-4. Fica salvo.
//   Os efeitos vêm dos `sons` do filme.mjs (veja efeitos.mjs): mudou os sons, rode esta mistura de novo.
// A renderização (ferramentas/renderizar.mjs) já chama esta mistura no fim.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run, projeto, duracaoAudio } from './comum.mjs';
import { montarEfeitos, contarResumo } from './efeitos.mjs';

const MUSICA_PADRAO = -27; // LUFS da música sozinha; a voz fica em -15
const EFEITOS_PADRAO = -7; // dB sobre o pico de -6 de cada efeito: ficam abaixo da voz, mas claros

/** Copia e converte a música para o projeto. */
export function guardarMusica(P, arquivo) {
  if (!fs.existsSync(arquivo)) { console.error(`Não achei a música: ${arquivo}`); process.exit(1); }
  const dir = path.join(P, 'assets', 'audio'); fs.mkdirSync(dir, { recursive: true });
  run('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', arquivo, '-vn', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', path.join(dir, 'musica.wav')]);
  return duracaoAudio(path.join(dir, 'musica.wav'));
}

/** Junta o vídeo (só a imagem) de `videoIn` com a voz nivelada, a música abaixada sob a voz e os efeitos sonoros. */
export async function mixar(P, slug, videoIn) {
  const dir = path.join(P, 'assets', 'audio');
  const voz = path.join(dir, 'voz.wav'), musica = path.join(dir, 'musica.wav'), cfgP = path.join(dir, 'musica.json');
  const cfg = fs.existsSync(cfgP) ? JSON.parse(fs.readFileSync(cfgP, 'utf8')) : { volume: 0 };
  const total = duracaoAudio(videoIn);
  const ef = await montarEfeitos(P, total);
  console.log(contarResumo(ef));
  const efeitos = path.join(dir, 'efeitos.wav'); const temEf = fs.existsSync(efeitos);
  const fim = path.join(P, `${slug}.mp4`), tmp = path.join(P, '_mix.mp4');
  const args = ['-nostdin', '-y', '-v', 'error', '-i', videoIn, '-i', voz];
  let filtro;
  if (fs.existsSync(musica)) {
    const alvo = MUSICA_PADRAO + (cfg.volume || 0);
    const saida = Math.max(0, total - 1.0).toFixed(2); // a música some no respiro de 1 s do fim
    args.push('-stream_loop', '-1', '-i', musica);
    if (temEf) args.push('-i', efeitos);
    filtro = [
      `[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000,apad,atrim=0:${total},asplit=2[voz][chave]`,
      `[2:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${total},loudnorm=I=${alvo}:TP=-6:LRA=11,aresample=48000,afade=t=in:d=0.3,afade=t=out:st=${saida}:d=1.0[mus]`,
      `[mus][chave]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=500:makeup=1[musbaixa]`,
      ...(temEf ? [`[3:a]volume=${EFEITOS_PADRAO + (cfg.efeitos || 0)}dB[ef]`] : []),
      `[voz][musbaixa]${temEf ? '[ef]' : ''}amix=inputs=${temEf ? 3 : 2}:normalize=0:duration=first,alimiter=limit=0.89:level=false[a]`,
    ].join(';');
  } else {
    if (temEf) args.push('-i', efeitos);
    filtro = `[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000,apad,atrim=0:${total}${temEf ? `[voz];[2:a]volume=${EFEITOS_PADRAO + (cfg.efeitos || 0)}dB[ef];[voz][ef]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89:level=false` : ''}[a]`;
  }
  run('ffmpeg', [...args, '-filter_complex', filtro, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', String(total), tmp]);
  fs.renameSync(tmp, fim);
  return { musica: fs.existsSync(musica), efeitos: temEf };
}

// Uso direto pela linha de comando
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const slug = args.find((a) => !a.startsWith('--')); const P = projeto(slug);
  const arquivo = args.filter((a) => !a.startsWith('--'))[1];
  const vol = args.find((a) => a.startsWith('--volume='));
  const vEf = args.find((a) => a.startsWith('--efeitos='));
  const video = path.join(P, `${slug}.mp4`);
  if (!fs.existsSync(video)) { console.error('Renderize o vídeo antes (node .claude/skills/cartoon-2d/ferramentas/renderizar.mjs <nome>).'); process.exit(1); }
  if (arquivo) console.log(`Música: ${guardarMusica(P, arquivo).toFixed(1)} s`);
  const cfgP = path.join(P, 'assets', 'audio', 'musica.json');
  const cfg = fs.existsSync(cfgP) ? JSON.parse(fs.readFileSync(cfgP, 'utf8')) : {};
  if (vol) cfg.volume = parseFloat(vol.split('=')[1]);
  if (vEf) cfg.efeitos = parseFloat(vEf.split('=')[1]);
  if (vol || vEf) fs.writeFileSync(cfgP, JSON.stringify(cfg) + '\n');
  const base = path.join(P, '_base.mp4'); fs.copyFileSync(video, base);
  try { const com = await mixar(P, slug, base); console.log(`\n✓ Áudio misturado: voz${com.musica ? ', música' : ''}${com.efeitos ? ', efeitos' : ''}: meus-videos/${slug}/${slug}.mp4`); }
  finally { fs.rmSync(base, { force: true }); }
}
