# Roteiro do estilo "cartoon 2D com contorno"

Este estilo conta **a história de um mundo com uma regra mágica**, num Brasil cotidiano e afetivo (vó, padaria, grupo da família, festa de um ano, boleto, prefeito), engraçado no começo e emocionante no fim.

Base: a fala transcrita dos 3 vídeos de referência ("saudade", "planeta-deve", "vizinha") em `analises/*/transcript.json`. Os números abaixo foram medidos.

## O que os vídeos de referência fazem

| | saudade | planeta-deve | vizinha |
| --- | ---: | ---: | ---: |
| Palavras | 381 | 411 | 476 |
| Duração | 127 s | 140 s | 163 s |
| Ritmo | 2,99 pal/s | 2,94 pal/s | 2,92 pal/s |
| Narrador | 3ª pessoa (a Duda) | 1ª pessoa ("eu sou o Théo") | 1ª pessoa ("eu me apaixono fácil") |

- A narração é **rápida** (quase 3 palavras por segundo) e cheia de frases curtas, muitas de uma a quatro palavras ("De toalha.", "Era ele.", "Fácil demais.").
- **"Você" aparece na regra** ("quando alguém sente saudade de você", "100 pessoas precisam se apaixonar por você"). Depois a história é de um protagonista: quase sempre **o próprio narrador, em primeira pessoa**, uma criança ou um jovem comum.

## Narrador

Padrão deste estilo (como nos vídeos de referência): **a regra fala com "você"; a história é contada em primeira pessoa por um protagonista com nome** ("E eu sou o Caio, o menino mais certinho do planeta.").

Se a pessoa preferir o jeito do kit "E se animado" (o espectador é o protagonista do começo ao fim), escreva tudo em "você": a estrutura abaixo continua a mesma.

## A estrutura (a mesma nos 3 vídeos)

| Ato | Parte | O que faz | Exemplo da referência |
| --- | --- | --- | --- |
| 1. Regra | 1ª e 2ª frases | A regra do mundo, visível e nascida de um sentimento ou de algo social. Às vezes com a "física" explicada. | "Nesse planeta, a gravidade é fraquinha. O que segura a gente no chão é o peso na consciência." |
| 2. Exemplos | 10 a 15% | Dois ou três casos rápidos e engraçados com gente comum (vó, padre, tia, bebê, prefeito). Um detalhe concreto em cada. | "Sua avó sentiu saudade? Você sai voando do banho. De toalha." |
| 3. A exceção | 5 a 10% | O protagonista é quem a regra trata diferente: "Menos a Duda.", "Acordo todo dia grudado no teto." Apresenta nome, idade ou apelido e um traço forte. | "Menos a Duda. Dez anos. Apelido: Chiclete." |
| 4. Vida com a regra | 15% | Cenas engraçadas do dia a dia por causa dessa diferença. Um **bordão** que resume a regra aparece aqui pela primeira vez. | "Porque aqui, quem não deve, não desce." |
| 5. Crise | 10% | "Até que…" alguém querido está perdido por causa da regra (o barco vai pro alto-mar, a irmã sobe pras estrelas, a vizinha passa fome). | "Até que, numa sexta, o motor quebrou." |
| 6. Plano | 20 a 25% | O protagonista usa a regra de um jeito criativo, com uma escalada e um obstáculo de última hora ("Faltavam três metros."). Uma lista com repetição dá ritmo. | "O pão que acorda a padaria às quatro? Era ele." |
| 7. Virada e pagamento | 10 a 15% | Dá certo, e as piadas do começo voltam (o prefeito, a vó, o sapato). Uma surpresa pequena e bonita. | "O homem mais quieto da cidade fez o discurso mais longo da vida. 'Bom dia.'" |
| 8. Fecho | 1 a 3 frases | Curto: uma ironia que fecha o círculo ou uma frase que vira a regra do avesso. | "Agora repasso toda corrente da avó. Pra dez grupos. Voltei pro teto." / "Não precisa de cem. Precisa de uma. Cem vezes." |

Truques que aparecem nos três:

- **Bordão** repetido duas ou três vezes, com o sentido mudando no fim ("quem não deve, não desce" → "promessa é dívida").
- **Callback**: todo detalhe engraçado do começo volta na resolução.
- **Escala**: um número que cresce de repente ("Dez pessoas com saudade. Cem mil.").
- **Frase cortada em pedaços** para dar ritmo: "Olhava só a orelha. Aí descobri que a orelha é linda."

## Tamanho

O ritmo da referência é **2,95 palavras por segundo**. A voz do ElevenLabs da pessoa costuma ficar em 2,45 depois de encurtar as pausas: confira o número que `novo-video.mjs` mostrar.

| Versão | Palavras | Na voz rápida (2,95/s) | Na voz do kit (2,45/s) |
| --- | --- | --- | --- |
| Curta (padrão do canal: 1 min a 80 s) | 190 a 230 | 64 a 78 s | 78 a 94 s ⚠ |
| Curta, voz do kit | 160 a 190 | 54 a 64 s ⚠ | 65 a 78 s |
| Longa (como a referência) | 380 a 450 | 2min09 a 2min33 | 2min35 a 3min04 |

Pergunte à pessoa qual voz ela vai usar se não souber. Na versão curta, encolha os atos 4 e 6 (menos exemplos, um só obstáculo), mas mantenha regra, exceção, crise, plano, pagamento e fecho.

## O final: só o loop

**Sem pergunta no final** (nada de "E você?"): a pessoa pediu assim, e os vídeos de referência também terminam sem pergunta.

O roteiro termina no fecho e numa **frase de loop**: a última frase emenda na primeira ("…e é por isso que, nessa cidade…" → "Nessa cidade, quando alguém sente saudade de você…"). O fecho irônico da referência às vezes já faz isso sozinho ("Voltei pro teto." emenda com um começo sobre o teto).

## Regras de texto

- Frases de até 12 palavras; muitas de 1 a 4. As legendas mostram 1 ou 2 palavras por vez.
- Humor de família brasileira, carinhoso: pote da tia, corrente no grupo da família, fila, padaria, prefeito, boleto.
- Nomes curtos e comuns, novos a cada vídeo. Não use os nomes dos vídeos de referência (Duda, Théo, Lia).
- Sem moral explicada: o fecho é uma imagem ou uma ironia.
- Números por extenso.

## Prompt da música de fundo

Em inglês, instrumental ("no vocals, no lyrics"), 2 a 4 instrumentos, clima, BPM, duração igual à do vídeo, arco que acompanha os atos (leve e engraçada nos exemplos, tensa na crise, terna no pagamento), final que volta ao começo, "low-key background, leaves space for narration", até 60 palavras, sem nome de artista. Abaixo, uma linha em português.

```
Instrumental background music, no vocals, no lyrics. Warm Brazilian acoustic, nylon guitar, ukulele and soft shaker, 96 BPM. Starts playful and light, gets gently tense in the middle, turns tender with soft piano and strings near the end, then returns to the opening guitar motif so it loops seamlessly. Low-key and sparse, leaves space for narration. Around 70 seconds.
```

## Entrega

1. O texto num bloco de código, pronto para gravar.
2. Número de palavras e duração estimada (nas duas vozes, se não souber qual será).
3. O prompt da música num bloco de código, com a linha em português.
4. Se tiver dado real, o que conferir e as fontes.

Salve em `meus-roteiros/<nome>.md`. Termine pedindo os dois arquivos (a voz e a música) e pare.
