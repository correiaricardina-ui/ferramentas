"""
icone.py — Escada da coragem.

Regras do sistema, que não se alteram:
  · quadrado branco, cantos a 22% da largura
  · traço a cerca de 11% da largura
  · símbolo simples, legível a 60 píxeis
  · nunca o logótipo
  · silhueta não circular e uma só cor, não repetida

Duas formas apenas — a escada e o coração no cimo — como nos outros ícones do
sistema. Uma tentativa anterior decalcou a cena inteira do esboço da autora
(figura de perfil a subir, com o coração ao peito): a 60 píxeis vira mancha,
e uma silhueta com cinco elementos não é silhueta nenhuma.

O TRAÇO É À MÃO, e é assim de propósito:
  · cada degrau é ligeiramente diferente dos outros (`torto`)
  · cada linha reta verga uma barriga leve, que se anula nas pontas, para as
    esquinas continuarem esquinas (`barriga`)
  · a espessura varia pouco — variação a mais faz lombas de plasticina, não
    traço de marcador
  · as pontas passam um pouco do sítio, como quem não trava o traço
  · o coração tem os lóbulos desiguais

Tudo determinístico: o ícone sai sempre igual, e regenera-se sem surpresas.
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

VERTICES = [(10, 86), (34, 86), (34, 68), (58, 68), (58, 50), (82, 50)]
LARGURA = 9.0
CURVA = 0.55          # barriga de cada linha reta
DESVIO = 0.9          # o quanto os degraus ficam desiguais
VARIACAO = 0.03       # variação da espessura
EXCESSO = 1.8         # o traço passa um pouco do sítio nas pontas
SEMENTE = 2.0
CORACAO_CENTRO, CORACAO_TAM, CORACAO_IRREGULAR = (70, 29), 17, 0.05


def torto(vertices, desvio, semente):
    out = []
    for i, (x, y) in enumerate(vertices):
        out.append((x + math.sin((i + 1) * 2.3 + semente) * desvio,
                    y + math.cos((i + 1) * 1.7 + semente * 1.4) * desvio))
    return out


def prolongar(v, excesso):
    v = list(v)
    (x0, y0), (x1, y1) = v[0], v[1]
    c = math.hypot(x1 - x0, y1 - y0)
    v[0] = (x0 - (x1 - x0) / c * excesso, y0 - (y1 - y0) / c * excesso)
    (xa, ya), (xb, yb) = v[-2], v[-1]
    c = math.hypot(xb - xa, yb - ya)
    v[-1] = (xb + (xb - xa) / c * excesso, yb + (yb - ya) / c * excesso)
    return v


def barriga(vertices, curva, semente):
    """Cada segmento reto ganha uma barriga leve. O desvio anula-se nos
       extremos, por isso as esquinas mantêm-se nítidas."""
    pts = []
    for i in range(len(vertices) - 1):
        (ax, ay), (bx, by) = vertices[i], vertices[i + 1]
        comp = math.hypot(bx - ax, by - ay)
        nx, ny = -(by - ay) / comp, (bx - ax) / comp
        b = curva * math.sin(i * 2.1 + semente)
        n = max(4, int(comp * 1.4))
        for j in range(n + 1):
            t = j / n
            f = math.sin(math.pi * t)
            pts.append((ax + (bx - ax) * t + nx * b * f,
                        ay + (by - ay) * t + ny * b * f))
    return pts


def coracao_pts(cx, cy, tam, irregular, semente, n=240):
    pts = []
    for i in range(n + 1):
        t = i / n * 6.283185
        x = 16 * math.sin(t) ** 3
        y = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
        f = (1 + irregular * math.sin(t * 2 + semente)
             + irregular * 0.6 * math.sin(t * 3 + semente * 2))
        pts.append((cx + x * tam / 16 * f, cy + y * tam / 16 * f))
    return pts


ESCADA = barriga(prolongar(torto(VERTICES, DESVIO, SEMENTE), EXCESSO), CURVA, SEMENTE)
CORACAO = coracao_pts(*CORACAO_CENTRO, CORACAO_TAM, CORACAO_IRREGULAR, SEMENTE)

# ---- PNG -------------------------------------------------------------------
im = Image.new("RGB", (L, L), (255, 255, 255))
d = ImageDraw.Draw(im)
d.rounded_rectangle([0, 0, L - 1, L - 1], radius=int(22 * k), fill=(255, 255, 255))

for i, (x, y) in enumerate(ESCADA):
    w = LARGURA * (1 + VARIACAO * math.sin(i / (len(ESCADA) - 1) * 4.1 + 1.2))
    r = w / 2
    d.ellipse([(x - r) * k, (y - r) * k, (x + r) * k, (y + r) * k], fill=COR)
d.polygon([(x * k, y * k) for x, y in CORACAO], fill=COR)

im.resize((T, T), Image.LANCZOS).save(SAIDA + ".png")

# ---- SVG, dos mesmos pontos ------------------------------------------------
def caminho(pts):
    return "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in pts)


open(SAIDA + ".svg", "w").write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
    f'<path d="{caminho(ESCADA)}" fill="none" stroke="{COR_HEX}" stroke-width="{LARGURA}" '
    'stroke-linecap="round" stroke-linejoin="round"/>'
    f'<path d="{caminho(CORACAO)} Z" fill="{COR_HEX}"/></svg>')

Image.open(SAIDA + ".png").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.png (512), {SAIDA}.svg e {SAIDA}-60.png gerados — ver a prova a 60")
