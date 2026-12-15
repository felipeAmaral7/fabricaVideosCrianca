// animacao.mjs — transforma um "filme" (lista de cenas com atores, câmera e legendas) em quadros SVG.
//
// Filme: { fps: 30, cenas: [ {
//   dur,                                  // segundos
//   fundo: (t) => svg, frente: (t) => svg // cenário atrás e objetos na frente dos atores
//   desfocarFundo: 0 | 1 | 2 | 3,         // profundidade de campo no fundo
//   camera: { de: {x, y, zoom}, para: {x, y, zoom}, ease: 'suave' | 'linear' },
//   atores: [ { ap, keys: [ {t, trans, ease, x, y, esc, expressao, bracoE, bracoD, olhar, cabecaAng, inclinacao, pulo, gota} ],
//               correr: [t0, t1, passosPorSeg], semente } ],
//   legendas: [ { t0, t1, texto, destaque } ],
// } ],
//   legendas: [ { t0, t1, texto, destaque } ]   // opcional: legendas em tempo absoluto (as da voz, de legendas.mjs)
// }
//
// Regras de movimento da referência: gesto em 4 a 6 quadros (trans padrão 0,17 s) e depois pose parada;
// piscar automático a cada 2,5 a 4 s, em 4 quadros.
import { personagem, BRACOS, TIPOS, sombraNoChao } from './personagem.mjs';
const meiaDe = (ap) => (TIPOS[ap.tipo] || TIPOS.crianca).meia;
import { n } from './base.mjs';

export const W = 1080, H = 1920;
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const EASE = {
  suave: (p) => { p = clamp(p); return p * p * (3 - 2 * p); },
  linear: clamp,
  sai: (p) => { p = clamp(p); return 1 - (1 - p) * (1 - p) * (1 - p); },    // rápido no começo, assenta no fim (gesto)
  entra: (p) => { p = clamp(p); return p * p * p; },
};
const lerp = (a, b, p) => a + (b - a) * p;

function misturar(a, b, p) {
  if (b === undefined) return a;
  if (a === undefined) return b;
  if (typeof b === 'number' && typeof a === 'number') return lerp(a, b, p);
  if (Array.isArray(b) && Array.isArray(a)) return b.map((v, i) => misturar(a[i], v, p));
  if (b && typeof b === 'object' && a && typeof a === 'object') { const o = { ...a }; for (const k in b) o[k] = misturar(a[k], b[k], p); return o; }
  return p >= 0.5 ? b : a;
}

const PADRAO = { x: 540, y: 1870, esc: 1, expressao: 'neutro', bracoE: 'baixo', bracoD: 'baixo', olhar: [0, 10], cabecaAng: 0, inclinacao: 0, pulo: 0, gota: false };

// estado de um ator no tempo t (cada key começa a transição no seu t e termina em t + trans)
export function estadoEm(keys, t) {
  let e = { ...PADRAO, bracoE: BRACOS.baixo, bracoD: BRACOS.baixo };
  for (const k0 of keys) {
    if (k0.t > t) break;
    const k = { ...k0 };
    for (const b of ['bracoE', 'bracoD']) if (typeof k[b] === 'string') k[b] = BRACOS[k[b]];
    const p = (EASE[k.ease] || EASE.sai)((t - k.t) / (k.trans ?? 0.17));
    for (const c in k) if (!['t', 'trans', 'ease'].includes(c)) e[c] = misturar(e[c], k[c], p);
  }
  return e;
}

// piscar automático: 0 (aberto) … 1 (fechado), em 4 quadros
export function piscar(t, semente = 1) {
  let inicio = 0.6 + (semente % 7) * 0.23, i = 0;
  while (inicio < t + 1) {
    const d = t - inicio;
    if (d >= 0 && d < 0.14) return 1 - Math.abs(d / 0.07 - 1);
    inicio += 2.5 + (((semente * 31 + i * 17) % 10) / 10) * 1.5; i++;
  }
  return 0;
}

// legenda no estilo da referência: 1 a 2 palavras no centro, branca com contorno escuro; destaque laranja
export function legenda(texto, destaque = false, y = 1040) {
  const fonte = `font-family="Montserrat, 'Segoe UI Black', 'Arial Black', sans-serif" font-weight="900" font-size="78" text-anchor="middle"`;
  const t = texto.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<g><text x="543" y="${y + 6}" ${fonte} fill="#1d1020" opacity=".5">${t}</text>` +
    `<text x="540" y="${y}" ${fonte} fill="none" stroke="#1d1020" stroke-width="18" stroke-linejoin="round">${t}</text>` +
    (destaque ? `<text x="540" y="${y}" ${fonte} fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round">${t}</text>` : '') +
    `<text x="540" y="${y}" ${fonte} fill="${destaque ? '#e8501a' : '#fff'}">${t}</text></g>`;
}

// um quadro do filme (f = número do quadro)
export function quadro(filme, f, opc = {}) {
  const fps = filme.fps || 30;
  const tAbs = f / fps;
  let t = tAbs, cena = null;
  for (const c of filme.cenas) { if (t < c.dur) { cena = c; break; } t -= c.dur; }
  if (!cena) { cena = filme.cenas.at(-1); t = cena.dur - 1e-3; }
  const cam = cena.camera || {};
  const de = { x: 540, y: 960, zoom: 1, ...(cam.de || {}) }, para = { ...de, ...(cam.para || {}) };
  const pc = (EASE[cam.ease] || EASE.suave)(t / cena.dur);
  const z = lerp(de.zoom, para.zoom, pc);
  // a câmera nunca mostra fora do cenário (com zoom ≥ 1, o centro fica preso dentro da tela)
  const prende = (v, meia, max) => (z >= 1 && !cam.livre ? Math.min(max - meia / z, Math.max(meia / z, v)) : v);
  const cx = prende(lerp(de.x, para.x, pc), 540, W), cy = prende(lerp(de.y, para.y, pc), 960, H);

  const atores = (cena.atores || []).map((a, i) => {
    const e = estadoEm(a.keys || [], t);
    e.piscar = piscar(t + (a.semente || i) * 0.37, a.semente || i + 1);
    if (a.correr && t >= a.correr[0] && t < a.correr[1]) {
      const fase = (t - a.correr[0]) * (a.correr[2] || 3) * Math.PI * 2;
      e.pernas = [Math.max(0, Math.sin(fase)) * 60, Math.max(0, -Math.sin(fase)) * 60];
      e.pulo = (e.pulo || 0) + Math.abs(Math.sin(fase)) * 18;
      const balanco = Math.sin(fase) * 25;
      e.bracoE = { ...BRACOS.correr, ombro: BRACOS.correr.ombro + balanco };
      e.bracoD = { ...BRACOS.correr, ombro: BRACOS.correr.ombro - balanco };
    }
    return e;
  }).map((e, i) => ({ e, ap: cena.atores[i].ap }));
  atores.sort((a, b) => a.e.y - b.e.y);
  const corpos = atores.map(({ e, ap }) => {
    const alto = (e.pulo || 0) > 2;
    const chao = alto ? `<g transform="translate(${n(e.x)},${n(e.y)}) scale(${n(e.esc * 1000) / 1000})">${sombraNoChao(meiaDe(ap), e.pulo)}</g>` : '';
    return `${chao}<g transform="translate(${n(e.x)},${n(e.y - (e.pulo || 0) * e.esc)}) scale(${n(e.esc * 1000) / 1000})">${personagem(ap, alto ? { ...e, semSombra: true } : e)}</g>`;
  }).join('');

  const fundo = cena.fundo ? cena.fundo(t) : '';
  const blur = cena.desfocarFundo ? `filter="url(#desfoque${cena.desfocarFundo})"` : '';
  const leg = opc.semLegendas ? '' : [...(cena.legendas || []).filter((l) => t >= l.t0 && t < l.t1),
    ...(filme.legendas || []).filter((l) => tAbs >= l.t0 && tAbs < l.t1)].map((l) => legenda(l.texto, l.destaque)).join('');
  return `<g transform="translate(540,960) scale(${n(z * 1000) / 1000}) translate(${n(-cx)},${n(-cy)})">` +
    `<g ${blur}>${fundo}</g>${corpos}${cena.frente ? cena.frente(t) : ''}</g>${leg}`;
}

export const somaCenas = (filme) => filme.cenas.reduce((s, c) => s + c.dur, 0);
// duração: a do filme (voz + 1 s) se existir; senão a soma das cenas. Se as cenas forem mais curtas, a última fica parada no fim.
export const totalQuadros = (filme) => Math.round((filme.duracao ?? somaCenas(filme)) * (filme.fps || 30));

/**
 * Lista todos os efeitos sonoros do filme, em segundos do vídeo:
 *   filme.sons: [{ t, som, vol }]        — tempo absoluto
 *   cena.sons:  [{ em, som, vol }]       — `em` segundos depois do começo do plano
 *   key de ator com `som: 'pulo'`        — toca quando a pose começa (e `somVol` ajusta o volume)
 * `vol` em dB (0 = padrão, -6 = mais baixo, 4 = mais alto).
 */
export function sonsDoFilme(filme) {
  const lista = (filme.sons || []).map((s) => ({ t: s.t, som: s.som, vol: s.vol || 0 }));
  let inicio = 0;
  for (const cena of filme.cenas) {
    for (const s of cena.sons || []) lista.push({ t: inicio + (s.em || 0), som: s.som, vol: s.vol || 0 });
    for (const a of cena.atores || []) for (const k of a.keys || []) if (k.som) lista.push({ t: inicio + (k.t || 0), som: k.som, vol: k.somVol || 0 });
    inicio += cena.dur;
  }
  const fim = filme.duracao ?? inicio;
  return lista.filter((s) => s.som && s.t >= 0 && s.t < fim).sort((a, b) => a.t - b.t);
}
