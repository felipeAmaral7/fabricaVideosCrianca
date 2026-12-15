// Encurta as pausas longas da voz: todo silêncio maior que MAX vira MAX (metade antes, metade depois).
// A fala não muda de velocidade nem de tom; só some o "vazio" entre as frases.
// Usado por ferramentas/novo-video.mjs. Para testar num arquivo: node .claude/skills/cartoon-2d/ferramentas/pausas.mjs <entrada.wav> <saida.wav> [max-em-segundos]
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run, duracaoAudio } from './comum.mjs';

export const MAX_PAUSA = 0.22; // segundos

export function encurtarPausas(entrada, saida, max = MAX_PAUSA) {
  // O limite do que é silêncio acompanha o volume da gravação (voz de IA ou de celular).
  const vd = run('ffmpeg', ['-nostdin', '-v', 'info', '-i', entrada, '-af', 'volumedetect', '-f', 'null', '-'], { quiet: true });
  const media = parseFloat((vd.stderr.match(/mean_volume:\s*(-?[\d.]+)/) || [])[1] ?? '-25');
  const limiar = Math.max(-55, Math.min(-30, media - 18));
  const sd = run('ffmpeg', ['-nostdin', '-v', 'info', '-i', entrada, '-af', `silencedetect=n=${limiar.toFixed(1)}dB:d=${max}`, '-f', 'null', '-'], { quiet: true });
  const ini = [...sd.stderr.matchAll(/silence_start:\s*(-?[\d.]+)/g)].map((m) => Math.max(0, parseFloat(m[1])));
  const fim = [...sd.stderr.matchAll(/silence_end:\s*([\d.]+)/g)].map((m) => parseFloat(m[1]));
  const antes = duracaoAudio(entrada);
  const cortes = [];
  for (let i = 0; i < ini.length; i++) {
    const a = ini[i], b = fim[i] ?? antes; // silêncio que vai até o fim do arquivo não tem silence_end
    if (b - a <= max) continue;
    const ca = i === 0 && a === 0 ? 0 : a + max / 2; // silêncio no começo: corta tudo
    const cb = b >= antes - 0.01 ? antes : b - max / 2; // silêncio no fim: corta tudo
    if (cb - ca > 0.02) cortes.push([ca, cb]);
  }
  if (!cortes.length) {
    run('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', entrada, '-c', 'copy', saida]);
    return { antes, depois: antes, cortes: 0, limiar };
  }
  const expr = cortes.map(([a, b]) => `between(t,${a.toFixed(3)},${b.toFixed(3)})`).join('+');
  run('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', entrada, '-af', `aselect='not(${expr})',asetpts=N/SR/TB`, '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', saida]);
  return { antes, depois: duracaoAudio(saida), cortes: cortes.length, limiar };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [entrada, saida, max] = process.argv.slice(2);
  if (!entrada || !saida) { console.error('Uso: node .claude/skills/cartoon-2d/ferramentas/pausas.mjs <entrada.wav> <saida.wav> [max-em-segundos]'); process.exit(1); }
  const r = encurtarPausas(entrada, saida, max ? parseFloat(max) : MAX_PAUSA);
  console.log(`${r.antes.toFixed(1)} s → ${r.depois.toFixed(1)} s (${r.cortes} pausas encurtadas, silêncio abaixo de ${r.limiar.toFixed(0)} dB)`);
}
