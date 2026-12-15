# Motor: como escrever o `filme.mjs`

Tudo é desenhado em SVG pelo código de `motor/` e fotografado pelo Edge/Chrome. Um projeto (`meus-videos/<nome>/filme.mjs`) exporta:

```js
export default { fps: 30, duracao: TOTAL, cenas: [...], legendas: legendasDoProjeto(P) };
```

A tela tem 1080×1920. y cresce para baixo. Os pés do personagem ficam no ponto (x, y) e `esc: 1` dá uma criança de ~830 px de altura (corpo inteiro na tela).

## Cena (plano)

```js
{
  dur: 4.2,                                  // segundos; comece cada plano numa palavra de PALAVRAS.txt
  fundo: (t) => C.ruaCasinhas(t),            // cenário (t = segundos dentro do plano)
  desfocarFundo: 2,                          // 1 a 3: profundidade de campo (use nos closes)
  frente: (t) => C.varalDesfocado(-60),      // objetos na frente dos atores
  camera: { de: { x: 540, y: 960, zoom: 1 }, para: { zoom: 1.08 }, ease: 'suave' },  // a câmera quase sempre se move devagar
  atores: [ { ap: protagonista, semente: 3, correr: [0, 1.8, 3.2], keys: [ ... ] } ],
  legendas: [],                              // só para textos extras; as da voz vêm de legendas.json
}
```

## Ator

`ap` é a aparência (copie de `ELENCO` e mude): `tipo` ('crianca' | 'adulto' | 'idoso'), `pele`, `cabelo: { tipo, cor }` (crespo, puffs, coque, grisalho, liso, tranças, careca), `roupa: { cima, baixo, estampa, cores: { cima, baixo, calcado }, cinto, mangas }` (cima: camiseta, regata, vestido; baixo: shorts, saia, calca, nada; estampa: bolinhas, flores, listras), `calcado` (chinelo, tenis, sapato), `acessorios` (oculos, brincos, lenco, bone), `coresAcessorios`, `adesivo: true` (borda creme, como em "planeta-deve").

`keys` são poses no tempo. Cada key começa no seu `t` e chega à pose em `trans` segundos (padrão 0,17 s = 5 quadros, como na referência). Campos:

| Campo | Valores |
| --- | --- |
| `x`, `y`, `esc` | posição dos pés e tamanho. Para alguém vir do fundo: `esc` 0,1 → 1 e `y` 780 → 1870 com `trans` longo e `ease: 'entra'` |
| `expressao` | neutro, sorriso, feliz, rindo, desconfiado, surpreso, bravo, triste, grito, assustado, sonolento, emocionado |
| `bracoE`, `bracoD` | baixo, solto, abertos, cintura, apontar, acenar, cabeca, peito, boca, correr, segurar, alto (ou `{ ombro, cotovelo, mao, frente }`) |
| `olhar` | `[x, y]` deslocamento da íris (padrão `[0, 10]`; `[14, 10]` olha para a direita) |
| `cabecaAng`, `inclinacao` | graus (cabeça e corpo todo) |
| `pulo` | sobe o personagem (voar, pular) |
| `gota` | gota de suor (nervoso) |

**Cabelo que cresce e lágrimas** (campos de `keys`, animáveis): `comp` é o comprimento do cabelo `rabo` (rabo de cavalo que desce pelas costas e arrasta no chão; px do corpo, 0 a 1500; `cabelo.lado` 1 ou -1 escolhe o lado) e das `tranças` (unidades da cabeça, 100 a 600). `fio` (0 a 1) faz nascer um único fio cacheado numa cabeça `careca`. `lagrimas` (0 a 1) escorre lágrimas (use com `emocionado`). Comece com o valor na key `t: 0` para a transição ficar suave. `roupa.gravata: "#cor"` desenha uma gravata.

`correr: [t0, t1, passosPorSegundo]` liga pernas e braços de corrida nesse trecho. O piscar é automático (`semente` muda o ritmo).

Close no rosto: `x: 540, y: 2010, esc: 2.05` com `desfocarFundo: 2`. Plano médio: `esc` 1,2 a 1,4 com `y` 2100 a 2300.

## Cenários prontos (`cenario.mjs`, importado como `C`)

- `C.ruaCasinhas(t, { fugaX, fugaY })`: rua de casinhas coloridas com mar no fim, de dia.
- `C.cozinha(t)` + `C.mesaComToalha(y, x0, x1)` em `frente`: cozinha de azulejo com toalha florida.
- `C.porDoSol(t)` + `C.pier(y)`: mar no pôr do sol, para o fecho emotivo (contraluz).
- Efeitos: `C.brilhoSol(x, y, r, cor)`, `C.raiosDeLuz(x, y, ang, qtd, cor, forca)`, `C.nuvem(x, y, esc)`, `C.varalDesfocado(y)`, `C.grao(forca)`.

**Cenário novo:** escreva no próprio `filme.mjs` uma função `(t) => svg` seguindo `references/estilo.md` (sem contorno escuro no cenário, cores chapadas com degradê suave, muitos detalhes, profundidade). Use `pattern` para azulejo, toalha, piso. Se o cenário ficar bom e servir para outros vídeos, mova para `motor/cenario.mjs`.

## Efeitos sonoros

Os sons tocam junto das ações, como na referência (lá, uns 20 a 30 por minuto: um a cada 2 ou 3 segundos). Três jeitos de marcar, todos no `filme.mjs`:

```js
// 1. Na pose do ator: toca quando a pose começa (o jeito mais comum)
keys: [ { t: 0, pulo: 0 }, { t: 1.2, pulo: 500, som: 'voo' }, { t: 2.4, pulo: 0, som: 'tum', somVol: -3 } ]
// 2. No plano: `em` segundos depois do começo do plano
{ dur: 3, fundo: ..., sons: [ { em: 0.4, som: 'palmas' }, { em: 2.1, som: 'risada-crianca', vol: -4 } ] }
// 3. No filme, em segundos do vídeo
export default { ..., sons: [ { t: 12.3, som: 'plim' } ] }
```

`vol` / `somVol` em dB (0 = padrão; -4 mais baixo; 3 mais alto).

**De onde vem cada som** (`ferramentas/efeitos.mjs`):
1. `sons/<nome>.mp3|wav|...` na raiz da fábrica: a pasta da pessoa (lista sugerida em `sons/LEIA-ME.md`). `latido-1`, `latido-2`... se revezam.
2. `sons-simples/<nome>.wav` da skill, criados pelo ffmpeg (`criar-sons-simples.mjs`): `pulo` (boing), `sobe`, `desce`, `vush` (passar voando), `vupt` (vush curto), `pop` (aparecer), `plim` (brilho, mágica), `tum` (queda, pouso), `tic` (passo, toque), `tcham` (revelação).
3. Não achou: o vídeo sai sem aquele som, e a mistura avisa.

Regras: o som começa **no quadro da ação** (o pé sai do chão, a mão bate, a porta abre), não na palavra. Não ponha dois sons no mesmo instante nem sons em cima de toda palavra: no fecho emotivo, quase nenhum. Antes do render, `node .claude/skills/cartoon-2d/ferramentas/efeitos.mjs <nome>` mostra a lista e o que falta.

## Legendas

As legendas da voz saem sozinhas de `assets/audio/transcript.json`, de 1 ou 2 palavras por vez. Em `legendas.json`:

```json
{ "destaques": ["saudade", "voando"], "trocas": { "Bia": "Bia" }, "palavrasPorLegenda": 2 }
```

`destaques`: palavras que deixam a legenda laranja (as palavras-chave da história, umas 8 a 15 por vídeo). `trocas`: corrige o que a transcrição escreveu errado.

## Exemplo

`exemplos/filme-teste.mjs`: 4 planos (corrida até a câmera, close com troca de expressão, cozinha, pôr do sol no píer).
