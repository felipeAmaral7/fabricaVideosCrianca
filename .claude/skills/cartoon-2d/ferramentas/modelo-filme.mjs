// Filme do vídeo "__NOME__". Duração total: __TOTAL__ s (voz __VOZ__ s + 1 s de respiro no fim).
// Guia: .claude/skills/cartoon-2d/references/motor.md · tempos das palavras: PALAVRAS.txt
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELENCO } from '__MOTOR__/personagem.mjs';
import * as C from '__MOTOR__/cenario.mjs';
import { legendasDoProjeto } from '__MOTOR__/legendas.mjs';

const P = path.dirname(fileURLToPath(import.meta.url));
export const TOTAL = __TOTAL__;

// Personagens deste vídeo (copie de ELENCO e mude o que quiser: pele, cabelo, roupa, acessórios)
const protagonista = { ...ELENCO.menino };

// Planos: cada um começa numa palavra da voz (veja PALAVRAS.txt). A soma das durações deve dar TOTAL.
const cenas = [
  {
    dur: TOTAL,
    fundo: (t) => C.ruaCasinhas(t),
    camera: { de: { zoom: 1 }, para: { zoom: 1.06 } },
    atores: [{ ap: protagonista, keys: [{ t: 0, x: 540, y: 1870, esc: 1, expressao: 'neutro' }] }],
  },
];

// Capa (opcional): quem aparece na thumb. Sem isto, vai o personagem que fica mais tempo em cena.
// export const capa = { ap: protagonista, expressao: 'surpreso', bracoE: 'abertos', bracoD: 'abertos' };

export default { fps: 30, duracao: TOTAL, cenas, legendas: legendasDoProjeto(P) };
