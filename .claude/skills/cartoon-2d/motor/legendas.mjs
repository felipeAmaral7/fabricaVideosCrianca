// legendas.mjs — legendas sincronizadas com a voz, no ritmo da referência: 1 ou 2 palavras por vez.
//
//   legendasDoProjeto(pastaDoProjeto) → [{ t0, t1, texto, destaque }]
//
// Lê assets/audio/transcript.json (tempo de cada palavra) e legendas.json do projeto:
//   { "destaques": ["saudade", "voando"], "trocas": { "Duda": "Bia" }, "palavrasPorLegenda": 2 }
// Uma legenda é destaque (laranja) quando tem uma palavra da lista de destaques.
import fs from 'node:fs';
import path from 'node:path';

const NUM = { 0: 'zero', 1: 'um', 2: 'dois', 3: 'três', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez' };
const limpa = (s) => s.toLowerCase().replace(/[.,!?;:…"]/g, '');

export function palavrasDoProjeto(P) {
  const tp = path.join(P, 'assets', 'audio', 'transcript.json');
  if (!fs.existsSync(tp)) return [];
  const d = JSON.parse(fs.readFileSync(tp, 'utf8'));
  return (Array.isArray(d) ? d : d.words).map((x) => ({ text: x.text.trim(), start: x.start, end: x.end })).filter((x) => x.text);
}

export function legendasDoProjeto(P) {
  const cfgP = path.join(P, 'legendas.json');
  const cfg = fs.existsSync(cfgP) ? JSON.parse(fs.readFileSync(cfgP, 'utf8')) : {};
  const trocas = { ...NUM, ...(cfg.trocas || {}) }, destaques = new Set((cfg.destaques || []).map(limpa));
  const max = cfg.palavrasPorLegenda || 2;
  const w = palavrasDoProjeto(P).map((x) => {
    const k = x.text.replace(/[.,!?;:…]+$/, ''), pont = x.text.slice(k.length);
    return { ...x, text: (trocas[k] ?? trocas[k.toLowerCase()] ?? k) + pont };
  });
  const grupos = []; let g = [];
  for (let i = 0; i < w.length; i++) {
    g.push(w[i]);
    const fim = /[.,!?;:…]$/.test(w[i].text), pausa = w[i + 1] && w[i + 1].start - w[i].end > 0.18;
    const longa = g.reduce((s, x) => s + x.text.length, 0) >= 12; // palavra comprida fica sozinha
    if (fim || pausa || longa || g.length >= max || i === w.length - 1) { grupos.push(g); g = []; }
  }
  return grupos.map((g, i) => {
    const prox = grupos[i + 1]?.[0].start;
    const t1 = prox !== undefined ? Math.min(prox, Math.max(g.at(-1).end + 0.25, g[0].start + 0.35)) : g.at(-1).end + 0.6;
    return { t0: g[0].start, t1, texto: g.map((x) => x.text).join(' '), destaque: g.some((x) => destaques.has(limpa(x.text))) };
  });
}
