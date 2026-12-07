---
name: estilo-extrator
description: Transforma 2 a 4 vídeos de referência de um canal num guia de estilo completo (roteiro, ritmo medido, arte, luz, câmera, som e receita three.js) para replicar o estilo por código. Use quando pedirem "replica o estilo deste canal", "quero fazer vídeo igual a este", "extrai o estilo", ou quando não houver guia pronto na pasta estilos/.
license: MIT
---

# estilo-extrator

Um estilo bom de copiar é feito de decisões medidas, não de adjetivos. Este fluxo mede o ritmo, olha cada plano e escreve um guia que qualquer agente consegue seguir.

## 1. Juntar referências
Peça (ou escolha) 2-4 vídeos **mais vistos** do canal, do mesmo formato (todos shorts ou todos longos).

## 2. Medir
```bash
python scripts/estudar_refs.py URL1 URL2 URL3 --saida refs/<estilo>
```
Gera por vídeo: `folha.jpg` (16 quadros ao longo do vídeo), `cortes.jpg` (1 quadro por plano), `legenda.txt` e em `medidas.json`: duração, nº de planos, **duração média de plano**, **palavras por segundo**, proporção. Arquivo local também vale no lugar da URL.

## 3. Olhar
Abra TODAS as folhas como imagem. Para cada vídeo anote: o que aparece no 1º segundo, como cada plano começa e termina, onde fica a legenda, que tipo de personagem, que materiais, de onde vem a luz, o que se mexe dentro do plano. Leia a legenda para entender a estrutura do roteiro (gancho, batidas, virada, final).

Dúvida num trecho? Extraia mais quadros só dele:
`ffmpeg -ss 12 -t 2 -i video.mp4 -vf "fps=8,scale=320:-2,tile=4x4" trecho.jpg`

## 4. Escrever o guia
Salve em `estilos/<estilo>.md` com estas seções, nessa ordem:

1. **Referências** – links estudados + aviso: estudar o estilo, não copiar personagens, roteiros ou marcas.
2. **Por que funciona** – gancho, ritmo, retenção (fatos observados).
3. **Formato** – proporção, duração, fps, legenda (fonte, tamanho, posição, quantas palavras por vez, cor de destaque).
4. **Roteiro** – estrutura por segundos, palavras/s medido, tom, tipo de virada + 1 exemplo original de ~20 s.
5. **Direção de arte** – paleta em hex, materiais, personagens, cenário, texturas.
6. **Luz** – tipo, direção, cor, sombra, névoa.
7. **Câmera** – movimentos, plano médio medido, lente (FOV), tipos de corte.
8. **Animação e tempo** – easing, como personagens se movem, sincronia com a fala.
9. **Som** – música, efeitos, volume.
10. **Componentes** – peças reutilizáveis do estilo (ex.: cartão de foto, carimbo, balão de fala, personagem) com aparência exata.
11. **Receita three.js** – como construir cada componente de verdade (geometria, material, shader, truque).
12. **Checklist do crítico** – erros típicos desse estilo.
13. **Prompt pronto** – bloco para colar no agente.

Use números medidos sempre que existir medida; marque como "estimado" o que não mediu.

## 5. Provar o guia
Abra um chat/projeto **novo**, passe só o guia e peça a demo de 15 s (skill `video3d-diretor`). Se o resultado não lembrar a referência, a culpa é do guia: corrija o guia (não só o vídeo) e repita.

## Prompt mestre (para quem usa sem as skills)
> Quero replicar o estilo destes vídeos com código em three.js, renderizado quadro a quadro. [descreva o estilo em 1-2 frases]. Analise como o roteiro é montado a partir de uma ideia, quantas palavras por segundo, como a câmera se move, quanto dura cada plano, como cada cena é dirigida, quando cada elemento aparece em relação à fala, a paleta e a iluminação. O estilo tem que ficar 1 para 1. Estude os vídeos e escreva um guia em markdown muito detalhado com receita técnica de cada elemento. Referências: [links]
