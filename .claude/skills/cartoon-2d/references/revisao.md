# Revisão

Faça antes de renderizar e depois do render. Compare sempre com `referencia/frames/`.

## Como olhar

- Antes do render: `node .claude/skills/cartoon-2d/ferramentas/folha.mjs <nome> 1,3,5,...` (até 8 instantes por folha; pelo menos 2 por plano). Abra `meus-videos/<nome>/folha.png` com Read.
- Depois do render: `folha.mjs <nome>` mostra 1 quadro por segundo do vídeo pronto.
- Movimento: `node ferramentas/tira-movimento.mjs "<video>" <segundo> <passo> <saida.jpg>` (na raiz da fábrica).

## O que procurar

| Problema | Correção |
| --- | --- |
| Cena vazia | Mais objetos: quadros, plantas, varal, bandeirinhas, gente ao fundo, objeto desfocado na frente |
| Personagem pequeno demais | Na referência o personagem ocupa muito da tela: use `esc` 1 ou mais, e closes |
| Rosto atrás da legenda | A legenda fica em y ≈ 1040: mova o personagem ou a câmera para o rosto ficar acima ou abaixo |
| Personagem cortado na borda | Mude `x` ou recue a câmera (`zoom` menor) |
| Gesto lento ou mole | `trans` de 0,13 a 0,2 s; depois a pose fica parada |
| Tudo parado | A câmera quase sempre anda: zoom de 1 para 1,05 a 1,1 ou um pequeno deslocamento |
| Fundo competindo com o personagem | `desfocarFundo: 2` nos closes; cenário sem contorno escuro |
| Quadro com partes pretas | O render refaz sozinho; se sobrar, renderize de novo |

Só renderize quando a folha estiver no nível das imagens de `referencia/frames/`.

## Regras que não mudam

- O visual é o da referência: **personagem chapado com contorno escuro arroxeado e olhos enormes, em cenário brasileiro colorido sem contorno.**
- **O protagonista do roteiro aparece na tela** nos momentos fortes, em close.
- Planos de 1,5 a 6 s, com câmera viva. Cortes mais rápidos nos exemplos engraçados, mais lentos no fecho emotivo.
- **Voz e música só as que a pessoa mandou.** Efeitos sonoros só da pasta `sons/` ou dos sons simples, sempre em cima de uma ação que se vê.
- Nada de personagens, nomes ou marcas dos vídeos de referência.
- Texto e rostos entre 168 e 1330 px de altura.
