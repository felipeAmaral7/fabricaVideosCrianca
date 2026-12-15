// Monta a faixa de efeitos sonoros do vídeo a partir dos `sons` do filme.mjs.
// Rode para conferir quais sons existem: node .claude/skills/cartoon-2d/ferramentas/efeitos.mjs <nome>
// A mistura (mixar.mjs) chama montarEfeitos sozinha.
//
// Onde procura cada som (ex.: 'latido'):
//   1. sons/latido.wav (ou .mp3, .ogg, .m4a, .flac) na pasta sons/ da fábrica, que é da pessoa.
//      Se houver variações (latido-1.mp3, latido-2.mp3...), elas se revezam.
//   2. .claude/skills/cartoon-2d/sons-simples/latido.wav (os sons que o ffmpeg cria: pulo, vush, pop...).
//   Se não achar, avisa e segue sem aquele som.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { run, projeto, RAIZ, SKILL, MOTOR } from './comum.mjs';

export const PASTA_SONS = path.join(RAIZ, 'sons');
const SIMPLES = path.join(SKILL, 'sons-simples');
const EXT = ['.wav', '.mp3', '.ogg', '.m4a', '.flac', '.aac'];
const PICO = -6; // todo efeito é nivelado para este pico (dB) antes do volume da mistura

function variacoes(dir, som) {
  if (!fs.existsSync(dir)) return [];
  const base = som.toLowerCase();
  return fs.readdirSync(dir).filter((f) => {
    const e = path.extname(f).toLowerCase(); if (!EXT.includes(e)) return false;
    const n = path.basename(f, path.extname(f)).toLowerCase();
    return n === base || new RegExp(`^${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[-_ ]?\\d+$`).test(n);
  }).sort().map((f) => path.join(dir, f));
}

/** Acha o arquivo de cada efeito. `vez` reveza entre as variações. */
export function acharSom(som, vez = 0) {
  const meus = variacoes(PASTA_SONS, som);
  if (meus.length) return { arquivo: meus[vez % meus.length], deQuem: 'seu' };
  const simples = variacoes(SIMPLES, som);
  if (simples.length) return { arquivo: simples[vez % simples.length], deQuem: 'simples' };
  return null;
}

const picoDe = (arq) => {
  const r = run('ffmpeg', ['-nostdin', '-i', arq, '-af', 'volumedetect', '-f', 'null', '-'], { quiet: true, allowFail: true });
  const m = /max_volume: (-?[\d.]+) dB/.exec(r.stderr || ''); return m ? parseFloat(m[1]) : 0;
};

/** Lê os sons do filme e escreve assets/audio/efeitos.wav. Devolve o resumo (ou null se o filme não tem sons). */
export async function montarEfeitos(P, total) {
  const filme = (await import(pathToFileURL(path.join(P, 'filme.mjs')).href + `?v=${Date.now()}`)).default;
  const { sonsDoFilme } = await import(pathToFileURL(path.join(MOTOR, 'animacao.mjs')).href);
  const saida = path.join(P, 'assets', 'audio', 'efeitos.wav');
  fs.rmSync(saida, { force: true });
  const sons = sonsDoFilme(filme).filter((s) => s.t < total);
  if (!sons.length) return null;
  const vezes = {}, faltando = new Set(), usados = [];
  for (const s of sons) {
    const v = vezes[s.som] = (vezes[s.som] ?? -1) + 1;
    const achado = acharSom(s.som, v);
    if (!achado) { faltando.add(s.som); continue; }
    usados.push({ ...s, ...achado });
  }
  if (usados.length) {
    const arquivos = [...new Set(usados.map((u) => u.arquivo))];
    const ganho = Object.fromEntries(arquivos.map((a) => [a, PICO - picoDe(a)]));
    const args = ['-nostdin', '-y', '-v', 'error'];
    for (const a of arquivos) args.push('-i', a);
    // cada uso vira um ramo: o arquivo copiado (asplit), atrasado até o seu momento e no volume certo
    const usos = arquivos.map((a) => usados.filter((u) => u.arquivo === a));
    const partes = []; const ramos = [];
    usos.forEach((lista, i) => {
      const nomes = lista.map((_, k) => `s${i}_${k}`);
      partes.push(`[${i}:a]aresample=48000,aformat=channel_layouts=stereo${lista.length > 1 ? `,asplit=${lista.length}` : ''}${nomes.map((n) => `[${n}r]`).join('')}`);
      lista.forEach((u, k) => {
        const ms = Math.round(u.t * 1000);
        partes.push(`[${nomes[k]}r]volume=${(ganho[u.arquivo] + u.vol).toFixed(1)}dB,adelay=${ms}|${ms}[${nomes[k]}]`);
        ramos.push(`[${nomes[k]}]`);
      });
    });
    partes.push(`${ramos.join('')}amix=inputs=${ramos.length}:normalize=0:dropout_transition=0,apad=whole_dur=${total},atrim=0:${total}[a]`);
    run('ffmpeg', [...args, '-filter_complex', partes.join(';'), '-map', '[a]', '-ar', '48000', '-c:a', 'pcm_s16le', '-t', String(total), saida]);
  }
  return { total: sons.length, usados, faltando: [...faltando] };
}

export function contarResumo(r) {
  if (!r) return 'Sem efeitos sonoros (o filme.mjs não tem `sons`).';
  const seus = r.usados.filter((u) => u.deQuem === 'seu').length, simples = r.usados.length - seus;
  let txt = `Efeitos sonoros: ${r.usados.length} de ${r.total} (${seus} da sua pasta sons/, ${simples} simples).`;
  if (r.faltando.length) txt += `\n⚠ Sem arquivo para: ${r.faltando.join(', ')}. Coloque em sons/ (ex.: sons/${r.faltando[0]}.mp3) e rode mixar.mjs de novo.`;
  return txt;
}

// Uso direto: mostra o que vai tocar e o que falta, sem mexer no vídeo
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const slug = process.argv[2]; const P = projeto(slug);
  const filme = (await import(pathToFileURL(path.join(P, 'filme.mjs')).href)).default;
  const { sonsDoFilme } = await import(pathToFileURL(path.join(MOTOR, 'animacao.mjs')).href);
  const vezes = {};
  for (const s of sonsDoFilme(filme)) {
    const v = vezes[s.som] = (vezes[s.som] ?? -1) + 1; const a = acharSom(s.som, v);
    console.log(`${s.t.toFixed(2).padStart(6)} s  ${s.som.padEnd(14)} ${a ? `${a.deQuem === 'seu' ? 'sons/' : 'simples: '}${path.basename(a.arquivo)}` : '⚠ FALTA'}${s.vol ? `  (${s.vol > 0 ? '+' : ''}${s.vol} dB)` : ''}`);
  }
}
