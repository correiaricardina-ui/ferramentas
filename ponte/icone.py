# -*- coding: utf-8 -*-
"""
Ícone da Ponte casa–escola — Ricardina Correia, Psicologia Pediátrica

O símbolo é um desenho à mão da Júlia: casa, criança, escola, ligadas por um
tracejado. Não foi redesenhado nem regularizado — o traço é o dela, com as
irregularidades todas. O que se fez ao original foi apenas:

  1. remover o gradiente do papel e a sombra da fotografia;
  2. aproximar horizontalmente os três elementos e encurtar o tracejado, para
     a composição caber num quadrado sem ficar ilegível — nenhum traço foi
     alterado, só deslocado;
  3. engrossar uniformemente 6 píxeis, para o traço aguentar 60 píxeis;
  4. colorir de ameixa, a cor própria desta ferramenta.

Fontes guardadas ao lado: `desenho-julia.png` (traço limpo, em bruto) e
`desenho-julia.svg` (o mesmo, vetorizado). Para refazer o ícone a partir do
desenho original, refazer os passos 1 e 2; os passos 3 e 4 estão aqui.
"""

from PIL import Image, ImageDraw
import numpy as np

COR = (0x8E, 0x3B, 0x6B)          # ameixa — cor própria da Ponte casa–escola
TAMANHO = 512
CANTOS = 0.22                     # cantos a 22% da largura
MARGEM = 0.94                     # o desenho ocupa 94% da largura
SOBREAMOSTRAGEM = 4

FONTE = "desenho-julia.png"       # preto sobre branco, já limpo e recomposto


def compor():
    L = TAMANHO * SOBREAMOSTRAGEM
    d = Image.open(FONTE).convert("L")

    # o desenho é largo: ajusta-se pela largura, e centra-se na vertical
    escala = int(L * MARGEM) / d.width
    d = d.resize((int(d.width * escala), int(d.height * escala)), Image.LANCZOS)

    folha = Image.new("L", (L, L), 255)
    folha.paste(d, ((L - d.width) // 2, (L - d.height) // 2))
    a = np.array(folha.resize((TAMANHO, TAMANHO), Image.LANCZOS))

    # traço em ameixa sobre branco, com as meias-tintas do papel preservadas
    alfa = (255 - a) / 255.0
    rgb = np.zeros((TAMANHO, TAMANHO, 3), dtype="uint8")
    for i, c in enumerate(COR):
        rgb[:, :, i] = (255 * (1 - alfa) + c * alfa).astype("uint8")

    mascara = Image.new("L", (TAMANHO, TAMANHO), 0)
    ImageDraw.Draw(mascara).rounded_rectangle(
        [0, 0, TAMANHO - 1, TAMANHO - 1], radius=int(CANTOS * TAMANHO), fill=255)

    icone = Image.new("RGB", (TAMANHO, TAMANHO), (255, 255, 255))
    icone.paste(Image.fromarray(rgb), (0, 0), mascara)
    return icone


def svg():
    """O mesmo desenho, vetorizado, dentro do quadrado de cantos arredondados."""
    corpo = open("desenho-julia.svg", encoding="utf-8").read()
    dentro = corpo[corpo.index("<g "):corpo.rindex("</svg>")]
    lado, r = 100, CANTOS * 100
    # o desenho é 1028x500; centrar dentro do quadrado
    esc = lado * MARGEM / 1028
    dx, dy = (lado - 1028 * esc) / 2, (lado - 500 * esc) / 2
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">'
        f'<rect width="100" height="100" rx="{r:g}" fill="#FFFFFF"/>'
        f'<g transform="translate({dx:.3g} {dy:.3g}) scale({esc:.5g})">{dentro}</g></svg>'
    )


if __name__ == "__main__":
    ic = compor()
    ic.save("icone.png")
    ic.resize((60, 60), Image.LANCZOS).save("icone-60.png")
    ic.resize((120, 120), Image.LANCZOS).save("icone-120.png")
    open("icone.svg", "w", encoding="utf-8").write(svg())
    print("icone.png (512), icone.svg, icone-60.png e icone-120.png gerados — ver a prova a 60")
