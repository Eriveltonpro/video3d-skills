"""Confere um vídeo renderizado: tela preta, imagem congelada, buraco no áudio, volume, e monta folhas para o crítico olhar.

uso:  python conferir.py video.mp4 [--palavras palavras.json]
saída: conferencia/folha_XX.jpg (quadros a cada 0,5 s com o tempo escrito) e conferencia/relatorio.json
"""
import argparse
import json
import pathlib
import re
import subprocess
import sys


def ff(args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-threads", "4", *args], capture_output=True, text=True,
                          encoding="utf-8", errors="replace").stderr


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--palavras", default=None)
    ap.add_argument("--passo", type=float, default=0.5)
    a = ap.parse_args()
    v = pathlib.Path(a.video)
    if not v.exists():
        sys.exit("vídeo não encontrado")
    out = v.parent / "conferencia"
    out.mkdir(exist_ok=True)
    for f in out.glob("folha_*.jpg"):
        f.unlink()

    info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height",
                                      "-of", "json", str(v)], capture_output=True, text=True).stdout)
    dur = float(info["format"]["duration"])
    tem_audio = any(s.get("codec_type") == "audio" for s in info["streams"])

    log = ff(["-i", str(v), "-vf", "blackdetect=d=0.2:pix_th=0.08,freezedetect=n=0.003:d=1.5", "-an", "-f", "null", "-"])
    pretos = [(float(a_), float(b)) for a_, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", log)]
    congel = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", log)]

    problemas = []
    if pretos:
        problemas.append(f"tela preta em {[f'{x:.1f}-{y:.1f}s' for x, y in pretos]}")
    if congel:
        problemas.append(f"imagem parada (>1,5 s sem mudar nada) a partir de {[f'{x:.1f}s' for x in congel]}")

    rel = {"video": str(v), "duracao_s": round(dur, 2), "audio": tem_audio}
    if tem_audio:
        alog = ff(["-i", str(v), "-af", "silencedetect=n=-45dB:d=0.7,ebur128", "-vn", "-f", "null", "-"])
        sil = re.findall(r"silence_start: ([\d.]+)", alog)
        sil = [float(s) for s in sil if 0.3 < float(s) < dur - 1.0]
        lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", alog)
        rel["lufs"] = float(lufs[-1]) if lufs else None
        if sil:
            problemas.append(f"buraco no áudio em {[f'{s:.1f}s' for s in sil]}")
        if rel["lufs"] is not None and not (-18 <= rel["lufs"] <= -11):
            problemas.append(f"volume {rel['lufs']} LUFS (ideal -16 a -13 para redes)")
    else:
        problemas.append("vídeo sem áudio")

    fonte = "font='Arial'" if sys.platform != "win32" else "fontfile='C\\:/Windows/Fonts/arialbd.ttf'"
    ff(["-y", "-loglevel", "error", "-i", str(v), "-vf",
        f"fps=1/{a.passo},scale=270:-2,drawtext={fonte}:text='%{{pts\\:hms}}':x=6:y=6:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6,"
        f"tile=6x2:padding=4", str(out / "folha_%02d.jpg")])
    folhas = sorted(str(p) for p in out.glob("folha_*.jpg"))

    if a.palavras and pathlib.Path(a.palavras).exists():
        pal = json.loads(pathlib.Path(a.palavras).read_text(encoding="utf-8"))
        if pal and pal[-1]["fim"] > dur + 0.1:
            problemas.append(f"narração ({pal[-1]['fim']:.1f}s) passa do fim do vídeo ({dur:.1f}s)")
        rel["roteiro_por_folha"] = [
            " ".join(p["palavra"] for p in pal if i * a.passo * 12 <= p["ini"] < (i + 1) * a.passo * 12)
            for i in range(len(folhas))
        ]

    rel.update({"problemas_automaticos": problemas, "folhas": folhas})
    (out / "relatorio.json").write_text(json.dumps(rel, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(rel, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
