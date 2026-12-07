"""Narração grátis (Microsoft Edge TTS) + tempo de cada palavra para sincronizar a cena.

uso:  python voz.py roteiro.txt [--voz pt-BR-ThalitaMultilingualNeural] [--velocidade +10%]
gera: narracao.mp3, palavras.json  [{"palavra","ini","fim"}]  e atualiza config.json (duracao)
vozes boas: pt-BR-ThalitaMultilingualNeural, pt-BR-AntonioNeural, en-US-AndrewMultilingualNeural,
            es-MX-JorgeNeural, es-ES-XimenaNeural  (lista completa: edge-tts --list-voices)
"""
import argparse
import asyncio
import json
import pathlib
import sys

try:
    import edge_tts
except ImportError:
    sys.exit("Falta o edge-tts. Rode: pip install edge-tts")

RAIZ = pathlib.Path(__file__).resolve().parent


async def gerar(texto, voz, velocidade):
    com = edge_tts.Communicate(texto, voz, rate=velocidade, boundary="WordBoundary")
    audio = bytearray()
    palavras = []
    async for parte in com.stream():
        if parte["type"] == "audio":
            audio.extend(parte["data"])
        elif parte["type"] == "WordBoundary":
            ini = parte["offset"] / 1e7
            palavras.append({"palavra": parte["text"], "ini": round(ini, 3), "fim": round(ini + parte["duration"] / 1e7, 3)})
    return bytes(audio), palavras


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("roteiro")
    ap.add_argument("--voz", default="pt-BR-ThalitaMultilingualNeural")
    ap.add_argument("--velocidade", default="+8%")
    a = ap.parse_args()
    texto = pathlib.Path(a.roteiro).read_text(encoding="utf-8").strip()
    if not texto:
        sys.exit("roteiro vazio")
    audio, palavras = asyncio.run(gerar(texto, a.voz, a.velocidade))
    if not audio or not palavras:
        sys.exit("Edge TTS não devolveu áudio. Confira a internet e o nome da voz.")
    (RAIZ / "narracao.mp3").write_bytes(audio)
    (RAIZ / "palavras.json").write_text(json.dumps(palavras, ensure_ascii=False, indent=0), encoding="utf-8")
    cfg_arq = RAIZ / "config.json"
    cfg = json.loads(cfg_arq.read_text(encoding="utf-8")) if cfg_arq.exists() else {}
    cfg["duracao"] = round(palavras[-1]["fim"] + 0.8, 2)
    cfg_arq.write_text(json.dumps(cfg, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"narracao.mp3 ok | {len(palavras)} palavras | {cfg['duracao']} s | {len(palavras) / palavras[-1]['fim']:.1f} palavras/s")


if __name__ == "__main__":
    main()
