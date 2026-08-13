"""
icone.py — Escada da coragem.

Regras do sistema, que não se alteram:
  · quadrado branco, cantos a 22% da largura
  · traço a cerca de 11% da largura
  · símbolo simples, legível a 60 píxeis
  · nunca o logótipo
  · silhueta não circular e uma só cor, não repetida

Duas formas apenas — a escada e o coração no cimo — como nos outros ícones do
sistema. Uma tentativa anterior desenhou a cena inteira do esboço da autora
(figura de perfil a subir, com o coração ao peito): a 60 píxeis vira mancha.
O que distingue estes ícones é a silhueta, e uma silhueta com cinco elementos
não é silhueta nenhuma.

O PNG e o SVG saem dos mesmos pontos, para não divergirem.
Correr: python3 icone.py — gera icone.png (512), icone.svg e a prova a 60.
"""
import math
from PIL import Image, ImageDraw

COR = (0x4D, 0x8B, 0x31)
COR_HEX = "#4D8B31"
SAIDA = "icone"

E, T = 4, 512
L = T * E
k = L / 100.0

TRACO = 10.0
ESCADA = [(10, 86), (34, 86), (34, 68), (58, 68), (58, 50), (82, 50)]
CORACAO_CENTRO, CORACAO_TAM = (70, 29), 17


def coracao_pts(cx, cy, tam, n=180):
    pts = []
    for i in range(n + 1):
        t = i / n * 6.283185
        x = 16 * math.sin(t) ** 3
        y = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
        pts.append((cx + x * tam / 16, cy + y * tam / 16))
    return pts


CORACAO = coracao_pts(*CORACAO_CENTRO, CORACAO_TAM)

# ---- PNG -------------------------------------------------------------------
im = Image.new("RGB", (L, L), (255, 255, 255))
d = ImageDraw.Draw(im)
d.rounded_rectangle([0, 0, L - 1, L - 1], radius=int(22 * k), fill=(255, 255, 255))

r = TRACO / 2.0
for i in range(len(ESCADA) - 1):
    a, b = ESCADA[i], ESCADA[i + 1]
    d.line([a[0] * k, a[1] * k, b[0] * k, b[1] * k], fill=COR, width=int(TRACO * k))
for x, y in ESCADA:                      # remates e junções redondas
    d.ellipse([(x - r) * k, (y - r) * k, (x + r) * k, (y + r) * k], fill=COR)
d.polygon([(x * k, y * k) for x, y in CORACAO], fill=COR)

im.resize((T, T), Image.LANCZOS).save(SAIDA + ".png")

# ---- SVG, dos mesmos pontos ------------------------------------------------
escada = "M" + " L".join(f"{x} {y}" for x, y in ESCADA)
coracao = "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in CORACAO) + " Z"
open(SAIDA + ".svg", "w").write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
    f'<path d="{escada}" fill="none" stroke="{COR_HEX}" stroke-width="{TRACO}" '
    'stroke-linecap="round" stroke-linejoin="round"/>'
    f'<path d="{coracao}" fill="{COR_HEX}"/></svg>')

Image.open(SAIDA + ".png").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.png (512), {SAIDA}.svg e {SAIDA}-60.png gerados — ver a prova a 60")
