"""icone.py — ícone de «O meu espaço seguro». Gera as três alternativas (A, B, C) e a prova a 60 px.
Uso: python3 icone.py [A|B|C]   (por omissão A, que fica como icone.png)"""
import sys, math
from PIL import Image, ImageDraw

COR = (0x5B, 0x48, 0xA2)
BRANCO = (255, 255, 255)
E, T = 4, 512
L = T * E
k = L / 100.0

def coracao(d, cx, cy, w, fill):
    """coração cheio (curva paramétrica), largura w, centrado em cx,cy (coordenadas 0-100)"""
    pts = []
    for i in range(361):
        t = math.radians(i)
        x = 16*math.sin(t)**3
        y = -(13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t))
        pts.append(((cx + x*w/32)*k, (cy + (y+2.5)*w/32)*k))
    d.polygon(pts, fill=fill)

def A(d):   # casa com coração: abrigo
    d.polygon([(50*k, 16*k), (84*k, 46*k), (84*k, 83*k), (16*k, 83*k), (16*k, 46*k)], fill=COR)
    d.rounded_rectangle([14*k, 80*k, 86*k, 84*k], radius=int(2*k), fill=COR)
    coracao(d, 50, 57, 30, BRANCO)

def B(d):   # escudo com coração: proteção
    d.polygon([(50*k,13*k),(80*k,23*k),(80*k,50*k),(50*k,87*k),(20*k,50*k),(20*k,23*k)], fill=COR)
    coracao(d, 50, 45, 30, BRANCO)

def C(d):   # arco (porta/refúgio) com coração
    d.rounded_rectangle([22*k, 14*k, 78*k, 86*k], radius=int(28*k), fill=COR)
    d.rectangle([22*k, 60*k, 78*k, 86*k], fill=COR)
    d.rounded_rectangle([22*k, 70*k, 78*k, 86*k], radius=int(5*k), fill=COR)
    coracao(d, 50, 52, 30, BRANCO)

def fazer(nome, f):
    im = Image.new("RGB", (L, L), BRANCO)
    d = ImageDraw.Draw(im)
    f(d)
    return im.resize((T, T), Image.LANCZOS)

alts = {"A": A, "B": B, "C": C}
imgs = {n: fazer(n, f) for n, f in alts.items()}
escolha = (sys.argv[1] if len(sys.argv) > 1 else "A").upper()
imgs[escolha].save("icone.png")
# arredondar os cantos a 22% só para a prova visual; o ficheiro entregue é o quadrado (o sistema recorta)
prova = Image.new("RGB", (60*3 + 40, 60 + 20), (230, 230, 235))
for i, n in enumerate("ABC"):
    m = Image.new("L", (T, T), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, T-1, T-1], radius=int(.22*T), fill=255)
    base = Image.new("RGB", (T, T), (230, 230, 235)); base.paste(imgs[n], (0, 0), m)
    prova.paste(base.resize((60, 60), Image.LANCZOS), (10 + i*70, 10))
    imgs[n].save(f"icone-{n}.png")
prova.save("prova-60.png")
prova.resize((prova.width*4, prova.height*4), Image.NEAREST).save("prova-60-ampliada.png")
print("ícone", escolha)
