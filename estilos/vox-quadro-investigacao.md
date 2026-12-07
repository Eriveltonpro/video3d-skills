# Estilo Vox — Quadro de Investigação (dossiê em 3D por código)

Guia para um agente de IA (Claude Code / Antigravity) replicar, em three.js renderizado quadro a quadro com o motor do kit (`skills/video3d-motor`), o visual de minidocumentário-mistério: um quadro de evidências verde-azulado com mapa, fotos de arquivo, memorandos datilografados, fio vermelho, círculos, carimbos e uma câmera que viaja entre as peças no ritmo da narração.

Créditos: o kit de componentes, os tokens de cor, o vocabulário de batidas e as regras de ritmo vêm do guia público de Gorkzga ("Replicar estilos con Antigravity", pasta `documentary-evidence-board`, arquivo `GEMINI_NEON_SKILL.md`, baseado no tutorial https://youtu.be/wrUOYsPsyE4). Este guia reescreve esse método para a nossa stack (three.js + motor do kit + voz Edge TTS). As medições do canal Vox abaixo são nossas.

## Referências
Canal estudado: https://www.youtube.com/@Vox (série "Missing Chapter" e vídeos de arquivo histórico). Vídeos analisados por nós (baixados em baixa resolução, 16 quadros em mosaico, legenda para medir fala; apagados depois):
- https://www.youtube.com/watch?v=UGqWRyBCHhw — "How the US stole thousands of Native American children" (822 s, ~4,3 mi de views).
- https://www.youtube.com/watch?v=s1-StAlw3aE — "The hidden history of Hand Talk" (612 s, ~1,3 mi de views).

Medido (legenda e detecção de cena 0,3):
- Vídeo 1: 1806 palavras / 822 s = 2,2 palavras/s; 280 cortes = plano médio de ~2,9 s.
- Vídeo 2: 1065 palavras / 612 s = 1,74 palavras/s; 88 cortes = ~6,9 s por plano (muitas entrevistas longas).
- Visto nos quadros: mesa escura de cima com mapas e fotos, documentos datilografados com sublinhado vermelho e marca-texto amarelo, regiões de mapa pintadas de vermelho com ano em serifa branca, linha vermelha cruzando fotos na linha do tempo, manuscrito com círculo e etiqueta vermelhos, cartões ilustrados sobre fundo liso.

Observação honesta: o Vox, nesses dois vídeos, não usa um mural com fio entre alfinetes. O "quadro de evidências" do método de Gorkzga é a escola "RealLifeLore / Fern" de documentário, que leva a mesma linguagem (documento, mapa, vermelho como único acento) ao extremo. As duas coisas são usadas aqui: o espírito do Vox (peça de arquivo + vermelho) com o kit do quadro. Diga no vídeo/descrição que é um estilo inspirado.

Aviso: estudar o estilo, não copiar. Não reproduza falas, roteiros, fotos de arquivo, logo do Vox ou qualquer marca. Não use imagens do guia de Gorkzga no repositório (elas ficam só no Drive como referência de qualidade).

## Por que funciona
- Cada fato vira um objeto físico no quadro: o espectador lê a prova junto com o narrador.
- Um único acento de cor, o vermelho, significa conexão, ênfase ou veredito. O resto é verde-azulado, creme e preto.
- Um quadro contínuo: a câmera passa por cima das peças e, no fim, recua e mostra todas no lugar onde apareceram (a revelação da rede é a recompensa).
- Tudo que aparece é disparado por uma palavra da narração: lugar vira alfinete, nome vira etiqueta, frase-chave vira sublinhado, veredito vira carimbo.
- Evento visual novo a cada 1,5 a 3 s, sem buraco, sem legenda da fala: o texto na tela só pertence ao mundo (etiquetas, memorandos, cartões).

## Formato
- 1920x1080 (16:9), 30 fps, MP4 H.264. Versão 9:16 (1080x1920): ver "Câmera" (mesmo quadro, câmera mais fechada, uma peça por vez).
- Demo do kit: 15 s. Duração padrão do método: 60 s (formato de referência); 90 s, 3, 5 ou 10 min repetindo o miolo.
- Legendas: NÃO. Este estilo não tem legenda da narração. Não chame `aj.criarLegenda` nem `blocoDeLegenda`. O único texto é diegético (etiquetas, memorandos, cartões, título).
- Narração: `python voz.py roteiro.txt` (Edge TTS) gera `narracao.mp3` e `palavras.json`; a duração do filme = duração do áudio + 1,5 s de cauda.

## Roteiro
Palavras/s do método: ~140 palavras por minuto (≈2,3 palavras/s). Fórmula: palavras = duração(s) × 140 ÷ 60 (60 s ≈ 135 a 145 palavras). Nossa medição do Vox (1,74 a 2,2) fica na mesma faixa. Para a demo de 15 s: ~35 palavras. Voz calma, autoritária, passado, terceira pessoa.

Fórmula do roteiro (8 passos):
1. Abertura com data, lugar e o fato impossível (1 a 2 frases, sem pergunta retórica).
2. Escalada cronológica com especificidade: horas, distâncias, números, nomes, lugares. Toda frase cita algo que o quadro consegue mostrar.
3. Segundo evento/complicação ("duas horas depois...").
4. Resposta oficial (às vezes absurda ou suspeita).
5. Explicação oficial.
6. Contradição, com a dobradiça "isso explicaria X, mas não Y".
7. Reviravolta: alguém muda a versão ou surge um documento.
8. Linha final de status, espelhando o título.
Regras: frases de 8 a 22 palavras; números falados naturalmente; nenhum adjetivo que um fato possa substituir; sem "neste vídeo"; sem chamada para ação; toda frase mapeia para pelo menos um evento do quadro. Só fatos verificados e citados; citações só se reais; memorandos são reconstruções genéricas (nada de carimbos de sigilo, assinaturas ou números de caso que finjam documento vazado).

Vocabulário de batidas (use só estas ao planejar):
| Tag | O que é | Duração típica | Deve conter |
|---|---|---|---|
| YEAR_CARD | abertura: data + lugar sobre quadro escurecido | 3 a 4 s | flash quente, ano rolando |
| CONNECT | câmera percorre o mapa; alfinetes e fio traçam rota/ligação | 4 a 10 s | alfinete em cada lugar dito |
| NAME_TAG | etiqueta preta digita ao lado do sujeito | dentro de outras | `SUJEITO · DATA/PAPEL` |
| REVEAL_PHOTO | foto cai no quadro, câmera assenta nela | 3 a 8 s | push lento + etiqueta |
| DOC_FOCUS | câmera entra num memorando; texto legível | 4 a 10 s | texto, linha-chave visível |
| HIGHLIGHT_LINE | sublinhado/círculo vermelho na frase dita | dentro de DOC_FOCUS | sincronizado à palavra |
| STAMP | carimbo de veredito | dentro de DOC_FOCUS | baque + tremor |
| STAT_CARD | intertítulo com número grande | 2 a 4 s | número serifado + contexto mono |
| INTERTITLE | cartão de salto no tempo/capítulo | 2 a 4 s | borda dupla, cantos vermelhos |
| VINTAGE_2D_INSERT | íris para sequência sépia de cinema mudo | 6 a 12 s | íris de entrada e saída, silhuetas |
| NETWORK_REVEAL | recuo amplo mostrando o quadro inteiro | 3 a 5 s | tudo no lugar original |
| THESIS | risca a versão oficial, conclusão serifada | 2 a 4 s | ponto final vermelho |
| TITLE_GLITCH | corte com falha digital para o título vermelho | 2 a 3 s | título + subtítulo data/lugar |

Forma padrão de 60 s: YEAR_CARD → CONNECT(+NAME_TAG) → VINTAGE_2D_INSERT ou INTERTITLE → REVEAL_PHOTO(+NAME_TAG) → DOC_FOCUS(+HIGHLIGHT_LINE+STAMP) → REVEAL_PHOTO(+DOC_FOCUS) → NETWORK_REVEAL → THESIS → TITLE_GLITCH. Filmes longos: repetir o miolo por capítulo, um INTERTITLE por capítulo e uma mini NETWORK_REVEAL a cada ~2 min.

Exemplo ORIGINAL de ~20 s (tema inventado: "A estação que nunca abriu"; ~46 palavras, sem pessoas reais):
> "Em março de 1962, uma cidade inteira esperou por um trem. A estação foi construída, os horários foram impressos... e nenhum vagão chegou. No mapa, a linha para a doze quilômetros do centro. Cortar o trilho custou menos que terminá-lo. Quase sessenta anos depois, ninguém assinou a ordem."

Beats do exemplo (tempos estimados; o real vem de `palavras.json`):
1. YEAR_CARD (0 a 3 s): linha mono `MARÇO`, ano `1962` rolando de `1958`.
2. CONNECT + NAME_TAG (3 a 8 s): push no mapa da região; alfinete em `VALE DO SALGADO`, tag `ESTAÇÃO CENTRAL · 1962`.
3. DOC_FOCUS + HIGHLIGHT_LINE (8 a 13 s): cartão de horários; sublinhado em `12 KM`; fio sobe do mapa até ele.
4. DOC_FOCUS + STAMP (13 a 17 s): memorando genérico; círculo em `CUSTO`; carimbo `ARQUIVADO`.
5. NETWORK_REVEAL → THESIS → TITLE_GLITCH (17 a 20 s): recuo; `ORDEM DE CORTE.` riscado; `SEM ASSINATURA.`; título vermelho `A ESTAÇÃO QUE NUNCA ABRIU`.
Fotos do exemplo: objetos e lugares (plataforma vazia, relógio parado, trilho cortado, carta lacrada), nunca pessoas reais.

## Direção de arte
Tokens de cor (exatos):
| Token | Hex | Uso |
|---|---|---|
| board | `#1f3634` | base do quadro |
| board-light | `#2c4a47` | manchas claras / área iluminada |
| board-dark | `#142422` | manchas escuras |
| map-line | `#5f8a86` | linhas do mapa (35 a 55% de opacidade) |
| map-text | `#8fb3ae` | nomes no mapa (45%) |
| paper | `#ebe4d0` | memorandos, cartões, borda de foto |
| paper-shadow | `#c9bfa5` | escurecimento de borda do papel |
| paper-line | `#d6ccb2` | pautas do memorando |
| ink | `#1d1b18` | texto datilografado |
| red | `#c8202a` | fio, alfinete, círculo, sublinhado, carimbo, título |
| tag-bg | `#0e1413` a 88% | caixa de etiqueta |
| tag-text | `#e9e6dc` | texto de etiqueta |
| title-white | `#f2eee3` | ano e tese |
| sepia-bg | `#cfc2a0` para `#8c7d5c` | insertos vintage |
| intertitle-bg | `#0d0c0b` | cartão de intertítulo |
Vermelho é o ÚNICO acento. Nada de preto puro nem cor saturada no quadro. (Relação com o Vox: amarelo marca-texto do Vox fica de fora; use só vermelho, para manter a regra.)

Tipografia:
- Serifa de exibição (ano, intertítulo, tese, título): Source Serif 4 Bold ou Libre Caslon Text Bold (fallback DejaVu Serif Bold). Intertítulo em frase normal ("Duas horas depois."), título do filme em caixa alta.
- Mono/máquina de escrever (etiquetas, memorandos, rótulos): IBM Plex Mono SemiBold ou Courier Prime Bold (fallback DejaVu Sans Mono Bold), CAIXA ALTA, espaçamento +6%.
- Separador nas etiquetas: ponto médio com espaços, `LUGAR · HORA`.
- Fontes vão numa pasta `assets/fontes/` e são carregadas com `new FontFace(...)` + `await document.fonts.load(...)` no `criar`. Nunca cair em sans padrão para texto de exibição.

O mundo: quadro de feltro/papel verde-azulado com manchas nebulosas; mapa desbotado de UMA região-chave (cidade, costa, planta, rota), outras só quando a história vai lá. Personagens: nenhum; pessoas só como fotos de arquivo (se o usuário enviar) ou silhuetas/cartões de nome. Proibido gerar rosto de pessoa real identificável.

## Luz
- Poça de luz quente-branca ("abajur de mesa"): gradiente radial (+25% de brilho no centro) que desliza devagar pelo quadro e se desloca para o assunto que o narrador cita (toque da casa).
- Faixa de sombra varrendo o quadro de vez em quando (ventilador/persiana), ciclo de 6 a 10 s, 15% de escurecimento.
- Vinheta forte: bordas -55%.
- Tratamento de filme sempre ligado: grão animado (4 a 6%), cintilação de exposição (±2%, ruído de 8 a 12 Hz), aberração cromática de 1 px nas bordas, foco suave nas peças longe do ponto de foco.
- Em three.js: a luz real é `SpotLight` quente (ver Receita) mais `AmbientLight` fraca; a poça de luz e a vinheta ficam no pós-processamento (shader).

## Câmera
- Um único quadro contínuo: o quadro inteiro é um plano grande; todas as peças ficam em posições xy fixas antes do render; a câmera voa por cima. Nunca mova peças entre batidas (isso quebra a revelação final).
- A câmera nunca para: em toda pausa faz push lento (+4 a 8% de zoom na batida), deriva de 10 a 30 px e rotação de ±0,5 graus, easing `inOut` (senoidal).
- Whip pan entre peças distantes: 8 a 12 quadros, `inOut` cúbico, com desfoque de movimento direcional (sub-quadros acumulados) e whoosh.
- Glide entre peças próximas: 18 a 30 quadros, seguindo o fio vermelho.
- Push para ler: no DOC_FOCUS dar zoom até o memorando ocupar 60 a 70% da largura do quadro; texto legível por pelo menos 2 s em 1080p.
- Recuo da NETWORK_REVEAL: 2,5 a 4 s, desacelerando, do último item até o quadro completo.
- Enquadramento: sujeito no terço central, espaço para a etiqueta; foto nunca cortada pela borda enquanto é "lida" (cartões parciais nas bordas durante whip pans criam profundidade).
- Transições: quase tudo é movimento de câmera no mesmo quadro. Cortes secos só em: entrada do YEAR_CARD, entrada/saída de INTERTITLE e STAT_CARD, e um mergulho no preto de 2 a 4 quadros entre capítulos grandes. Íris só nos insertos vintage. Corte com falha só no título.
- FOV da câmera perspectiva: 30 graus (lente longa, achata o quadro e dá paralaxe suave).
- 9:16: mesma cena, câmera mais próxima (distância -45%), uma peça por plano; evite cartões parciais.

## Animação e tempo
- Um evento visual a cada 1,5 a 3 s (alfinete, etiqueta, fio, queda de cartão, sublinhado, carimbo, movimento de câmera). Nunca mais de 2,5 s sem nada novo.
- Mudança de batida cai no início de frase. Micro-eventos caem na palavra exata: o evento começa 2 quadros (0,067 s) ANTES do início da palavra. Use `aj.quando('palavra', palavras) - 2/30`. Para a segunda ocorrência: `aj.quando('palavra', palavras, 2)`.
- Respiro: depois de grande revelação (carimbo, número chocante) segure 0,6 a 1,0 s só com o push lento.
- Cada componente tem sua animação em quadros (ver Componentes). Todo valor é função de `t`; nada de estado acumulado (regra do motor).
- Efeitos "da casa" (sempre inclua): (1) o abajur se desloca para o assunto; (2) número de prova `EX. 01`, `EX. 02`... em mono fraco no canto de cada cartão; (3) alfinete de fecho: na última palavra antes da tese, um último alfinete vermelho entra no centro do mapa com um toque suave e a faixa de sombra para.

## Som
- Voz: narração do `voz.py` (Edge TTS), voz masculina ou feminina grave e calma; é o relógio-mestre; nunca estique o áudio. Não use ElevenLabs neste kit.
- Música: pulso/drone tenso e baixo (grave de sub, piano esparso ou relógio), -26 LUFS sob a voz, ducking de -4 dB enquanto há fala. Sobe na NETWORK_REVEAL, silêncio de uma batida antes do TITLE_GLITCH, graves "boom" com o título. Arquivo `musica.mp3` na pasta do projeto (CC0).
- Efeitos sutis (-20 a -24 LUFS): papel deslizando/caindo por cartão, toque leve de alfinete, "zip" do fio, cliques de máquina na digitação, chiado de marcador nos círculos/sublinhados, baque pesado no carimbo, whoosh nos whip pans, chocalho de projetor nos insertos, rajada digital no título (Kenney, Freesound CC0). Anote créditos em `assets/CREDITOS.txt`.
- Master: -14 LUFS integrado, picos <= -1 dBTP.

## Componentes
Todos são planos (`PlaneGeometry`) com `CanvasTexture` (via `aj.texturaCanvas`), posicionados no quadro em xy fixos, com z pequeno (cartões 0,04; etiquetas 0,07; poeira 0,2) para paralaxe real com câmera perspectiva. O quadro é um plano de 64 x 36 unidades (4x o quadro de 16 x 9; ~120 px por unidade em 7680x4320).
1. Cartão de foto: foto P&B (dessaturada, contraste +15%, tom quente, grão, riscos) em moldura creme `paper` de 3,5% da largura (borda inferior igual, não é polaroide); rotação sorteada com semente entre -4 e +4 graus; sombra (8, 14) px, desfoque 22 px, 55% preto. Entrada: cai de escala 1,12 e 0% de opacidade, 30 px acima, até escala 1,0 em 10 quadros (`out`), com contato de sombra de 2 quadros; surge um ponto de alfinete na âncora do fio. Fotos: do usuário ou estilo arquivo gerado de OBJETOS, lugares, multidões de costas, silhuetas.
2. Documento/memorando: papel pautado `paper` com linhas `paper-line`, fibras, bordas escuras, rotação até ±2 graus. Cabeçalho mono em negrito `ORG / UNIDADE — TIPO` + subtítulo; corpo de 2 a 5 linhas começando com `> ` em `ink`. Digitação a 25 caracteres/s ao receber foco, clique por caractere. Cabeçalhos genéricos, sem carimbos de sigilo reais.
3. Etiqueta/rótulo: caixa `tag-bg`, padding 10x18 px, texto mono caixa alta `tag-text` de 30 a 36 px em 1080p. Digita a 18 a 24 caracteres/s com cursor `_` piscante, que fica 0,5 s depois do fim. Ligada ao sujeito por linha-guia vermelha de 2 px com ponto de alfinete de 8 px. Nunca cobre rosto.
4. Fio vermelho + alfinetes: alfinete = ponto vermelho de 10 a 12 px com borda mais escura de 2 px e brilho; fio de 2 a 3 px `red`, leve caimento (quadrática, 1 a 2% do comprimento), 85% de opacidade, sombra suave. O fio cresce do alfinete inicial ao final em 12 a 24 quadros (`inOut` senoidal). Rotas em mapas são tracejadas (traço 18, vão 12) e crescem conforme o narrador cita cada ponto.
5. Círculo tremido / sublinhado / riscado: marcador de 4 a 5 px `red`, borda irregular, 92% de opacidade. Círculo: elipse imperfeita que ultrapassa o ponto inicial (370 graus), tremor ±3% do raio, desenhado em 10 a 14 quadros. Sublinhado: linha irregular que "estala" em 6 a 8 quadros na palavra-chave. Riscado: 6 quadros sobre a frase desmentida. Máx.: 1 círculo e 1 sublinhado por documento.
6. Carimbo: palavra em serifa pesada caixa alta, desgastada, dentro de borda retangular dupla, `red` a 85% com furos de tinta (máscara de ruído), rotação -8 a -14 graus. Baque: escala 1,6 e 0% de opacidade para 0,96 em 4 quadros, depois assenta em 1,0 em 3 quadros; tremor de câmera de 2 quadros (6 px) e baque seco. Palavras: CONFIRMADO, CONTESTADO, CLASSIFICADO, NEGADO, SEM SOLUÇÃO, ARQUIVADO, CENSURADO, ENCERRADO. Máx.: 2 carimbos por minuto.
7. Cartão de ano (YEAR_CARD): quadro a 35%, mapa fraco, flash quente (exposição +40% decaindo em 12 quadros). Linha mono pequena no topo (`13 MARÇO`), ano serifado de 150 a 170 px com fios horizontais finos (1 px, `title-white` a 60%) saindo para os dois lados pelo meio. Dígitos rolando como hodômetro, de um ano anterior (ex.: 1993 para 1997), último dígito assenta por último, ~18 quadros.
8. Intertítulo: cartão quase preto `intertitle-bg` com borda dupla fina creme (1 px externa + 1 px interna, 14 px de distância), pontos vermelhos nos 4 cantos; título serifado, filete vermelho curto, subtítulo mono, linha serifada de corpo. Danos de filme: 1 a 2 riscos verticais à deriva, cintilação ±4%. Entra com fade suave ou ao fim de um inserto. STAT_CARD = o mesmo com número grande (`R$ 7,5 bilhões.`).
9. Inserto vintage 2D sépia: entra por íris (máscara circular fechando no preto sobre o quadro e abrindo no sépia, 14 quadros em cada sentido) e volta por íris. Mundo plano 2D em papel `sepia-bg` com manchas, vinheta de "janela de projetor", riscos verticais, poeira, tremor de janela (±2 px), cintilação forte (±6%). Formas planas com contorno marrom-escuro fino; pessoas só como silhuetas mínimas (círculo + retângulo, sem rosto); prédios = caixas com janelas quadradas; montanhas = triângulos; veículos = formas escuras, luzes como pontos brilhantes. Usos: mapa esquemático (rota vermelha tracejada, círculos, rótulos mono vermelhos) e reencenação. Animação limitada: formas deslizam, braços em 2 poses, veículos a velocidade constante, luzes pulsam.
10. Mapa (zoom): o mapa do quadro de perto; nomes fracos; círculo vermelho na cidade-chave; alfinetes com etiqueta nos lugares citados; rota tracejada crescendo.
11. Dado (sobreposição): quando um número importa, uma linha branca de 3 px desenhada à mão (gráfico de linha) ou contador, sobre uma foto ou o quadro, com rótulo mono; desenha da esquerda para a direita; monocromático.
12. Tese + título com falha: quadro a 30%; linha mono pequena (a "resposta oficial", ex.: `ORDEM DE CORTE.`) recebe risco vermelho; depois linha serifada grande entra palavra por palavra (`SEM ASSINATURA`) seguida de ponto final vermelho. Falha de 4 a 6 quadros (separação RGB ±12 px, 6 a 10 fatias horizontais deslocadas, rajada de ruído branco) resolve no título em serifa vermelha caixa alta com subtítulo mono (`MARÇO DE 1962 · VALE DO SALGADO`); segura 1,5 s e funde para preto em 18 quadros.

## Receita three.js
Estrutura (motor do kit): `cena.js` exporta `criar(ctx)` e `atualizar(t, ctx)`; tudo em função de `t`; render determinístico pelo `render.mjs`; narração por `python voz.py roteiro.txt`. `ctx.aj` traz `chave`, `ease`, `prog`, `rng`, `tremor`, `quando`, `texturaCanvas`. Não chame `criarLegenda`.

Cálculos de base:
- Constantes: `FPS=30`, `BW=64`, `BH=36` (quadro), frame de referência 16x9 em z=0 do quadro. Câmera perspectiva `FOV=30`; para ver uma largura `W` do quadro, a distância é `d = (W/ (16/9)) / 2 / tan(15°)` (para 16 de largura, d ≈ 16,8; zoom 0,25 = recuo total em d ≈ 67).
- Mapeie px do guia para unidades: 1 unidade = 120 px do quadro 7680x4320.

1. Quadro: `PlaneGeometry(64,36)` com textura de canvas 4096x2304 (sufficiente; a câmera nunca chega a todos os pixels em zoom máximo, então para texto use cartões separados): base `#1f3634`, manchas nebulosas por ruído em camadas (círculos radiais de `#2c4a47` e `#142422` a 6% de alfa, 400 a 600 vezes, `aj.rng(7)`), depois mapa: linhas finas `#5f8a86` a 45% (curvas de estrada/contorno sorteadas ou SVG de domínio público com `Path2D`) e nomes `#8fb3ae` a 45% em mono/condensada caixa alta. `MeshStandardMaterial({map, roughness:.95})` com `receiveShadow`.
2. Cartão genérico: função `cartao(w,h,texFn,{x,y,rot,z})` retorna `Mesh(PlaneGeometry(w,h), MeshStandardMaterial({map}))` com `castShadow`. Rotação z com `aj.rng(seed)` entre os limites do guia (fotos ±4 graus, memorandos ±2). Sombra real: `SpotLight.castShadow = true`, `shadow.mapSize 2048`, `shadow.radius 6`, `shadow.bias -0.0005`; ou plano de "sombra falsa" (textura radial borrada deslocada (8,14) px) sob cada cartão, mais barato e estável.
3. Foto de arquivo: em canvas, desenhe a imagem, depois `getImageData` para dessaturar (média RGB), contraste +15%, tom quente (+6 R, -4 B), grão por pixel (`rng`), riscos (linhas claras de 1 px, 2 a 4 por foto), moldura `paper` de 3,5% da largura. Textura com `colorSpace = SRGBColorSpace`.
4. Documento: canvas com `paper`, pautas `paper-line` a cada 28 px, ruído de fibra, bordas escurecidas com gradiente linear para `paper-shadow`. Texto mono por linha; digitação: redesenhe a textura a cada quadro só enquanto digita (`chars = floor((t - t0) * 25)`) e marque `needsUpdate` só quando `chars` mudar.
5. Etiqueta: plano de canvas; largura = medida do texto + padding; `chars = floor((t - t0) * 21)`; cursor `_` visível se `floor(t*2)%2==0` e `t < fim+0.5`. Linha-guia: `Line2`/`Mesh` fino (`PlaneGeometry` de 0,02 de altura rotacionado) até o alfinete (`CircleGeometry(0.07)`, vermelho `#c8202a`, borda `#7a1218`).
6. Fio: `CatmullRomCurve3([a, meio, b])` com `meio.y -= comprimento * 0.015` (caimento) e `z` baixo. `TubeGeometry(curva, 64, 0.025, 6)`; crescimento: `geom.setDrawRange(0, Math.floor(prog * geom.index.count))`, com `prog = ease.inOut(aj.prog(t, t0, t0+0.6))` (12 a 24 quadros = 0,4 a 0,8 s). Material `MeshStandardMaterial({color:0xc8202a, roughness:.7, transparent:true, opacity:.85})`. Rota tracejada: `LineDashedMaterial`/`Line2` com dash 18 px e gap 12 px (0,15 e 0,10 unidades); crescimento por `setDrawRange`.
7. Círculo tremido / sublinhado: um plano de canvas por marca; redesenhe por progresso `u`: círculo = polilinha de elipse com 370 graus * u, raio `r*(1+0.03*sin(k*ang+fase))`, `lineWidth` 4,5 px, `lineCap round`, cor `rgba(200,32,42,.92)`, jitter por `aj.tremor`; sublinhado = polilinha de 8 a 12 pontos com y irregular, `u` = 0 a 1 em 6 a 8 quadros (0,2 a 0,27 s). Redesenhe só enquanto `0<u<1` e uma última vez em `u=1`.
8. Carimbo: plano de canvas (serifa pesada, borda dupla, furos por `destination-out` com ruído), `rotation.z = -0.14 a -0.25 rad`. Escala por `aj.chave(t, [[t0,1.6],[t0+4/30,0.96],[t0+7/30,1.0]], 'out')`, opacidade 0 para 0,85 nos 2 primeiros quadros. Tremor da câmera: `camera.position.x += aj.tremor(t,60,3)[0]*0.1*(t>t0 && t<t0+2/30)` (2 quadros, ~6 px) e `SpotLight.intensity` com pico curto.
9. Cartão de ano: plano de câmera (filho da `camera`, `renderOrder` alto, `depthTest:false`) mais camada escura (plano preto a 65%) por cima do quadro durante a abertura. Ano: 4 colunas de dígitos; cada coluna é um plano de canvas com a sequência de dígitos empilhada (de `1993` a `1997`) que rola em y (`offset = ease.out(prog)`) com máscara; o último dígito termina 4 quadros depois. Fios horizontais: dois planos finos de 1 px (`0.01` de altura) a 60% de opacidade. Flash: `scene.background`/overlay branco-quente a 40% decaindo em 12 quadros.
10. Intertítulo: plano de câmera com canvas 1920x1080: fundo `#0d0c0b`, bordas duplas (1 px + 1 px, 14 px de distância), pontos vermelhos nos 4 cantos, serifa creme + filete vermelho + mono + corpo; riscos verticais por `lineTo` em x que deriva com `t`; opacidade de cintilação ±4%.
11. Íris (inserto vintage): plano na frente da câmera (`depthTest:false`) com `ShaderMaterial` que desenha um círculo de raio `r` no centro: `gl_FragColor = vec4(0,0,0, step(r, length((uv-.5)*vec2(aspect,1))))`. `r` vai de 1,2 a 0 em 14 quadros (fecha), troca-se o conteúdo (o inserto é um segundo grupo 2D sépia muito à frente do quadro, visível só no intervalo), `r` abre de 0 a 1,2 em 14 quadros. O inserto é um grupo `THREE.Group` com `Mesh` planos de canvas sépia, formas `ShapeGeometry`/`PlaneGeometry`, silhuetas (círculo + retângulo preto `#1a1612`), luzes `CircleGeometry` com pulso `0.8+0.2*sin(t*4)`, tremor da janela `aj.tremor(t,24,5)*2px`.
12. Câmera de voo: lista de "paradas" `{t, alvo:[x,y], zoom, rot}`; posição por `aj.chave` entre paradas com `inOut`; whip pan = interpolação de 8 a 12 quadros (0,27 a 0,4 s) com easing `inOut` e desfoque de movimento (acumule 6 a 8 sub-quadros: chame `atualizar(t - k*dt)` e some as imagens com `AccumulationBuffer`/render para alvo e média; simples: `renderer` de 6 passes com `alpha=1/6` num `WebGLRenderTarget`), ativo só nos quadros da whip. Push lento: `zoom *= 1 + 0.06*prog` dentro de cada parada. Deriva: `aj.tremor(t, 0.5, 2)` * 20 px, rotação ±0,5 graus. Distância da câmera: `d = d0 / zoom`; `camera.position.set(x, y, d)`; `camera.rotation.z = rot`.
13. Pós-processamento (opcional, `ctx.compor`): `EffectComposer` com `ShaderPass` próprio: vinheta (`1 - smoothstep(.3,.95, length(uv-.5)*1.3)*.55`), grão animado (`fract(sin(dot(uv+tt, vec2(12.9898,78.233)))*43758.5453)` * 0,05, `tt` = `floor(t*30)`), cintilação (`1 + 0.02*noise(t*10)`), aberração cromática de 1 px nas bordas (amostrar R e B com `uv ± dir*0.0005*dist`), desfoque simples (separável) fora do foco, poça de luz (`mix(1., 1.25, smoothstep(.6,0., length(uv-lampPos)))`, `lampPos` = projeção do ponto do assunto, `aj.chave` lento). Falha do título: ShaderPass com `rgbSplit = 12px`, fatias horizontais (`floor(uv.y*8)` com `rng`), rajada de ruído branco, 4 a 6 quadros.
14. Revelação da rede: câmera vai a `zoom = 0.25` (d ≈ 67) com `ease.out` em 2,5 a 4 s; todos os cartões já existem desde o começo, mas permanecem invisíveis (`visible = false`/escala 0) até a sua batida, e depois ficam no lugar. Todos os fios continuam desenhados.
15. Sincronia: para cada evento `t0 = aj.quando('palavra', palavras) - 2/30` calculado no `criar` (ou no topo do arquivo). Se a palavra não existir (TTS mudou a forma), caia para um tempo estimado e avise no log. Eventos de batida grande (início de frase) usam `aj.quando` da primeira palavra da frase.
16. Fotos/dados: nunca gere pessoas reais; use objetos (relógio, trilho, carta, plataforma), lugares e silhuetas desenhadas por canvas. Imagens externas vão em `assets/` com licença livre (Poly Haven, Kenney, Quaternius, ambientCG, Wikimedia Commons só com licença checada); créditos em `assets/CREDITOS.txt`.

## Checklist do crítico
- O primeiro quadro é um YEAR_CARD com ano rolando e os últimos quadros são o título vermelho e depois preto?
- Cada lugar citado ganha alfinete na palavra (±3 quadros)? Cada pessoa/entidade citada ganha etiqueta ou cartão?
- A frase-chave de cada documento é sublinhada/circulada exatamente na palavra falada?
- Nenhum trecho com mais de 2,5 s sem evento novo? A câmera se move em todos os quadros?
- Texto de memorando legível em 1080p (60 a 70% da largura) e sem erros de digitação nas etiquetas?
- A NETWORK_REVEAL mostra todas as peças anteriores nas posições originais com todos os fios conectados?
- Cores só do conjunto (verde-azulado, creme, preto, vermelho)? Grão, cintilação, poça de luz e vinheta presentes?
- SEM legenda da narração, sem emoji, sem UI moderna, sem cara de vídeo de estoque? (não foi chamada `criarLegenda`)
- Áudio: voz clara, música com ducking, efeitos sutis, master ≈ -14 LUFS?
- Fatos e citações verificados; memorandos genéricos; nenhuma pessoa real gerada; nenhum logo de terceiros?
- Máx. 2 carimbos por minuto; 1 círculo + 1 sublinhado por documento; peças nunca mudam de lugar?
- Render determinístico (mesmo resultado duas vezes), 30 fps constantes?

Erros comuns a evitar: apresentação de slides com cortes entre imagens em tela cheia (é UM quadro com câmera); itens aparecendo fora da palavra; visual limpo digital sem grão/vinheta/luz; cores vivas, degradê, neon ou sans moderna nos títulos; legenda queimada; memorandos lotados (2 a 5 linhas, tipo grande); mover itens entre batidas; excesso de carimbos/círculos; pessoas reais geradas por IA, citações inventadas, afirmações sem fonte.

## Prompt pronto
```
Leia o guia estilos/vox-quadro-investigacao.md inteiro e a skill skills/video3d-motor/SKILL.md. Faça uma demo de 15 s (1920x1080, 30 fps) sobre <TEMA ORIGINAL com lugar, data e um documento>.
1) Escreva o roteiro (~35 palavras, fórmula de 8 passos) em roteiro.txt e rode `python voz.py roteiro.txt` (Edge TTS).
2) Planeje as batidas só com o vocabulário do guia e monte a cena em cena.js (three.js, tudo em função de t): quadro de 64x36 como plano com textura de canvas, cartões/etiquetas/memorando/fio com TubeGeometry+setDrawRange, círculo tremido por canvas, carimbo 1.6→0.96 em 4 quadros com tremor de câmera, íris por shader, pós-processamento com grão, cintilação, vinheta e poça de luz que acompanha o assunto.
3) Cada evento começa 2 quadros antes da palavra com aj.quando(...). NÃO use criarLegenda: este estilo não tem legenda da narração.
4) Fotos só de objetos/lugares/silhuetas, nunca pessoas reais. Sem logos nem falas de terceiros.
5) `node render.mjs --teste`, confira a folha, rode o "Checklist do crítico", corrija o que reprovar e gere o `node render.mjs` final.
```
