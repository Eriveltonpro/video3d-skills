"""Estuda vídeos de referência para extrair um estilo: baixa em baixa resolução, mede cortes e ritmo da fala,
tira quadros-chave e monta folhas de contato para o agente olhar.

uso:  python estudar_refs.py URL_OU_ARQUIVO [URL2 ...] --saida refs/meu-estilo
saída por vídeo:  <id>/folha.jpg (16 quadros), <id>/cortes.jpg (1 quadro por plano), <id>/legenda.txt
e um medidas.json com: duração, nº de planos, duração média de plano, palavras por segundo, proporção.
Requer: yt-dlp e ffmpeg no PATH. Os vídeos baixados são apagados no fim (use --manter para guardar).
"""
import argparse
import json
import pathlib
import re
import shutil
import subprocess
import sys


def rodar(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **kw)


def baixar(url, pasta):
    if pathlib.Path(url).exists():
        return pathlib.Path(url), None
    tmpl = str(pasta / "%(id)s.%(ext)s")
    r = rodar(["yt-dlp", "--no-update", "-q", "--no-playlist", "-f", "bv*[height<=720][height>=360]+ba/b[height<=720][height>=360]/b[height<=720]/worst",
               "--merge-output-format", "mp4", "-o", tmpl, "--print", "after_move:filepath", url])
    rodar(["yt-dlp", "--no-update", "-q", "--no-playlist", "--skip-download", "--ignore-errors", "--write-auto-subs",
           "--write-subs", "--sub-langs", "pt-orig,en-orig,es-orig,pt,en,es", "--sub-format", "vtt", "-o", tmpl, url])
    caminho = (r.stdout.strip().splitlines() or [""])[-1]
    if not caminho or not pathlib.Path(caminho).exists():
        print(f"falhou: {url}\n{r.stderr[-400:]}")
        return None, None
    p = pathlib.Path(caminho)
    vtts = sorted(pasta.glob(p.stem + "*.vtt"))
    return p, (vtts[0] if vtts else None)


def duracao(video):
    r = rodar(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=width,height,r_frame_rate", "-of", "json", str(video)])
    j = json.loads(r.stdout or "{}")
    s = next((x for x in j.get("streams", []) if x.get("width")), {})
    n, d = (s.get("r_frame_rate", "30/1") + "/1").split("/")[:2]
    fps = float(n) / float(d or 1) if float(d or 1) else 30.0
    return float(j.get("format", {}).get("duration", 0)), s.get("width", 0), s.get("height", 0), fps


def cortes(video, limiar):
    r = rodar(["ffmpeg", "-hide_banner", "-threads", "4", "-i", str(video), "-an", "-vf",
               f"select='gt(scene,{limiar})',showinfo", "-f", "null", "-"])
    return [float(m) for m in re.findall(r"pts_time:([\d.]+)", r.stderr)]


def texto_vtt(vtt):
    linhas, ant, tempos = [], "", []
    for l in pathlib.Path(vtt).read_text(encoding="utf-8", errors="replace").splitlines():
        m = re.match(r"(\d+):(\d+):([\d.]+) --> (\d+):(\d+):([\d.]+)", l)
        if m:
            h, mi, s = m.group(4), m.group(5), m.group(6)
            tempos.append(int(h) * 3600 + int(mi) * 60 + float(s))
            continue
        if "-->" in l or not l.strip() or l.startswith(("WEBVTT", "Kind", "Language")):
            continue
        l = re.sub(r"<[^>]+>", "", l).strip()
        if l and l != ant:
            linhas.append(l)
            ant = l
    return " ".join(linhas), (max(tempos) if tempos else 0)


def folha(video, dur, destino, n=16):
    passo = max(dur / n, 0.1)
    rodar(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "4", "-i", str(video), "-vf",
           f"fps=1/{passo:.3f},scale=320:-2,tile=4x4:padding=4", "-frames:v", "1", str(destino)])


def folha_cortes(video, ts, destino, fps):
    if not ts:
        return
    quadros = sorted({round((t + 0.1) * fps) for t in ts[:24]})
    sel = "+".join(f"eq(n\\,{q})" for q in quadros)
    rodar(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "4", "-i", str(video), "-vf",
           f"select='{sel}',scale=240:-2,tile=6x4:padding=4", "-frames:v", "1", "-vsync", "vfr", str(destino)])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("fontes", nargs="+")
    ap.add_argument("--saida", default="refs/estilo")
    ap.add_argument("--limiar", type=float, default=0.3, help="sensibilidade de corte (0.2 = mais cortes)")
    ap.add_argument("--manter", action="store_true")
    a = ap.parse_args()
    for prog in ("yt-dlp", "ffmpeg", "ffprobe"):
        if not shutil.which(prog):
            sys.exit(f"Falta {prog} no PATH.")
    saida = pathlib.Path(a.saida)
    tmp = saida / "_videos"
    tmp.mkdir(parents=True, exist_ok=True)
    medidas = []
    for fonte in a.fontes:
        video, vtt = baixar(fonte, tmp)
        if not video:
            continue
        pasta = saida / video.stem
        pasta.mkdir(exist_ok=True)
        dur, w, h, fps = duracao(video)
        ts = cortes(video, a.limiar)
        folha(video, dur, pasta / "folha.jpg")
        folha_cortes(video, [0.0] + ts, pasta / "cortes.jpg", fps)
        info = {"fonte": fonte, "id": video.stem, "duracao_s": round(dur, 1), "proporcao": f"{w}x{h}",
                "planos": len(ts) + 1, "plano_medio_s": round(dur / (len(ts) + 1), 2)}
        if vtt:
            txt, fim = texto_vtt(vtt)
            (pasta / "legenda.txt").write_text(txt, encoding="utf-8")
            pal = len(txt.split())
            info.update({"palavras": pal, "palavras_por_s": round(pal / max(fim, 1), 2)})
        medidas.append(info)
        print(json.dumps(info, ensure_ascii=False))
    (saida / "medidas.json").write_text(json.dumps(medidas, ensure_ascii=False, indent=2), encoding="utf-8")
    if not a.manter:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"\nPronto. Olhe as folhas em {saida}/*/folha.jpg e cortes.jpg e leia medidas.json.")


if __name__ == "__main__":
    main()
