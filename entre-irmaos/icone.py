"""
Ícone do Entre Irmãos.

**Este ícone é o desenho à mão da autora**, não uma reconstrução: duas figuras
lado a lado, cada uma com um coração. A fotografia é limpa, vetorizada com
potrace e montada no quadrado do sistema — o traço que aparece no telemóvel é o
traço que saiu da caneta.

O caminho está em `traco-irmaos.txt`. Para refazer a partir da fotografia:
`python3 icone.py --refazer foto.jpeg`.

Duas cores, magenta e turquesa, uma para cada irmão. **As duas figuras estão
ligadas pelos braços num traço só**, por isso a cor não se pode atribuir curva a
curva: divide-se o desenho por um corte vertical a meio, que cai no espaço entre
as duas cabeças.

Sistema do projeto: quadrado branco, cantos a 22% da largura, símbolo legível a
60 píxeis.

Notas de vetorização de desenhos à mão, aprendidas aqui e no ícone da Agenda:
  · **Corrigir a iluminação em vez de usar limiar adaptativo.** O adaptativo
    esvazia áreas cheias — o cabelo da figura da direita saía em contorno.
    Dividir pelo fundo desfocado e aplicar Otsu preserva os cheios.
  · **Reduzir a resolução antes de traçar**, senão o grão do papel produz
    milhares de segmentos invisíveis.
  · **Engrossar o traço**, que vetorizado tal e qual desaparece a 60 píxeis.

Precisa de: pip install potracer opencv-python-headless cairosvg pillow
"""
import sys
import cairosvg
from PIL import Image

MAGENTA, TURQUESA = "#E24B78", "#12A594"
SAIDA = "icone"
OCUPA = 80        # percentagem do lado do quadrado
DILATA = 11       # espessura acrescentada ao traço, em píxeis da foto
CORTE = 0.505     # onde passa a fronteira entre as duas cores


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
    open("traco-irmaos.txt", "w").write(f"{w} {h}\n{d}")
    print(f"traço vetorizado: {len(d)} caracteres")

linhas = open("traco-irmaos.txt").read().split("\n")
w, h = map(int, linhas[0].split())
d = linhas[1]
k = OCUPA / max(w, h)
x = w * CORTE

SVG = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
       f'<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
       f'<g transform="translate({(100 - w * k) / 2:.2f} {(100 - h * k) / 2:.2f}) scale({k:.5f})">'
       f'<defs>'
       f'<clipPath id="esq"><rect x="0" y="0" width="{x:.0f}" height="{h}"/></clipPath>'
       f'<clipPath id="dir"><rect x="{x:.0f}" y="0" width="{w - x:.0f}" height="{h}"/></clipPath>'
       f'</defs>'
       f'<path d="{d}" fill="{MAGENTA}" fill-rule="evenodd" clip-path="url(#esq)"/>'
       f'<path d="{d}" fill="{TURQUESA}" fill-rule="evenodd" clip-path="url(#dir)"/>'
       f'</g></svg>')

open(SAIDA + ".svg", "w").write(SVG)
cairosvg.svg2png(url=SAIDA + ".svg", write_to=SAIDA + ".png", output_width=512, output_height=512)
Image.open(SAIDA + ".png").convert("RGB").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.svg, {SAIDA}.png (512) e {SAIDA}-60.png gerados — ver a prova a 60")
