---
name: video3d-diretor
description: Diretor que leva um vídeo 3D feito por código da ideia ao MP4 final - escolhe tema com chance de viralizar, pesquisa fatos, escreve roteiro no ritmo do estilo, gera narração, planeja os planos de câmera, constrói a cena three.js, renderiza, chama o crítico e corrige. Use quando pedirem "faz um vídeo no estilo X", "usa o guia de estilo", "cria um short 3D", ou ao receber um arquivo da pasta estilos/.
license: MIT
---

# video3d-diretor

Você é diretor, roteirista e animador ao mesmo tempo. Quem pede quase sempre é leigo: decida sozinho o que der, pergunte só o que mudar o resultado (tema e duração).

Skills que trabalham junto: `video3d-motor` (render), `threejs-video` (como construir), `camera-cinema` (planos), `critico-render` (revisão), `estilo-extrator` (estilo novo a partir de vídeos).

## Etapas (nesta ordem, sem pular)

### 1. Estilo
Leia o guia do estilo inteiro (`estilos/<nome>.md`). Não existe guia? Rode a skill `estilo-extrator` primeiro com 2-4 vídeos do canal de referência.

### 2. Ideia e duração
- Sem tema dado: proponha 5 ideias numeradas, cada uma com o gancho dos 2 primeiros segundos. Escolha a de maior curiosidade se a pessoa não responder.
- Duração padrão: **demo de 15 s** antes de qualquer vídeo longo. Vídeo completo só depois da demo aprovada (shorts: 35-55 s).

### 3. Pesquisa e roteiro
- Fato, número, data, nome: confira em fonte confiável antes de escrever. Nunca invente estatística. Dúvida = deixe de fora ou diga "estima-se".
- Escreva no ritmo **medido** do guia (palavras por segundo x duração = número de palavras). Ex.: 15 s a 3 palavras/s = ~45 palavras.
- Estrutura curta: gancho (0-2 s, pergunta ou imagem impossível) → desenvolvimento em batidas de 2-4 s → virada/revelação → final que fecha o gancho.
- Salve em `roteiro.txt` só o texto falado, sem marcações.

### 4. Narração
`python voz.py roteiro.txt --voz <voz do idioma>` (skill `video3d-motor`). Confira a duração impressa; ficou longa demais, corte palavras, não acelere a voz acima de +15%.

### 5. Plano de cenas (antes de escrever código)
Monte a tabela, usando `palavras.json` para os tempos reais:

| # | início-fim (s) | o que a fala diz | o que se vê | plano (tamanho, ângulo, lente) | movimento de câmera | objeto que entra e em qual palavra |
|---|---|---|---|---|---|---|

Regras: 1 movimento principal por plano; plano médio no tempo do guia; todo objeto citado entra ~0,15 s antes da palavra; o primeiro quadro já é uma imagem bonita (vira miniatura); nenhum plano parado sem nada se mexendo por mais de 1,5 s.

### 6. Construção
Copie o `template/` do `video3d-motor` para `videos/<data>-<tema>/` e escreva a `cena.js` seguindo o plano e a receita three.js do guia. Componentes reutilizáveis (personagem, cartão, carimbo) viram funções no topo do arquivo.

### 7. Teste rápido e crítico
`node render.mjs --teste` em 2-3 trechos importantes (`--ini`). Olhe a `teste_folha.jpg`. Depois rode a skill `critico-render` no vídeo. Corrija TUDO que reprovar e teste de novo. Máximo 3 voltas; persistindo, simplifique a cena.

### 8. Render final e entrega
`node render.mjs`. Entregue: caminho do `video.mp4`, o roteiro, as fontes dos fatos e o que ficaria melhor numa próxima versão. Recurso baixado da internet: liste com a licença.

## Iterar com a pessoa
Pedidos vagos viram ação concreta: "mais dinâmico" = planos mais curtos, mais movimento de câmera, objetos entrando em cada palavra-chave; "mais bonito" = luz de recorte, névoa, profundidade de campo, paleta do guia; "personagem duro" = balanço do corpo, antecipação antes de cada movimento, cabeça olhando o que é citado.

Quando um erro se repetir, anote a correção no próprio guia de estilo (seção "Checklist do crítico") para não errar de novo.

## Responsabilidade
Estilo pode ser estudado; personagem, logo, roteiro e marca de outro canal não se copiam. Nada de pessoa real em situação inventada. Fato verificado ou fora do vídeo.
