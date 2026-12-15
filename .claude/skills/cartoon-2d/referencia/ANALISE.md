# Análise: estilo "cartoon 2D com contorno"

Vídeos: "saudade" (127,5 s) e "planeta-deve" (143,6 s). Ambos 1080×1920, 30 fps. Dados brutos em `analises/saudade/` e `analises/planeta-deve/`.

## O que foi medido e o que foi estimado

| Origem | Itens |
| --- | --- |
| Medido em todos os quadros | cortes (limiar 0,30), duração dos planos, movimento, brilho, saturação |
| Medido em pontos de quadros-chave | cores em hex (média de 5×5 px; aproximadas por causa da compressão) |
| Visto por mim | folhas de visão geral (1 quadro a cada 2 s), 22 quadros-chave e 6 tiras de movimento |
| Estimado a olho | proporções, espessura do contorno, fontes (nome original desconhecido) |
| Medido na transcrição | palavras, palavras por segundo, narrador, estrutura do roteiro (`references/roteiro.md`) |

## Ritmo

| | saudade | planeta-deve |
| --- | ---: | ---: |
| Planos | 59 | 40 |
| Mediana do plano | 1,73 s | 2,37 s |
| Média do plano | 2,16 s | 3,59 s |
| Cortes por minuto | 27 | 16 |
| Quadros quase parados | 45% | 54% |
| Brilho médio (0-255) | 139 | 97 |

- Maior plano de "saudade": 14,8 s (53,4 a 68,2 s), uma travessia de câmera pelo mar.
- "planeta-deve" é mais escuro (noite) e mais lento.

## Estrutura da história (vista nas imagens)

1. Gancho com a regra do mundo: "Nessa cidade, quando alguém sente saudade de você, você sai voando até ela" / "Nesse planeta, quem não deve não desce".
2. Exemplos rápidos e engraçados da regra com vários moradores (vó, padre, crianças).
3. Apresenta a protagonista pelo nome ("a Duda") com ela correndo até a câmera.
4. Conflito pessoal (o pai pescador vai para o alto-mar; o menino que não consegue descer).
5. Clímax emotivo em contraluz de pôr do sol ou festa de noite.
6. Final curto que fecha a regra.

## Fala

| | saudade | planeta-deve | vizinha |
| --- | ---: | ---: | ---: |
| Palavras | 381 | 411 | 476 |
| Palavras por segundo | 2,99 | 2,94 | 2,92 |
| Narrador | 3ª pessoa | 1ª pessoa | 1ª pessoa |

A estrutura de 8 atos e os truques (bordão, callback, escala) estão em `references/roteiro.md`.

## Efeitos sonoros

A voz fica no centro do áudio. Tirando o centro (canal esquerdo menos o direito), sobram a música e os efeitos, e dá para achar as batidas de som. A contagem é aproximada: algumas batidas são da própria música, e eu não ouço o áudio, então os tipos de som foram deduzidos pelo que acontece na tela e na fala naquele instante.

| | saudade | planeta-deve | vizinha |
| --- | ---: | ---: | ---: |
| Batidas de som por minuto | ~20 | ~32 | ~25 |
| Sons longos (0,3 s ou mais: vento, voo, multidão) | 9 | 16 | 16 |

- Os sons caem **nas ações**: sair voando, afundar na calçada, bater palma, balão subindo, "subi igual foguete", pousar, o barco voltando.
- Tocam **por cima da voz**, mais baixos que ela, e não só nas pausas.
- Mais densos nos exemplos engraçados e na correria do plano; mais raros no fecho emotivo.
