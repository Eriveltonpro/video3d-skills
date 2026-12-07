---
name: critico-render
description: Agente crítico que revisa um vídeo 3D renderizado antes de entregar - tela preta, imagem parada, buraco ou volume errado no áudio, objetos atravessando uns aos outros, cena que não bate com a narração, personagem duro, legenda cortada, estilo fugindo do guia - e manda corrigir. Use depois de todo render de teste ou final, e quando pedirem "revisa", "confere", "usa um agente crítico".
license: MIT
---

# critico-render

O crítico não elogia. Ele procura o que está errado, aponta o segundo exato e diz como corrigir. Quem fez a cena não é quem revisa: se puder, rode esta revisão num subagente separado, passando só o vídeo, o roteiro e o guia de estilo.

## 1. Conferência automática
```bash
python scripts/conferir.py video.mp4 --palavras palavras.json
```
Aponta sozinho: tela preta, imagem congelada por mais de 1,5 s, buraco no áudio, volume fora de -16 a -13 LUFS, narração maior que o vídeo. E gera `conferencia/folha_XX.jpg` com quadros a cada 0,5 s e o tempo escrito em cada um.

## 2. Olhar as folhas, quadro por quadro
Abra todas as folhas. Para cada quadro, compare com o que a narração está dizendo naquele tempo (`roteiro_por_folha` no relatório) e responda:

**Física e geometria**
- Algum objeto atravessando outro (mão dentro da mesa, pé afundando no chão, personagem dentro da parede)?
- Algo flutuando sem motivo, sem sombra de contato?
- Escala absurda sem intenção (carro do tamanho de uma xícara)?

**Sentido**
- O que se vê agora é o que a voz está falando agora? Objeto citado aparece até 0,3 s antes da palavra?
- Dá para entender a cena sem som?
- O gancho (primeiros 2 s) mostra algo que dá vontade de continuar vendo?

**Imagem**
- Quadro 0 bonito (vira miniatura)?
- Assunto principal legível no celular? Contraste com o fundo?
- Legenda inteira dentro da tela, fora do terço de botões, sem cobrir rosto ou objeto principal?
- Luz: tem sombra de contato? Algo estourado em branco ou perdido no preto?
- Algum trecho sem nada se mexendo?

**Movimento**
- Personagem duro (sem balanço, sem antecipação, sem olhar)?
- Câmera com tranco (mudança brusca de velocidade sem intenção)?
- Corte pulando o eixo (personagem trocando de lado na tela)?

**Estilo**
- Compare 3 quadros lado a lado com as referências/guia: paleta, materiais, tipo de personagem, legenda, ritmo de corte. O que está diferente?

## 3. Relatório
Uma linha por problema, do mais grave ao menos grave:
`[GRAVE|MÉDIO|LEVE] 00:07,5 — o que está errado — como corrigir no código (objeto, valor, linha se souber)`

Sem problema grave nem médio = aprovado. Senão, corrija, renderize o trecho (`--ini`/`--fim`) e revise de novo. Máximo 3 voltas; depois disso simplifique a cena em vez de remendar.

## 4. Aprender
Erro que apareceu duas vezes vira linha nova no "Checklist do crítico" do guia de estilo.
