# Estilo Fern

Guia para um agente de IA (Claude Code, Antigravity) recriar o estilo "documentário narrado com 3D, mapas animados e câmera que conta a história" gerando cenas three.js renderizadas quadro a quadro (nenhuma IA de vídeo envolvida).

## Referências
- Canal: https://www.youtube.com/@Fern-tv (não tem aba de Shorts; é vídeo longo horizontal, aprox. 2:1)
- Vídeo 1 estudado: https://www.youtube.com/watch?v=d61n1isTfeo ("Why El Mencho Was So Hard to Catch", 1550 s, aprox. 9,8 mi de views na data do estudo, 07/12/2026)
- Vídeo 2 estudado: https://www.youtube.com/watch?v=PSHQ_MuxxNw ("The Bank Heist of the Century", 1353 s, aprox. 6,6 mi de views)
- Método: baixei só os primeiros 420 s de cada um em 480p, extraí 16 quadros espaçados em mosaico, medi corte por detecção de cena e ritmo de fala pela legenda automática (vídeo completo).
- Aviso: estude o ESTILO. Não copie personagens, roteiros, falas, nome, marca nem os casos reais tratados. Os temas do canal envolvem crimes reais; para o kit, use histórias FICTÍCIAS ou de domínio público e nunca acuse pessoas reais.
- Limites do estudo: só vídeo, sem faixa de áudio. Sobre o som só afirmo marcações [music] das legendas. Só vi os 420 s iniciais de cada vídeo.
- Observação importante: a premissa "manequins sem rosto" NÃO foi o que vi nos 2 vídeos. Vi personagens 3D realistas COM rosto (mulher de fones, criança, homem de terno), alternados com figuras de costas, de máscara, em silhueta, só mãos, e câmeras de segurança infravermelhas. A versão "manequim sem rosto" neste guia é uma adaptação segura e de baixo custo, marcada como tal.

## Por que funciona (fatos observados)
- Começa por uma pessoa comum em um momento concreto, sem apresentação. No vídeo do assalto: aos 1,5 s "uma funcionária faz o turno da noite", aos 20,6 s surge o susto ("Espere. Isso é um helicóptero?"), e aos 25 a 27 s vem a promessa explícita do que o vídeo é ("um dos assaltos mais espetaculares da história").
- Entre 29 e 55 s a narração antecipa o que vai ocorrer (vários locais ao mesmo tempo, polícia superada, pista em uma lanchonete, fontes de pesquisa) para segurar o espectador por 20+ minutos. Depois entra música e título em cena (aprox. 59 a 78 s) e começa a cronologia ("23 de setembro de 2009...").
- Texto na tela: avisa que as animações são feitas por humanos (selo de autoria no começo), créditos de roteiro/edição em estilo de tela de investigação, capítulos numerados com título (ex.: "Capítulo 1 + local").
- Ritmo de fala calmo: 2,65 palavras/s nos 420 s iniciais (1114 palavras) e 2,5 palavras/s no vídeo todo (3858 palavras em 1544 s); 2,78 palavras/s no outro vídeo (3744 palavras em 1349 s).
- Muda de linguagem visual a cada 2 a 10 s para sustentar duração longa: mapa, 3D, imagem de arquivo, vídeo falso de CCTV, retrato com legenda, cartão de capítulo, imagens de objetos em close.
- Mapas animados com rotas em vermelho dão a sensação de "ver a investigação".

## Formato
- Proporção ampla ~2:1 (medi 854x428 em 480p, aspecto 427:214, sem tarja preta; o canal é horizontal). Para o kit use 1920x960 (2:1). 16:9 também serve, deixando sobra de enquadramento. 25 fps nos vídeos estudados.
- Duração dos vídeos estudados: 1349 s a 1550 s (22 a 26 min). Alvo da demo do kit: 15 s, como "abertura de documentário" (cena + mapa + cartão).
- Legendas: não vi legenda queimada de fala. Vi legendas de identificação (lower-third com nome e cargo do retrato, ex. foto + nome + função), rótulos em mapa, datas e números em destaque (data/hora, ano + nome do grupo + contagem). Fonte serifada/condensada branca com pequena sombra, discreta.
- Elementos de câmera de vigilância: HUD com moldura, data, "infrared enabled", código de câmera.
- Anúncio patrocinado em cartão com cor sólida (amarelo) aparece dentro dos 7 primeiros minutos: não reproduzir no kit.

## Roteiro
Estrutura medida (vídeo do assalto, primeiros 80 s):
- 0 a 15 s: protagonista anônimo em tarefa rotineira, detalhe sensorial (fones para bloquear barulho).
- 15 a 25 s: um som estranho (quebra de rotina) e uma pergunta curta de 2 a 5 palavras ("Wait." / "Is that...?").
- 25 a 55 s: promessa + preview de 4 elementos do caso + citação de que a pesquisa usou documentos judiciais.
- 55 a 78 s: respiro musical + título/crédito, e depois cronologia em data exata.
Depois disso é capítulo a capítulo, cada um aberto por data/local e mapa.
- Palavras por segundo: 2,5 a 2,8. Para 15 s, 38 a 42 palavras.
- Tom: narrador calmo, jornalístico, presente histórico ("Ela está contando notas"), frases curtas alternadas com frases longas de contexto, sem gíria.
- Virada: a pergunta ("e se aquele detalhe banal for a pista?"). Final do vídeo não analisado.

Exemplo ORIGINAL (tema inventado e fictício, aprox. 20 s, 52 palavras):
"Em uma noite de inverno, o guarda do último armazém do porto confere o relógio. Rotina. Mas hoje o ponteiro marca uma hora que não existe no turno dele. Do outro lado do cais, um farol se apaga sozinho. Este caso fictício começa com um relógio errado, e termina em um erro de cálculo maior que o porto inteiro."

## Direção de arte
- Tom geral: cinematográfico e frio, escuro com cor de acento. Contraste alto, graduação de cor estilo filme (teal e laranja, noite azulada, lavagem vermelha em momentos de tensão).
- Paleta estimada dos quadros (verificar na imagem):
  - Teal escuro `#0E2A33`, verde-musgo de capítulo `#1F5F3A`, preto azulado `#0B1526`
  - Pergaminho de mapa `#D9C9A0`, mar do mapa `#14424F`, rota/alerta vermelha `#C8302B`, lavagem vermelha de cena `#E8503A`
  - Madeira quente `#B8692F`, branco papel `#F2EDE0`, cinza infravermelho (monocromático)
- Linguagens visuais (cada uma é um "módulo"):
  1. Cena 3D realista com personagens (cabeças com cabelo, roupa real), muitas vezes parcialmente ocultos: de costas, em silhueta, máscara, só mãos no volante.
  2. Simulação de câmera de segurança: P&B/infravermelho, HUD de moldura, texto "Camera N", data, personagem em cinza.
  3. Mapa: pergaminho amassado com continentes, nomes de grupos em fonte condensada, rotas vermelhas animadas desenhando pontos de A a B e "retratos" em círculos com bordas manchadas de tinta.
  4. Cartão de capítulo: fundo verde manchado com textura de pincel e título em serifa clara.
  5. Retrato tipo documento (foto em P&B com legenda de nome e função).
  6. Objetos em close sobre mesa de madeira (lenços de papel, mala preta) com iluminação de estúdio e fundo preto.
  7. Ícones simples (chapéu/óculos de "espião") sobre fundo escuro texturizado, com lupa animada.
- ADAPTAÇÃO para o kit (marcada, não observada): personagens como manequins lisos sem rosto (cor bege `#D8D2C8` fosca), com roupa e props reais e legíveis (jaqueta, mala, fones, capacete). Dispensa rigging facial e deixa o foco na câmera e no ambiente.

## Luz
- Cinematográfica e dramática: uma luz-chave forte e direcional (lateral ou de baixo), fundo muito escuro, rim light azul ou teal, sombras profundas.
- Cenas urbanas noturnas: postes amarelos e semáforos como pontos de bokeh; interiores com luz de monitor azul-esverdeada; lavagem vermelha total em cenas de alarme ou tensão.
- Névoa e poeira no ar visíveis em feixes de luz (volumétrico leve).
- Câmera de segurança: contraste alto, brilho nos olhos e objetos quentes (efeito térmico), granulado.
- Sem HDRI diurno forte; ambiente escuro com poucas fontes.

## Câmera
- Cortes mais frequentes que os Shorts: detecção de cena (limiar 0,4) deu 128 cortes em 420 s no vídeo do assalto (aprox. 3,3 s por plano) e 38 cortes em 420 s no vídeo do mapa/cartéis (aprox. 10,8 s, com mapas e cartões longos). Com limiar 0,25: 2,2 s e 6,1 s por plano. Faixa útil: 2 a 6 s em ação 3D, até 10 s em mapa.
- Movimentos: dolly lento para frente, push-in em rosto/objeto, travelling lateral, panorâmica e voo sobre mapa; câmera subjetiva (mãos no volante, olhar para baixo).
- Enquadramento horizontal 2:1 com muito espaço escuro negativo para texto/legendas.
- Lente: FOV 35 a 55 graus (mais cinema, menos grande-angular), DOF raso em close, rack focus entre primeiro plano desfocado e personagem ao fundo.
- Transição principal: corte seco; também fade a preto entre capítulos e tela de título.

## Animação e tempo
- Personagens se movem pouco e de forma realista (andar, virar a cabeça, pegar objeto). O interesse vem da câmera e da edição, não da atuação.
- Mapas: rota desenha a linha de A a B em 1 a 2 s com `easeInOut`, retratos aparecem com leve zoom (scale 0,9 a 1,0) e manchas de tinta; números contam rápido.
- Textos de capítulo entram com fade de 0,4 s e saem em 0,4 s.
- Sincronia: o plano troca na frase (a cada 3 a 6 s); datas e nomes aparecem na tela exatamente quando citados.

## Som
- Narração calma contínua; trilha instrumental sob a voz com tensão (legendas marcam [music] a partir de ~15,7 s no vídeo do assalto, uma passagem só instrumental de ~59 a 78 s antes da cronologia).
- Efeitos sugeridos (não medidos): ambiente (vento, rádio), batidas graves em revelações, tom de alarme. CC0.

## Receita three.js
Tudo determinístico: `t = frame / fps`. Renderizar PNG por quadro (1920x960, 25 fps), montar com ffmpeg `h264_nvenc`. Faça módulos (um por linguagem visual) e uma lista de planos com duração e tipo.

1. Cena base noturna: `scene.background = new THREE.Color(0x0b1526)`, `FogExp2(0x0b1526, 0.02)`. Luz-chave `SpotLight(0xffd9a8, 80, 40, 0.5, 0.6)` com `castShadow`, rim `DirectionalLight(0x3aa6b8, 1.2)`, ambiente `HemisphereLight` fraca. Poste/semáforo como `PointLight` + esfera emissiva com bloom (bokeh).
2. Feixe volumétrico falso: `ConeGeometry` aberto com `ShaderMaterial` aditivo (`blending: AdditiveBlending`, alpha = `pow(1 - dist/raio, 2) * fresnel`) saindo do spot; poeira com `Points` flutuantes lentos.
3. Manequim sem rosto (adaptação): cabeça `SphereGeometry` achatada, pescoço cilindro, tronco `CapsuleGeometry` ou ExtrudeGeometry, membros `CapsuleGeometry` ligados por juntas (`Object3D` hierárquico), material `MeshStandardMaterial({color:0xd8d2c8, roughness:0.9})`. Roupa real e props legíveis (jaqueta = caixa arredondada com cor, mala = `RoundedBoxGeometry`, fones = torus). Poses por rotação das juntas em keyframes.
4. Fundos urbanos/armazém: caixas e planos com textura Poly Haven CC0 (concreto, asfalto, tijolo), poste, grade de ponte; Kenney/Quaternius CC0 para carros e props.
5. Mapa animado: plano com textura pergaminho (Poly Haven "paper"/"fabric" CC0) e mapa-múndi simplificado desenhado em canvas 2D (GeoJSON domínio público Natural Earth) como `CanvasTexture`. Rota: `TubeGeometry` de `CatmullRomCurve3` com `geometry.setDrawRange(0, n)` crescendo com `t`, `MeshBasicMaterial` vermelho `#c8302b`. Retrato: `CircleGeometry` com textura (sempre uma imagem sua/fictícia) e borda de tinta com `alphaMap`. Câmera voa sobre o mapa com `lookAt`.
6. Câmera de segurança: render em `WebGLRenderTarget`, passe de pós com `ShaderPass` que converte para luminância, ganho alto, scanlines e ruído (`rand(uv + t)`); HUD (canvas 2D): moldura, "CAM 03", data e "IR ON".
7. Cartão de capítulo: canvas 2D com fundo verde manchado (ruído + `globalCompositeOperation`), título em serifa (Playfair Display ou Cormorant, OFL).
8. Pós-processamento (EffectComposer): `UnrealBloomPass` (força 0,35, limiar 0,8), `BokehPass` quando houver DOF, `ShaderPass` custom de grão de filme (0,04), aberração cromática leve (0,0015) e vinheta (0,35), LUT de correção (teal e laranja). Faixa de aspecto de cinema 2,39:1 opcional.
9. Lista de planos: `shots = [{type:'scene3d'|'map'|'cctv'|'card', dur, camPath, text}]`, avaliar câmera por plano com `CatmullRomCurve3`. Cortes secos entre planos.
10. Recursos livres: Poly Haven (HDRI noturno, texturas), Quaternius e Kenney (props e carros CC0), Natural Earth (mapas, domínio público). Mixamo só se a licença permitir o uso final e sem redistribuir no kit.

## Checklist do crítico
- Abre com pessoa comum em ação concreta e rotina quebrada nos primeiros 20 s (não com título)?
- A promessa do vídeo aparece de forma explícita antes de 30 s?
- Existe uma troca de linguagem visual (3D, mapa, CCTV, cartão) a cada 2 a 10 s?
- Cenas 3D têm uma luz-chave forte, fundo escuro e névoa/feixes visíveis?
- Cor com acento teal/laranja ou vermelho de tensão, não plana e cinza?
- Mapa: rota desenha em 1 a 2 s com easing e retratos entram com leve zoom?
- Câmera sempre se move devagar (dolly/push-in/pan), sem tremor exagerado?
- Rosto: manequim liso sem feições; nenhum personagem real identificável; nenhum nome real acusado?
- Texto de tela (data, rótulo, capítulo) legível em 2:1 com margem segura de 5%?
- Palavras por segundo entre 2,4 e 2,9, sem corte brusco no meio de frase?

## Prompt pronto
Cole no agente junto com este guia:

"Leia este guia (estilo Fern) e faça uma demo de 15 s horizontal 2:1, 1920x960 a 25 fps, sobre <TEMA FICTÍCIO: um pequeno caso misterioso>. Use three.js, renderize quadro a quadro (tempo = frame/fps) e monte com ffmpeg h264_nvenc. Estrutura: 0 a 5 s pessoa anônima em rotina (manequim sem rosto, roupa e props legíveis), 5 a 9 s quebra de rotina e pergunta curta, 9 a 12 s mapa animado com rota vermelha e 1 retrato, 12 a 15 s cartão de capítulo. Roteiro original de 38 a 42 palavras, tom jornalístico calmo. Luz-chave forte com névoa e feixe volumétrico, grão, vinheta, bloom, colorização teal e laranja. Ao final rode o checklist do crítico sobre 8 quadros e corrija o que falhar. Use só recursos CC0 (Poly Haven, Quaternius, Kenney, Natural Earth)."
