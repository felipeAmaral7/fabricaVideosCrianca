# Estilo "cartoon 2D com contorno"

Referências: `referencia/frames/` (01 a 14 vêm de "saudade", 15 a 22 de "planeta-deve") e `referencia/movimento/`. Cores medidas com `ferramentas/cores.mjs` em quadros de 1080×1920 (aproximadas, por causa da compressão).

A fórmula: **personagem chapado com contorno escuro grosso e olhos enormes, dentro de um cenário brasileiro colorido, cheio de detalhes e com profundidade de câmera.**

## 1. Personagens (o mais importante)

### Proporção
- Criança: cabeça (com cabelo) ≈ 40% da altura total. Rosto quase circular, um pouco mais largo embaixo (bochechas).
- Adulto: cabeça ≈ 28 a 30% da altura; corpo e pernas mais longos (`07`, `06`).
- Tronco em bloco (camiseta reta, quase retangular), shorts ou saia em trapézio.
- **Braços e pernas são tubos** de largura constante, finos (≈ 1/8 da largura do rosto), com pontas arredondadas. Cotovelo e joelho quase não aparecem: o braço dobra em curva suave.
- Manga curta é uma "pílula" de cor da roupa em volta do topo do braço (`06`).
- Mãos pequenas, com 4 dedos finos e separados; pés com chinelo de dedo (tira em V colorida) ou tênis branco arredondado.

### Contorno
- **Contorno grosso, escuro e arroxeado**, nunca preto puro: ≈ `#261428` a `#3a1f2a`. Espessura ≈ 7 a 9 px num personagem de corpo inteiro com 830 px de altura (≈ 1% da altura do personagem); detalhes internos (sobrancelha, nariz, dobra) ≈ 4 a 5 px.
- Pontas das linhas arredondadas; traço com leve variação de espessura (mais grosso nas curvas de baixo).
- No estilo "planeta-deve" há também uma **segunda borda creme** (≈ `#f3e6c8`, 6 a 10 px) por fora do contorno escuro, como adesivo recortado (`18`, `19`).

### Rosto
- **Olhos enormes**: cada olho ≈ 1/4 da largura do rosto, quase encostados, um pouco abaixo do meio da cabeça.
  - Branco do olho creme (`#f7f0e2`), contorno fino embaixo e **pálpebra de cima grossa** (é a linha mais forte do rosto), com 1 ou 2 cílios virados para fora.
  - Íris grande marrom (`#5a2f14` a `#7a4520`) com degradê para baixo, pupila escura (`#261428`), **dois brilhos brancos**: um grande no alto à esquerda e um pequeno embaixo à direita.
  - Uma "sombra de pálpebra" um pouco mais escura que a pele acima do olho.
- Sobrancelhas: traço grosso e afilado nas pontas, cor do cabelo. São elas que fazem a expressão.
- Nariz: só uma curvinha de 4 px, como um "c" ou "ʖ".
- Boca pequena: traço curto; aberta é uma meia-lua escura com língua rosa e dentes brancos em cima (`18`).
- **Blush**: duas elipses suaves (sem contorno, borda desfocada) laranja-rosado (`#cc7247` sobre pele `#ba7a47`).
- Orelha: um "C" com contorno, cor da pele, e um traço dentro.

### Cabelo e pele
- Peles marrons predominam: `#ba7a47` (média), `#9a5a35` (escura), `#c98b5a` (clara). Uma sombra de pele ≈ 15% mais escura embaixo do queixo e no pescoço.
- Cabelo escuro chapado (`#382016`) com **uma linha de brilho clara e fina** acompanhando a curva da cabeça, e detalhes desenhados: cachinhos em espiral na franja, coques "puff" com borda ondulada em arcos, trancinhas.
- Senhoras: cabelo branco-lilás em coque, óculos redondos finos, lenço estampado de bolinha.

### Roupa
- Cor chapada saturada, com **uma sombra chapada** (mesma cor, ≈ 20% mais escura) do lado oposto à luz, sem degradê.
- Estampas simples: bolinhas, florzinhas, listras; um logotipo genérico no peito (círculo).
- Exemplos medidos: camiseta laranja-vermelho `#e14911`, shorts azul `#446ba9`, vestido verde-limão, rosa chiclete, lilás.

### Sombra e chão
- Cada personagem tem uma **elipse de sombra** no chão, cinza-arroxeada e semitransparente (≈ 25%), sem contorno.
- Em cenas de luz forte, uma sombra longa projetada (`piscar_gesto_menina`).

### Atuação
- Expressões grandes e rápidas: olhos fechados em "> <" (`18`), olhar de lado com pálpebra meio baixa (desconfiança, `06`), olhos para cima (`16`), sorriso aberto (`19`).
- Gestos em poucos quadros e depois pose parada; a câmera é que continua se mexendo.
- Corpo inteiro inclina para trás ou para frente nas reações (`12`).
- Personagens entram correndo do fundo para a câmera (`piscar_gesto_menina`).

## 2. Cenário

- Brasil cotidiano: casinhas coloridas (lilás, verde-água, rosa, amarelo, azul), azulejo português, toalha de mesa florida, varal com roupas, bandeirinhas, padaria, igreja, praia, píer, barco de pesca com nome pintado.
- Cenário **sem contorno escuro** (ou contorno bem fino da própria cor): isso separa o personagem do fundo.
- Muita **profundidade**: objeto desfocado na frente da câmera (roupa no varal, planta), ruas em perspectiva com fuga central, fundo com leve névoa.
- Luz: dia claro e céu azul quase branco perto do horizonte; pôr do sol rosa-laranja com raios e brilho; noite roxa com estrelas e planetas ("planeta-deve").
- "planeta-deve" usa **textura granulada/papel** em todo o cenário (asfalto, paredes, céu).

## 3. Câmera e ritmo

- 16 a 27 cortes por minuto; plano mediano de 1,7 a 2,5 s. Planos longos só com câmera viajando (aproximação, travelling lateral).
- Câmera quase sempre se movendo devagar (zoom in lento ou panorâmica).
- Truques: personagem corre em direção à câmera; plano aéreo da cidade; contraluz do pôr do sol para momentos emotivos.

## 4. Texto na tela

- Legenda de **1 a 2 palavras por vez**, no centro da tela (≈ 54% da altura), fonte sem serifa bem gorda e arredondada (parecida: Montserrat ExtraBold ou Poppins Bold), branca, contorno escuro grosso e sombra.
- Palavra-chave em **laranja-vermelho** (`#e14911`) com contorno branco + escuro.
- Elementos de interface realistas quando a história pede (conversa de grupo de família, `22`).
