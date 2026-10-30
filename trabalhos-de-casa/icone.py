# -*- coding: utf-8 -*-
"""
Ícone d'«Os trabalhos de casa sem guerra» — Ricardina Correia, Psicologia Pediátrica

O símbolo é um desenho à mão: uma casa com um coração no telhado e um
livro aberto lá dentro, com o «a/b/c/d» por cima. Não foi redesenhado nem
regularizado — o traço é o original, com as irregularidades todas. Substituiu a
ampulheta da versão 1.0.

    python3 icone.py                    gera icone.svg, icone.png e a prova
    python3 icone.py --refazer foto.png refaz o traço desde a fotografia

O caminho vetorial vive à parte, em `traco-casa.txt`, porque tem cerca de 10 KB
e tornaria este ficheiro ilegível. `desenho-original.png` é o traço original limpo, em
bruto, preto sobre branco: é a fonte se um dia se quiser refazer o ícone sem
voltar à fotografia.

O que se fez ao original, e mais nada:

  1. corrigir a iluminação — dividir pelo cinzento desfocado e aplicar Otsu.
     Limiar adaptativo NÃO: esvazia as áreas cheias do marcador;
  2. deitar fora componentes com menos de 800 píxeis, que são grão do papel;
  3. reduzir para 480 píxeis de altura ANTES de traçar — a 1600 o grão produz
     milhares de segmentos que não se veem sequer a 512, e o caminho passa de
     10 KB para muito mais;
  4. engrossar uniformemente com uma dilatação de raio 3 — vetorizado tal e
     qual, o traço desaparece quando o ícone encolhe;
  5. colorir de tijolo, a cor atribuída a esta ferramenta.

Nenhum traço foi movido. A composição é a do desenho original: ao contrário do ícone da Ponte
casa–escola, este desenho já é mais alto do que largo e cabe no quadrado sem se
lhe tocar. Ocupa 80% da altura e 53% da largura — as faixas laterais são
propositadas.

O RAIO da dilatação é a única decisão fina: a 4 o livro fecha-se numa mancha já
a 512 píxeis, e perde-se a diferença de peso entre o traço grosso da casa e o
traço fino das páginas, que é o que faz o desenho parecer feito à mão.
"""
import sys, numpy as np, cv2, cairosvg
from PIL import Image

COR = "#B33A3A"          # tijolo, atribuído a esta ferramenta
ALTURA = 80.0            # % do quadrado ocupada pelo desenho
RAIO = 3                 # dilatação, em píxeis à altura de trabalho
TRABALHO = 480           # altura a que se traça
SAIDA = "icone"

def limpar(caminho):
    """Fotografia -> traço preto sobre branco, sem papel nem sombra."""
    im = np.array(Image.open(caminho).convert("L")).astype(np.float32)
    norm = np.clip(im / np.maximum(cv2.GaussianBlur(im, (0, 0), 60), 1) * 255, 0, 255).astype(np.uint8)
    _, bw = cv2.threshold(norm, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(bw, 8)
    fica = np.zeros_like(bw)
    for i in range(1, n):
        if stats[i, cv2.CC_STAT_AREA] >= 800:
            fica[lab == i] = 255
    ys, xs = np.where(fica > 0)
    Image.fromarray(255 - fica[ys.min():ys.max() + 1, xs.min():xs.max() + 1]).save("desenho-original.png")

def tracar():
    """desenho-original.png -> traco-casa.txt, o caminho já colocado no quadrado."""
    import potrace
    bw = (255 - np.array(Image.open("desenho-original.png").convert("L"))) > 110
    h, w = bw.shape
    peq = cv2.resize(bw.astype(np.uint8) * 255, (round(w * TRABALHO / h), TRABALHO),
                     interpolation=cv2.INTER_AREA) > 110
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * RAIO + 1, 2 * RAIO + 1))
    m = cv2.dilate(peq.astype(np.uint8) * 255, k) > 0
    h, w = m.shape
    esc = ALTURA / h; ox = (100 - w * esc) / 2; oy = (100 - ALTURA) / 2
    # potrace traça o que fica ABAIXO do blacklevel: a máscara vai invertida.
    caminho = potrace.Bitmap(255 - m.astype(np.uint8) * 255, blacklevel=0.5).trace(
        turdsize=2, alphamax=1.0, opttolerance=0.2)
    P = lambda p: (p.x * esc + ox, p.y * esc + oy)
    saida = []
    for c in caminho:
        saida.append("M%.1f %.1f" % P(c.start_point))
        for s in c:
            saida.append(("L%.1f %.1fL%.1f %.1f" % (P(s.c) + P(s.end_point))) if s.is_corner
                         else ("C%.1f %.1f %.1f %.1f %.1f %.1f" % (P(s.c1) + P(s.c2) + P(s.end_point))))
        saida.append("Z")
    open("traco-casa.txt", "w").write("".join(saida))

if "--refazer" in sys.argv:
    limpar(sys.argv[sys.argv.index("--refazer") + 1]); tracar()

d = open("traco-casa.txt").read()
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
       '<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
       '<path fill="%s" fill-rule="evenodd" d="%s"/></svg>' % (COR, d))
open(SAIDA + ".svg", "w").write(svg)
cairosvg.svg2png(bytestring=svg.encode(), write_to=SAIDA + ".png", output_width=512, output_height=512)
# prova a 60 píxeis: é a esse tamanho que o ícone é julgado, não a 512
cairosvg.svg2png(bytestring=svg.encode(), write_to=SAIDA + "-60.png", output_width=60, output_height=60)
print("icone.svg, icone.png (512) e icone-60.png gerados — caminho com %d bytes" % len(d))
