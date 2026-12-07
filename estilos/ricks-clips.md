# Estilo Ricks Clips

Guia para um agente de IA (Claude Code, Antigravity) recriar o estilo "bonecos palito desenhados à mão dentro de cenário 3D pintado" gerando uma cena three.js renderizada quadro a quadro (nenhuma IA de vídeo envolvida).

## Referências
- Canal: https://www.youtube.com/@RicksClips3000/shorts
- Vídeo 1 estudado: https://www.youtube.com/watch?v=VS1Z_Q-Klt8 (aprox. 36 mi de views na data do estudo, 07/12/2026)
- Vídeo 2 estudado: https://www.youtube.com/watch?v=7xS87iActkU (aprox. 33 mi de views)
- Método: baixei os 2 Shorts em 480p, extraí 14 quadros de cada em mosaico, li a legenda automática e medi ritmo de fala e de cortes.
- Aviso: estude o ESTILO (linguagem visual, estrutura, ritmo). Não copie personagens, roteiros, falas, nome ou marca do canal. Invente seus próprios personagens, histórias e cenários.
- Limite do estudo: só baixei vídeo, sem faixa de áudio. Sobre som, só dá para afirmar o que as legendas automáticas marcam como [music].

## Por que funciona (fatos observados)
- Gancho na 1a frase, sem saudação, sem logo: uma imagem absurda e concreta ("um objeto + uma instrução estranha"). Nos 2 vídeos a primeira frase é uma ação de um personagem com um objeto específico e um número ou ordem inusitada.
- Em 0 a 7 s a frase seguinte cria a pergunta aberta ("por que isso?"). Em ambos os vídeos aparece o conectivo "You see," por volta de 6 a 7 s, que marca a virada para explicar o contexto.
- Estrutura de zombaria seguida de vingança: o herói é ridicularizado (todos riem) e a história prova que ele estava certo. É o motor emocional dos 2 vídeos.
- O final é a explicação mecânica do mistério revelada na última frase (a jarra era um sismógrafo; os trilhos perfeitos entortam no calor). Não tem pedido de like, inscrição nem despedida: o último segundo é o fato.
- Ritmo de fala alto e constante: 3,77 palavras/s (237 palavras em 62,9 s) e 3,49 palavras/s (221 palavras em 63,3 s), medidas por legenda automática com linhas deduplicadas. Não há silêncio nem respiro longo.
- Visual muda a cada poucos segundos e a câmera nunca para (ver Câmera). O olho sempre tem algo novo, e o boneco simples dá rosto expressivo que o espectador lê rápido.
- Legenda palavra por palavra grande no meio-baixo da tela segura quem assiste sem som.
- Títulos seguem o padrão "O/Por que + objeto ou ideia + promessa de curiosidade" (ex.: um objeto antigo que avisou um império; por que ferrovias perfeitas não funcionam).

## Formato
- Proporção 9:16 vertical (fonte 1080x1920, medi em 480x854), 30 fps.
- Duração dos 2 vídeos: 64,8 s e 65,2 s. Alvo da demo do kit: 15 s (mesma estrutura, comprimida).
- Legendas: SIM, queimadas no vídeo, uma palavra por vez (estilo karaokê), a cerca de 70% da altura do quadro (y medido ~603 de 854). Texto branco, fonte sans bold grossa em caixa normal, contorno preto grosso, leve sombra. Palavra aparece e é trocada pela próxima sem animação longa.
- Sem moldura, sem barra, sem marca d'água visível nos quadros estudados.

## Roteiro
Estrutura medida (vídeo da jarra, 63 s de fala):
- 0,0 a 6,7 s: gancho (objeto + instrução estranha + reação de riso da corte).
- 6,7 a 16 s: contexto ("You see, ..." descreve o objeto/regra do mundo).
- 16 a 32 s: zombaria. O personagem é humilhado e expulso, sua teoria é ridicularizada.
- 32 a 47 s: virada. O fenômeno acontece, ele alerta, ninguém acredita, e o desastre ocorre (palácio vira escombros no dia seguinte).
- 47 a 63 s: revelação técnica do mecanismo e fecho com a consequência (um fato, sem moral explícita).
Vídeo dos trilhos (65 s): mesmo padrão com dois lados rivais, comparação lado a lado e o fecho do castigo (os trilhos perfeitos entortam como cobra quando o calor fecha as folgas, justo quando o trem entra). Frases curtas, uma ideia por frase.
- Palavras por segundo: 3,5 a 3,8. Para 15 s, use 52 a 57 palavras.
- Tom: narrador de contador de histórias, coloquial, ironia seca, 2a pessoa pouco usada; discurso direto curto de personagens ("Você está arruinando minha ferrovia") dentro da narração.
- Virada final: "o ridicularizado tinha razão" + causa física concreta. Sem CTA.

Exemplo ORIGINAL (tema inventado, aprox. 20 s, 70 palavras):
"O faroleiro da ilha apagou a luz bem na noite de tempestade. O vilarejo inteiro gritou que ele era louco. Mas ele tinha percebido uma coisa: o brilho do farol atraía os navios para as pedras, não para longe delas. Os marinheiros riram e jogaram uma pedra na janela dele. Naquela madrugada, três barcos escuros passaram bem no meio da baía. No dia seguinte, a luz antiga estava de volta, e o mapa das rochas mudou de lugar."

## Direção de arte
- Personagem: boneco palito 2D desenhado à mão. Cabeça = círculo branco com contorno preto fino e levemente irregular; olhos = dois pontos pretos ou círculos com pupila; sobrancelhas e boca de 1 a 3 traços dão toda a emoção (raiva, riso, suor). Corpo = forma de "feijão/colete" chapada na cor da roupa (colete, paletó, casaco), pernas e braços finos pretos (palito). Chapéu e acessórios simples e de silhueta clara (cartola, boina listrada, chapéu-coco, óculos, bigode).
- Cenário: 3D realista-estilizado, de aparência de motor de jogo, cores saturadas e texturas "pintadas" (rocha, madeira, trilho, pedra). Pontos de luz brilhantes, ouro, bandeirolas, multidão de bonequinhos repetidos no fundo, grandes escalas (canyon, castelo, salão com colunas).
- Paleta estimada dos quadros (verificar pela imagem, não é medição exata):
  - Céu azul `#3A74E0` a `#8CC0F0`; noite azul escuro `#1A2A5E`
  - Canyon/terra laranja `#D9692A`, vermelho-ferrugem `#B8431E`, sombra `#6B2A1A`
  - Ouro/latão `#E8B02A`; vermelho trono `#B3282D`; azul-royal tapete `#2B3E7F`
  - Pedra de castelo `#7A8394`; rosa de destaque (trilho/aviso) `#E85CA0`; verde-água de colete `#1F9E8F`
  - Contorno do boneco `#111111`; branco da cabeça `#FFFFFF`
- Contraste: o boneco branco claro destaca de qualquer fundo saturado. Mantenha figuras chapadas e cenário volumétrico, para ler a diferença de camada.
- Objeto-herói do vídeo aparece grande, em close, tipicamente metálico ou dourado.

## Luz
- Luz de sol quente e direcional forte, baixa (golden hour) em vários planos; contraluz com sol no horizonte e raios; cena noturna com lua e luz azul-roxa fria + tochas laranja pontuais.
- Sombras suaves e longas no chão; boneco 2D recebe uma sombra elíptica falsa no chão para "pousar" no cenário.
- Névoa/ar: leve atmosfera azulada em profundidade (canyon, pátio), bloom em luzes quentes, cenas internas com luz de vela dourada.
- Céu: gradiente com nuvens grandes (HDRI diurno ou domo de gradiente). Uma cena ou outra tem exposição estourada intencional para transição.

## Câmera
- Câmera em movimento contínuo quase o tempo todo (travelling para frente sobre trilhos, voo sobre canyon, órbita ao redor do objeto, push-in no rosto).
- Cortes duros são raros. Medi mudanças de cena por detecção automática: com limiar sensível (0,08) foram 24 mudanças em 65 s (aprox. 2,6 s) e 13 em 65 s (aprox. 4,6 s); com limiar 0,15 só 4 em cada vídeo. Conclusão: planos de 2,5 a 5 s com transição por movimento de câmera/whip/zoom, quase sem corte seco.
- Ângulo baixo (câmera perto do chão olhando o boneco de baixo para cima) é comum, e topos de plano geral amplo para escala.
- Lente: FOV vertical alto em 9:16 (usar 60 a 80 graus) com leve distorção de grande angular. Planos de objeto-herói com FOV baixo (30 a 40).
- Trocas: um close no rosto do boneco entre dois planos de ambiente.

## Animação e tempo
- Personagens se movem pouco: 2D chapado, poses estáticas com pequenas oscilações (respirar), expressão trocada por troca de boca/sobrancelha, não por morph suave. Andar = pernas palito alternando, quicando 2 a 3 px por passo.
- Contorno "treme" (line boil): redesenhado a 8 a 12 fps mesmo com o vídeo em 30 fps, dá a sensação de desenho à mão.
- Objetos do cenário têm física simples e exagerada (bolas caindo, pêndulo, trilho entortando como cobra). Movimento de câmera é o que dá ritmo.
- Sincronia: cada frase da narração corresponde a 1 plano ou 1 ação visível (chega a cada 2 a 3 s). A palavra falada sincroniza com a legenda palavra-a-palavra. O gesto do boneco acontece antes da fala da reação.

## Som
- Narração contínua sem pausas, voz masculina grave expressiva (descrição geral; não medi áudio).
- As legendas automáticas marcam [music] nos 2 vídeos em momentos-chave (por volta de 50 a 60 s: revelação), indicando música instrumental sob a narração que sobe na virada.
- Efeitos: sugeridos (não medidos): risadas de multidão, "whoosh" de transição, impactos graves na revelação. Use CC0 (Kenney audio, Freesound CC0).

## Receita three.js
Tudo determinístico: `t = frame / fps`, nada de `Date.now()` nem `requestAnimationFrame` no render final. Renderizar PNG por quadro (1080x1920, 30 fps) e montar com ffmpeg `h264_nvenc`.

1. Cena: `THREE.Scene` + `WebGLRenderer({antialias:true, preserveDrawingBuffer:true})`, `toneMapping = ACESFilmicToneMapping`, `outputColorSpace = SRGBColorSpace`, shadows `PCFSoftShadowMap`.
2. Cenário "pintado": geometria simples (planos subdivididos, caixas, cilindros) com `MeshStandardMaterial` e textura albedo CC0 (Poly Haven: rock, sand, wood, brick; todas CC0) passadas por um filtro de pintura (posterizar/blur leve numa canvas 2D antes de criar a textura). Para visual mais ilustrado, `MeshToonMaterial` com `gradientMap` de 3 tons. Normal map com intensidade baixa (0,3).
3. Boneco palito (recomendado: billboard 2D):
   - Desenhar o boneco inteiro em `CanvasTexture` 512x1024 (cabeça, colete, braços, pernas) via Canvas2D, linhas com `lineWidth` 6 a 8 e pequeno jitter aleatório por ponto.
   - A cada 1/10 s (seed por `Math.floor(t*10)`) redesenhar com novo jitter. O contorno ferve como lápis.
   - `PlaneGeometry` com `MeshBasicMaterial({map, transparent:true, alphaTest:0.1})`; sempre virado para a câmera: `mesh.quaternion.copy(camera.quaternion)` (ou `lookAt` só no eixo Y para manter em pé no chão).
   - Alternativa 3D: cabeça `CircleGeometry` branca + contorno `Line2` (de `three/examples/jsm/lines`) preto; membros com `TubeGeometry` finos (raio 0,02) presos em juntas simples.
   - Sombra falsa: `CircleGeometry` achatada, `MeshBasicMaterial` preto com `opacity 0.35`, no chão sob o boneco.
4. Legenda: não usar texto 3D. Fazer um `<canvas>` 2D por quadro sobre o render: palavra atual a partir de uma lista `[{w,start,end}]`, fonte Anton/Montserrat ExtraBold (OFL) tamanho ~96 px em 1080 de largura, `strokeText` preto 14 px, `fillText` branco, posição y = 0,70 * altura. Composite no mesmo PNG.
5. Céu e luz: `HemisphereLight(0x9fc4ff, 0xb86a3a, 0.8)` + `DirectionalLight(0xffd7a0, 3)` baixo e lateral com `castShadow`; `scene.fog = new THREE.FogExp2(0x8fb8ee, 0.012)`. Poly Haven HDRI diurno como `scene.environment`.
6. Pós-processamento (EffectComposer): `UnrealBloomPass` (força 0,3, limiar 0,85), vinheta leve e correção de cor (saturação +15 a 25%, contraste +10%). Opcional: grão fino.
7. Câmera: `PerspectiveCamera(70, 9/16, 0.1, 500)`. Mover com `CatmullRomCurve3` (`curve.getPoint(ease(u))`) e `lookAt` num alvo animado. Para trilhos/estradas, repetir o segmento com `InstancedMesh`.
8. Multidão de fundo: `InstancedMesh` do mesmo billboard em escala pequena, com leve variação de cor por instância.
9. Recursos livres: Poly Haven (HDRI e texturas CC0), Quaternius e Kenney (modelos CC0 para castelo, trem, props), Kenney audio e Freesound CC0 para som. Mixamo só se a licença permitir o uso final, e nunca embutir arquivos Mixamo no kit para redistribuição.

## Checklist do crítico
- O primeiro segundo mostra o gancho (objeto absurdo + personagem), sem logo nem tela de título?
- Boneco palito parece desenhado à mão (contorno ferve e é fino), não um vetor perfeito?
- Cabeça branca separa do fundo em TODOS os planos (contraste)?
- Cenário é saturado, volumétrico, com luz de sol direcional e sombra longa, e não plano?
- Câmera nunca fica parada por mais de 1 s; transições por movimento, sem cortes secos em excesso?
- Legenda: uma palavra por vez, branca com contorno preto grosso, a 70% da altura, sem sair da área segura (margens 6% laterais)?
- Cada frase do roteiro tem sua imagem de apoio no mesmo segundo?
- Palavras por segundo entre 3,4 e 3,9; sem silêncio?
- O final entrega o fato/mecanismo, sem "like e inscreva-se"?
- Boneco se apoia no chão (sombra falsa, pés tocam o plano)? Sem flutuar?
- Sem texto cortado, sem personagens/falas copiados do canal original.

## Prompt pronto
Cole no agente junto com este guia:

"Leia este guia (estilo Ricks Clips) e faça uma demo de 15 s sobre <TEMA>. Use three.js, renderize quadro a quadro em 1080x1920 a 30 fps (tempo = frame/fps, sem relógio real), monte com ffmpeg h264_nvenc. Escreva o roteiro original (52 a 57 palavras, gancho na 1a frase, 'virada' em torno de 5 s, revelação final sem CTA), construa o boneco palito billboard com contorno trêmulo, cenário 3D pintado saturado com luz quente baixa, câmera sempre em movimento, legenda palavra por palavra branca com contorno preto a 70% da altura. Ao final rode o checklist do crítico do guia sobre 8 quadros do render e corrija o que falhar. Use só recursos CC0 (Poly Haven, Quaternius, Kenney)."
