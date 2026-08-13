"""
Ícone da Rotina da manhã e da noite.

**Este ícone é o desenho à mão da autora**, não uma reconstrução: a lua e o sol,
cada um com o seu coração — a manhã e a noite, que são as duas metades da
ferramenta. A fotografia é limpa, vetorizada com potrace e montada no quadrado
do sistema.

O caminho está em `traco-rotina.txt`. Para refazer a partir da fotografia:
`python3 icone.py --refazer foto.jpeg`.

Sistema do projeto: quadrado branco, cantos a 22% da largura, símbolo legível a
60 píxeis, uma só cor — laranja #D97008.

O desenho é mais largo do que alto (cerca de 1,3 para 1), por isso ocupa 86% da
largura do quadrado e sobra margem em cima e em baixo. É o que mantém a mancha
com o mesmo peso dos outros ícones, que são mais quadrados.

Notas de vetorização de desenhos à mão:
  · **Corrigir a iluminação** — dividir pelo fundo desfocado e aplicar Otsu — em
    vez de limiar adaptativo, que esvazia áreas cheias.
  · **Reduzir a resolução antes de traçar**, senão o grão do papel produz
    milhares de segmentos invisíveis.
  · **Engrossar o traço**, que vetorizado tal e qual desaparece a 60 píxeis.

Precisa de: pip install potracer opencv-python-headless cairosvg pillow
"""
import sys
import cairosvg
from PIL import Image

LARANJA = "#D97008"
SAIDA = "icone"
OCUPA = 86
DILATA = 9


def vetorizar(foto):
    import numpy as np, cv2, potrace

    g = np.array(Image.open(foto).convert("L")).astype(np.float32)
    fundo = cv2.GaussianBlur(g, (0, 0), 60)
    norm = np.clip(g / (fundo + 1e-6) * 255, 0, 255).astype(np.uint8)
    _, b = cv2.threshold(norm, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    tinta = b == 0

    n, lab, stats, _ = cv2.connectedComponentsWithStats((tinta * 255).astype(np.uint8), 8)
    limpo = np.zeros_like(tinta)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] > 800:
            limpo |= (lab == i)

    ys, xs = np.where(limpo)
    m = 14
    rec = limpo[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
    r = cv2.dilate((rec.astype(np.uint8) * 255),
                   cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (DILATA, DILATA)))
    r = cv2.medianBlur(cv2.resize(r, (0, 0), fx=0.30, fy=0.30, interpolation=cv2.INTER_AREA), 5)
    h, w = r.shape

    partes = []
    for c in potrace.Bitmap(255 - r, blacklevel=0.5).trace(
            turdsize=8, alphamax=1.0, opttolerance=0.6):
        d = f"M{c.start_point.x:.1f} {c.start_point.y:.1f}"
        for s in c:
            if s.is_corner:
                d += f"L{s.c.x:.1f} {s.c.y:.1f}L{s.end_point.x:.1f} {s.end_point.y:.1f}"
            else:
                d += (f"C{s.c1.x:.1f} {s.c1.y:.1f} {s.c2.x:.1f} {s.c2.y:.1f}"
                      f" {s.end_point.x:.1f} {s.end_point.y:.1f}")
        partes.append(d + "Z")
    return "".join(partes), w, h


if len(sys.argv) > 2 and sys.argv[1] == "--refazer":
    d, w, h = vetorizar(sys.argv[2])
    open("traco-rotina.txt", "w").write(f"{w} {h}\n{d}")
    print(f"traço vetorizado: {len(d)} caracteres")

linhas = open("traco-rotina.txt").read().split("\n")
w, h = map(int, linhas[0].split())
d = linhas[1]
k = OCUPA / max(w, h)

SVG = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
       f'<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
       f'<g transform="translate({(100 - w * k) / 2:.2f} {(100 - h * k) / 2:.2f}) '
       f'scale({k:.5f})" fill="{LARANJA}" fill-rule="evenodd"><path d="{d}"/></g></svg>')

open(SAIDA + ".svg", "w").write(SVG)
cairosvg.svg2png(url=SAIDA + ".svg", write_to=SAIDA + ".png", output_width=512, output_height=512)
Image.open(SAIDA + ".png").convert("RGB").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.svg, {SAIDA}.png (512) e {SAIDA}-60.png gerados — ver a prova a 60")
