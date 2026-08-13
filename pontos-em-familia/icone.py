"""
Ícone do Pontos em Família.

**Este ícone é o desenho à mão da autora**, não uma reconstrução: uma medalha
com fita e um coração — o prémio, que é o que a ferramenta é. Substituiu o anel
de quatro arcos. A fotografia é limpa, vetorizada com potrace e montada no
quadrado do sistema.

O caminho está em `traco-medalha.txt`. Para refazer a partir da fotografia:
`python3 icone.py --refazer foto.jpeg`.

**Esta é a única ferramenta policromática**, e continua a ser: o desenho é
pintado em quatro faixas verticais, uma por cada acento do projeto — magenta,
laranja, roxo e turquesa. É o que a distingue à distância como ferramenta
principal, e o que impede as outras de se lhe parecerem. Como o desenho é um
traço só, a cor não se pode dar curva a curva: usam-se quatro `clipPath`.

Sistema do projeto: quadrado branco, cantos a 22% da largura, símbolo legível a
60 píxeis.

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

CORES = ["#E24B78", "#D97008", "#7B5BD6", "#12A594"]   # magenta, laranja, roxo, turquesa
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
    open("traco-medalha.txt", "w").write(f"{w} {h}\n{d}")
    print(f"traço vetorizado: {len(d)} caracteres")

linhas = open("traco-medalha.txt").read().split("\n")
w, h = map(int, linhas[0].split())
d = linhas[1]
k = OCUPA / max(w, h)
faixa = w / 4

recortes = "".join(
    f'<clipPath id="f{i}"><rect x="{i * faixa:.1f}" y="0" width="{faixa:.1f}" height="{h}"/></clipPath>'
    for i in range(4))
pinturas = "".join(
    f'<path d="{d}" fill="{c}" fill-rule="evenodd" clip-path="url(#f{i})"/>'
    for i, c in enumerate(CORES))

SVG = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
       f'<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
       f'<g transform="translate({(100 - w * k) / 2:.2f} {(100 - h * k) / 2:.2f}) scale({k:.5f})">'
       f'<defs>{recortes}</defs>{pinturas}</g></svg>')

open(SAIDA + ".svg", "w").write(SVG)
cairosvg.svg2png(url=SAIDA + ".svg", write_to=SAIDA + ".png", output_width=512, output_height=512)
Image.open(SAIDA + ".png").convert("RGB").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.svg, {SAIDA}.png (512) e {SAIDA}-60.png gerados — ver a prova a 60")
