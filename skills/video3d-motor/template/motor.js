import * as THREE from 'three';
import * as aj from './ajudantes.js';

const params = new URLSearchParams(location.search);
const PREVIEW = params.has('preview');

async function lerJson(caminho, padrao) {
  try {
    const r = await fetch(caminho, { cache: 'no-store' });
    return r.ok ? await r.json() : padrao;
  } catch { return padrao; }
}

const config = Object.assign(
  { largura: 1080, altura: 1920, fps: 30, duracao: 0, fundo: '#000000' },
  await lerJson('./config.json', {})
);
const palavras = await lerJson('./palavras.json', []);
if (!config.duracao) {
  config.duracao = palavras.length ? palavras[palavras.length - 1].fim + 0.8 : 10;
}

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(config.largura, config.altura, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(config.fundo);
document.body.appendChild(renderer.domElement);
if (PREVIEW) document.body.classList.add('preview');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, config.largura / config.altura, 0.05, 500);

const ctx = { THREE, renderer, scene, camera, config, palavras, aj, compor: null };
const cena = (await import('./cena.js?v=' + Date.now())).default;
await cena.criar(ctx);

function desenhar(t) {
  cena.atualizar(t, ctx);
  if (ctx.compor) ctx.compor.render(t);
  else renderer.render(scene, ctx.camera);
}

window.MOTOR = {
  config,
  seek(t) { desenhar(t); return true; },
  quadro(t, qualidade = 0.92) { desenhar(t); return renderer.domElement.toDataURL('image/jpeg', qualidade); },
  pronto: true,
};

if (PREVIEW) {
  const audio = new Audio('./narracao.mp3');
  let inicio = null;
  const tocar = () => { audio.currentTime = 0; audio.play().catch(() => {}); inicio = performance.now(); };
  addEventListener('click', tocar);
  tocar();
  const loop = () => {
    const t = inicio == null ? 0 : ((performance.now() - inicio) / 1000) % config.duracao;
    desenhar(t);
    requestAnimationFrame(loop);
  };
  loop();
} else {
  desenhar(0);
}
