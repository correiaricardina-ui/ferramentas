"""
Ícone da Agenda escolar e mochila.

**Este ícone é o desenho à mão da autora**, não uma reconstrução. A fotografia
é limpa, vetorizada com potrace e montada no quadrado do sistema — o traço que
aparece no telemóvel é o traço que saiu da caneta.

O caminho está guardado em `traco-mochila.txt` porque tem cerca de 5 KB e
tornaria este ficheiro ilegível. Para refazer a partir da fotografia original,
correr `python3 icone.py --refazer caminho/para/foto.jpeg`.

Sistema do projeto: quadrado branco, cantos a 22% da largura, símbolo legível a
60 píxeis, uma só cor — roxo #7B5BD6.

Três coisas que vieram das provas a 60 píxeis, e que valem para qualquer
desenho à mão que se vetorize:
  · **Reduzir a resolução antes de traçar.** A 1500 píxeis, o grão do papel
    produz milhares de segmentos que não se veem sequer a 512.
  · **Engrossar o traço.** O traço original, vetorizado tal e qual, desaparece
    quando o ícone encolhe. Uma dilatação de 15 píxeis aproxima-o do peso que a
    caneta tem no papel.
  · **O desenho ocupa cerca de três quartos do quadrado.** Com margem a mais,
    perde-se entre os outros ícones do telemóvel.

Precisa de: pip install potracer opencv-python-headless cairosvg pillow
"""
import sys
import cairosvg
from PIL import Image

ROXO = "#7B5BD6"
SAIDA = "icone"
OCUPA = 76          # percentagem do lado do quadrado
DILATA = 15         # espessura acrescentada ao traço, em píxeis da foto


def vetorizar(foto):
    """Da fotografia ao caminho SVG. Só é preciso se se refizer o ícone."""
    import numpy as np, cv2, potrace

    cinza = np.array(Image.open(foto).convert("L"))
    # limiar adaptativo: o papel fotografado tem sombra
    binario = cv2.adaptiveThreshold(cinza, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
                                    cv2.THRESH_BINARY, 151, 25)
    tinta = binario == 0

    # deitar fora manchas soltas do papel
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
    r = cv2.medianBlur(cv2.resize(r, (0, 0), fx=0.28, fy=0.28, interpolation=cv2.INTER_AREA), 5)
    h, w = r.shape

    # o potracer traça o que fica ABAIXO do blacklevel: a máscara vai invertida
    curvas = potrace.Bitmap(255 - r, blacklevel=0.5).trace(
        turdsize=8, alphamax=1.0, opttolerance=0.6)

    partes = []
    for curva in curvas:
        d = f"M{curva.start_point.x:.1f} {curva.start_point.y:.1f}"
        for s in curva:
            if s.is_corner:
                d += f"L{s.c.x:.1f} {s.c.y:.1f}L{s.end_point.x:.1f} {s.end_point.y:.1f}"
            else:
                d += (f"C{s.c1.x:.1f} {s.c1.y:.1f} {s.c2.x:.1f} {s.c2.y:.1f}"
                      f" {s.end_point.x:.1f} {s.end_point.y:.1f}")
        partes.append(d + "Z")
    return "".join(partes), w, h


if len(sys.argv) > 2 and sys.argv[1] == "--refazer":
    d, w, h = vetorizar(sys.argv[2])
    open("traco-mochila.txt", "w").write(f"{w} {h}\n{d}")
    print(f"traço vetorizado: {len(d)} caracteres")

linhas = open("traco-mochila.txt").read().split("\n")
w, h = map(int, linhas[0].split())
d = linhas[1]

k = OCUPA / max(w, h)
SVG = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
       f'<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
       f'<g transform="translate({(100 - w * k) / 2:.2f} {(100 - h * k) / 2:.2f}) '
       f'scale({k:.5f})" fill="{ROXO}" fill-rule="evenodd"><path d="{d}"/></g></svg>')

open(SAIDA + ".svg", "w").write(SVG)
cairosvg.svg2png(url=SAIDA + ".svg", write_to=SAIDA + ".png",
                 output_width=512, output_height=512)
Image.open(SAIDA + ".png").convert("RGB").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.svg, {SAIDA}.png (512) e {SAIDA}-60.png gerados — ver a prova a 60")
