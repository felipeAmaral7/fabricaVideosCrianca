// base.mjs — peças comuns do estilo "cartoon 2D com contorno".
export const CONTORNO = '#2a1629';
export const L = 8; // espessura do contorno principal

export const escurecer = (hex, f) => '#' + hex.slice(1).match(/../g)
  .map((c) => Math.max(0, Math.min(255, Math.round(parseInt(c, 16) * (1 - f)))).toString(16).padStart(2, '0')).join('');
export const clarear = (hex, f) => '#' + hex.slice(1).match(/../g)
  .map((c) => { const v = parseInt(c, 16); return Math.round(v + (255 - v) * f).toString(16).padStart(2, '0'); }).join('');

// id estável a partir do conteúdo: definições iguais podem se repetir sem conflito
export function idDe(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 'k' + h.toString(36); }

export const n = (v) => +v.toFixed(1);

// tubo com contorno (braço, perna): o mesmo caminho duas vezes
export function tubo(d, cor, w, lw = L) {
  return `<path d="${d}" fill="none" stroke="${CONTORNO}" stroke-width="${w + 2 * lw}" stroke-linecap="round" stroke-linejoin="round"/>` +
         `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
export const forma = (d, cor, lw = L) => `<path d="${d}" fill="${cor}" stroke="${CONTORNO}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const linha = (d, lw = 5, cor = CONTORNO) => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round"/>`;

// peça com sombra chapada presa dentro dela (roupa): forma, sombra recortada e contorno por cima
export function pecaComSombra(d, cor, sombraD, f = 0.18, corBase = cor) {
  const id = idDe('c' + d);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cor}"/>` +
    (sombraD ? `<path clip-path="url(#${id})" d="${sombraD}" fill="${corBase.startsWith('#') ? escurecer(corBase, f) : '#000'}"${cor === corBase ? '' : ' opacity=".22"'}/>` : '') +
    `<path d="${d}" fill="none" stroke="${CONTORNO}" stroke-width="${L}" stroke-linejoin="round"/>`;
}

// círculo de borda ondulada (coque, nuvem, copa de árvore)
export function circuloOndulado(cx, cy, r, ondas = 9, fundo = 0.16) {
  let d = '';
  for (let i = 0; i <= ondas; i++) {
    const a = (i / ondas) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    d += i === 0 ? `M${n(x)},${n(y)} ` : `A${n(r * (0.35 + fundo))},${n(r * (0.35 + fundo))} 0 0 1 ${n(x)},${n(y)} `;
  }
  return d + 'Z';
}

// definições comuns (repetir no começo de cada SVG)
export const DEFS = `<defs>
  <radialGradient id="iris" cx="50%" cy="65%" r="60%"><stop offset="0" stop-color="#8a5228"/><stop offset="1" stop-color="#4a250f"/></radialGradient>
  <filter id="blush" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="adesivo" x="-10%" y="-10%" width="120%" height="120%">
    <feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d"/><feFlood flood-color="#f3e6c8"/><feComposite in2="d" operator="in" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="desfoque1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="desfoque2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="desfoque3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="brilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="grao" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .25  0 0 0 .5 0"/>
    <feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>`;
