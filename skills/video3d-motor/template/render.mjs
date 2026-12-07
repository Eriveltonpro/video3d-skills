// Render quadro a quadro: abre a cena num navegador invisível, avança o tempo exato de cada quadro
// e manda as imagens direto pro ffmpeg. Resultado idêntico em qualquer PC, sem perder quadro.
//   node render.mjs                 -> video.mp4 completo
//   node render.mjs --teste         -> 3 s em resolução 1/2 + folha de contato (rápido, pra conferir)
//   node render.mjs --preview       -> abre a cena tocando no navegador (só pra olhar)
//   opções: --ini 2 --fim 6 --saida nome.mp4 --escala 0.5 --navegador chrome|msedge
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const arg = (n, p) => { const i = process.argv.indexOf('--' + n); return i < 0 ? p : (process.argv[i + 1] ?? true); };
const tem = n => process.argv.includes('--' + n);

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.hdr': 'application/octet-stream', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };

function servir() {
  return new Promise(ok => {
    const srv = http.createServer((req, res) => {
      const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (rel === '/favicon.ico') { res.writeHead(204); return res.end(); }
      const arq = path.join(RAIZ, rel === '/' ? 'index.html' : rel);
      if (!arq.startsWith(RAIZ) || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arq).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(arq).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => ok(srv));
  });
}

function encoderDeVideo() {
  try {
    const lista = execSync('ffmpeg -hide_banner -encoders', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    if (lista.includes('h264_nvenc')) {
      execSync('ffmpeg -hide_banner -loglevel error -f lavfi -i color=s=256x256:d=0.1 -c:v h264_nvenc -f null -', { stdio: 'ignore' });
      return ['-c:v', 'h264_nvenc', '-preset', 'p5', '-cq', '19'];
    }
  } catch {}
  return ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-threads', '4'];
}

async function abrirNavegador(chromium, visivel) {
  const pedido = arg('navegador', null);
  const canais = pedido ? [pedido] : ['msedge', 'chrome'];
  const flags = ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=d3d11', '--mute-audio', '--autoplay-policy=no-user-gesture-required'];
  for (const channel of canais) {
    try { return await chromium.launch({ channel, headless: !visivel, args: flags }); } catch {}
  }
  throw new Error('Nenhum Edge/Chrome encontrado. Instale o Google Chrome ou use --navegador chrome.');
}

const srv = await servir();
const url = `http://127.0.0.1:${srv.address().port}/`;
const { chromium } = await import('playwright-core');

if (tem('preview')) {
  const nav = await abrirNavegador(chromium, true);
  const pg = await nav.newPage({ viewport: { width: 540, height: 960 } });
  await pg.goto(url + '?preview');
  console.log('Preview aberto. Feche a janela para sair.');
  pg.on('close', () => { srv.close(); nav.close(); });
} else {
  const TESTE = tem('teste');
  const nav = await abrirNavegador(chromium, false);
  const pg = await nav.newPage();
  const erros = [], avisos = [];
  pg.on('pageerror', e => erros.push(e.message));
  pg.on('console', m => { if (m.type() === 'error') avisos.push(m.text()); });
  pg.on('response', r => { if (r.status() >= 400) avisos.push(`${r.status()} ${r.url()}`); });
  await pg.goto(url);
  await pg.waitForFunction(() => window.MOTOR?.pronto, null, { timeout: 120000 }).catch(() => {});
  if (erros.length) { console.error('ERRO NA CENA:\n' + erros.join('\n')); await nav.close(); srv.close(); process.exit(1); }

  const cfg = await pg.evaluate(() => window.MOTOR.config);
  const escala = Number(arg('escala', TESTE ? 0.5 : 1));
  const fps = cfg.fps;
  const ini = Number(arg('ini', 0));
  const fim = Math.min(cfg.duracao, Number(arg('fim', TESTE ? ini + 3 : cfg.duracao)));
  const total = Math.round((fim - ini) * fps);
  const saida = path.resolve(RAIZ, arg('saida', TESTE ? 'teste.mp4' : 'video.mp4'));
  const w = Math.round(cfg.largura * escala / 2) * 2, h = Math.round(cfg.altura * escala / 2) * 2;
  await pg.setViewportSize({ width: cfg.largura, height: cfg.altura });

  const narr = path.join(RAIZ, 'narracao.mp3');
  const mus = path.join(RAIZ, 'musica.mp3');
  const ent = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  const filtros = [`[0:v]scale=${w}:${h}:flags=lanczos,format=yuv420p[v]`];
  const mapas = ['-map', '[v]'];
  let n = 1;
  if (fs.existsSync(narr)) { ent.push('-ss', String(ini), '-t', String(fim - ini), '-i', narr); n++; }
  if (fs.existsSync(mus)) { ent.push('-stream_loop', '-1', '-ss', String(ini), '-t', String(fim - ini), '-i', mus); n++; }
  if (n === 2) { filtros.push('[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]'); mapas.push('-map', '[a]'); }
  if (n === 3) { filtros.push(`[2:a]volume=${cfg.volumeMusica ?? 0.12}[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`); mapas.push('-map', '[a]'); }
  if (n === 2 && !fs.existsSync(narr)) { filtros[1] = `[1:a]volume=${cfg.volumeMusica ?? 0.5},loudnorm=I=-14:TP=-1.5:LRA=11[a]`; }
  const args = [...ent, '-filter_complex', filtros.join(';'), ...mapas, ...encoderDeVideo(), '-r', String(fps)];
  if (n > 1) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-movflags', '+faststart', saida);

  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    const t = ini + i / fps;
    const dataUrl = await pg.evaluate(tt => window.MOTOR.quadro(tt), t);
    const buf = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % fps === 0 || i === total - 1) {
      const vel = (i + 1) / ((Date.now() - t0) / 1000);
      process.stdout.write(`\rquadro ${i + 1}/${total}  ${vel.toFixed(1)} q/s  `);
    }
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  console.log(`\npronto: ${saida}`);

  if (TESTE) {
    const folha = path.join(RAIZ, 'teste_folha.jpg');
    try {
      execSync(`ffmpeg -y -hide_banner -loglevel error -i "${saida}" -vf "fps=2,scale=270:-1,tile=6x1" -frames:v 1 "${folha}"`);
      console.log(`folha de contato: ${folha}`);
    } catch {}
  }
  if (erros.length) console.error('Avisos da cena:\n' + erros.join('\n'));
  await nav.close();
  srv.close();
}
