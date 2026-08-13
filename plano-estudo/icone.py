"""
icone.py — ícone do Plano de estudo.

Símbolo: caderno aberto com raios, decalcado do desenho à mão da Julia. O traço
é de marcador — arqueia, treme e passa dos cantos — e sai sempre igual porque
o gerador de acaso leva semente fixa. Do desenho original saiu o texto das duas
páginas, que a 60 píxeis não se lê e estava em inglês.

O PNG e o SVG saem da MESMA lista de traços, para não divergirem.

Regras do sistema, que não se alteram:
  · quadrado branco, cantos a 22% da largura
  · traço a cerca de 11% da largura
  · símbolo simples, legível a 60 píxeis
  · nunca o logótipo: as apps têm de distinguir-se entre si no ecrã do telemóvel
  · o que distingue as apps é a SILHUETA, e só depois a cor
  · a família das silhuetas circulares fica reservada ao Pontos em Família,
    que é a única policromática. Cada ferramenta nova usa uma silhueta não
    circular e UMA SÓ COR, não repetida.

Correr `python3 icone.py`. Gera icone.png (512), icone.svg e a prova a 60.

O sistema de coordenadas é de 0 a 100, como no SVG. `k` converte para píxeis.
Desenha-se a 4x e reduz-se, para os contornos ficarem suaves.

ANTES DE FIXAR UM SÍMBOLO: desenhar duas ou três alternativas, reduzi-las a
60 píxeis e olhar para elas ao lado dos ícones das outras ferramentas. Um
símbolo que se lê bem a 512 pode ser ilegível — ou ler-se como outra coisa —
a 60. Aconteceu com a mochila da Agenda escolar, que na primeira versão lia
como um cadeado.
"""
# ---- editar por ferramenta -------------------------------------------------
import math
import random

from PIL import Image, ImageDraw

COR = (0x14, 0x65, 0x7A)          # azul-petróleo, só desta ferramenta
HEX = "#14657A"
SAIDA = "icone"

def _interp(p0, p1, n):
    return [(p0[0] + (p1[0]-p0[0])*i/n, p0[1] + (p1[1]-p0[1])*i/n) for i in range(n+1)]

def risco(rng, p0, p1, arqueio=0.0, tremor=0.35, n=10, passa=0.0):
    """Um traço de marcador entre dois pontos: arqueia um pouco e treme um pouco.
    `passa` faz o traço ultrapassar as pontas, como quando não se levanta a caneta."""
    dx, dy = p1[0]-p0[0], p1[1]-p0[1]
    c = math.hypot(dx, dy) or 1
    ux, uy = dx/c, dy/c
    px, py = -uy, ux                                   # perpendicular
    a = (p0[0]-ux*passa, p0[1]-uy*passa)
    b = (p1[0]+ux*passa, p1[1]+uy*passa)
    pts = []
    for i, (x, y) in enumerate(_interp(a, b, n)):
        t = i/n
        desvio = arqueio*math.sin(math.pi*t) + rng.uniform(-tremor, tremor)*math.sin(math.pi*t)
        pts.append((x + px*desvio, y + py*desvio))
    return pts

def onda(p0, p1, amp=0.9, ciclos=2.5, n=22):
    """Uma linha ondulada, das que ela usa na segunda linha de cada página."""
    dx, dy = p1[0]-p0[0], p1[1]-p0[1]
    c = math.hypot(dx, dy) or 1
    px, py = -dy/c, dx/c
    return [(p0[0]+dx*i/n + px*amp*math.sin(2*math.pi*ciclos*i/n),
             p0[1]+dy*i/n + py*amp*math.sin(2*math.pi*ciclos*i/n)) for i in range(n+1)]

def coracao(rng, cx, cy, r, tremor=0.18):
    """Coração de contorno, desenhado num traço só."""
    pts = []
    for i in range(41):
        t = math.pi*2*i/40
        x = 16*math.sin(t)**3
        y = -(13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t))
        pts.append((cx + x*r/16 + rng.uniform(-tremor, tremor),
                    cy + y*r/16 + rng.uniform(-tremor, tremor)))
    return pts

def simbolo(semente=11, lombada="hachura"):
    rng = random.Random(semente)
    T, F, H = 7.5, 4.6, 3.4          # traço grosso, fino, do coração
    t = []
    # raios
    for ang, r0, r1 in [(-150, 22, 31), (-120, 23, 33), (-90, 24, 34), (-60, 23, 33), (-30, 22, 31)]:
        a = math.radians(ang)
        p0 = (50 + r0*math.cos(a), 39 + r0*math.sin(a))
        p1 = (50 + r1*math.cos(a), 39 + r1*math.sin(a))
        t.append((risco(rng, p0, p1, arqueio=rng.uniform(-.3, .3), tremor=.25, n=5), T*0.95))
    # moldura do caderno, com os cantos a passar um pouco
    t.append((risco(rng, (12, 36.5), (88, 36), arqueio=-0.5, passa=0.6), T))
    t.append((risco(rng, (88, 36), (88.5, 88), arqueio=0.4, passa=0.6), T))
    t.append((risco(rng, (88.5, 88), (12, 87.5), arqueio=0.5, passa=0.6), T))
    t.append((risco(rng, (12, 87.5), (12, 36.5), arqueio=-0.4, passa=0.6), T))
    # lombada
    t.append((risco(rng, (45.5, 37), (45.1, 87), tremor=.2), T*0.85))
    t.append((risco(rng, (54.5, 37), (54.9, 87), tremor=.2), T*0.85))
    if lombada == "hachura":
        for i in range(6):
            y = 41 + i*8.4
            t.append((risco(rng, (45.6, y+4), (54.4, y-2), tremor=.25, n=3), T*0.55))
    else:
        t.append((risco(rng, (50, 37.5), (50, 86.5), tremor=.2), T*0.85))
    # linhas das duas páginas: a primeira a direito, a segunda em onda
    for x0, x1 in [(21, 42), (58, 79)]:
        t.append((risco(rng, (x0, 49), (x1, 48.6), arqueio=-0.25, tremor=.12, n=4), F))
        t.append((onda((x0, 58), (x1, 57.8)), F))
    # corações
    t.append((coracao(rng, 31.5, 74, 8), H))
    t.append((coracao(rng, 68.5, 74, 8), H))
    return t

# ---------------------------------------------------------------------------

TRACOS = simbolo()

E, T = 4, 512                      # desenha a 4x, entrega a 512
L = T * E
k = L / 100.0

im = Image.new("RGB", (L, L), (255, 255, 255))
d = ImageDraw.Draw(im)
d.rounded_rectangle([0, 0, L - 1, L - 1], radius=int(22 * k), fill=(255, 255, 255))
for pts, w in TRACOS:
    px = [(x * k, y * k) for x, y in pts]
    d.line(px, fill=COR, width=int(w * k), joint="curve")
    for q in (px[0], px[-1]):                       # pontas redondas
        r = w * k / 2
        d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=COR)
im.resize((T, T), Image.LANCZOS).save(SAIDA + ".png")

SVG_SIMBOLO = "".join(
    '<polyline points="%s" fill="none" stroke="%s" stroke-width="%.2f" '
    'stroke-linecap="round" stroke-linejoin="round"/>'
    % (" ".join("%.2f,%.2f" % q for q in pts), HEX, w)
    for pts, w in TRACOS
)

open(SAIDA + ".svg", "w").write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
    + SVG_SIMBOLO + "</svg>"
)

# prova a 60 píxeis, para se confirmar a legibilidade antes de entregar
Image.open(SAIDA + ".png").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.png (512), {SAIDA}.svg e {SAIDA}-60.png gerados — ver a prova a 60")
