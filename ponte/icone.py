"""
icone.py — desenha o ícone de uma ferramenta no sistema visual do projeto.

Regras do sistema, que não se alteram:
  · quadrado branco, cantos a 22% da largura
  · traço a cerca de 11% da largura
  · símbolo simples, legível a 60 píxeis
  · nunca o logótipo: as apps têm de distinguir-se entre si no ecrã do telemóvel
  · o que distingue as apps é a SILHUETA, e só depois a cor
  · a família das silhuetas circulares fica reservada ao Pontos em Família,
    que é a única policromática. Cada ferramenta nova usa uma silhueta não
    circular e UMA SÓ COR, não repetida.

Como usar: copiar este ficheiro para a pasta da ferramenta, escrever o símbolo
dentro de `simbolo(d, k)` e correr `python3 icone.py`. Gera icone.png (512) e
icone.svg.

O sistema de coordenadas é de 0 a 100, como no SVG. `k` converte para píxeis.
Desenha-se a 4x e reduz-se, para os contornos ficarem suaves.

ANTES DE FIXAR UM SÍMBOLO: desenhar duas ou três alternativas, reduzi-las a
60 píxeis e olhar para elas ao lado dos ícones das outras ferramentas. Um
símbolo que se lê bem a 512 pode ser ilegível — ou ler-se como outra coisa —
a 60. Aconteceu com a mochila da Agenda escolar, que na primeira versão lia
como um cadeado.
"""
from PIL import Image, ImageDraw

# ---- editar por ferramenta -------------------------------------------------
COR = (0x8E, 0x3B, 0x6B)          # ameixa — cor própria da Ponte casa–escola
SAIDA = "icone"

def simbolo(d, k):
    """Ponte de arco: tabuleiro horizontal, arco central, dois pilares."""
    traco = int(9 * k)
    d.line([12*k, 34*k, 88*k, 34*k], fill=COR, width=traco)           # tabuleiro
    d.arc([28*k, 50*k, 72*k, 94*k], 180, 360, fill=COR, width=traco)  # arco, por baixo
    d.line([18*k, 34*k, 18*k, 74*k], fill=COR, width=traco)           # pilar esquerdo
    d.line([82*k, 34*k, 82*k, 74*k], fill=COR, width=traco)           # pilar direito

SVG_SIMBOLO = """\
<g fill="none" stroke="#8E3B6B" stroke-width="9" stroke-linecap="round">
<path d="M12 34 H88"/>
<path d="M28 72 a22 22 0 0 1 44 0"/>
<path d="M18 34 V74"/>
<path d="M82 34 V74"/>
</g>"""
# ---------------------------------------------------------------------------

E, T = 4, 512                      # desenha a 4x, entrega a 512
L = T * E
k = L / 100.0

im = Image.new("RGB", (L, L), (255, 255, 255))
d = ImageDraw.Draw(im)
d.rounded_rectangle([0, 0, L - 1, L - 1], radius=int(22 * k), fill=(255, 255, 255))
simbolo(d, k)
im.resize((T, T), Image.LANCZOS).save(SAIDA + ".png")

open(SAIDA + ".svg", "w").write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<rect width="100" height="100" rx="22" fill="#FFFFFF"/>'
    + SVG_SIMBOLO + "</svg>"
)

# prova a 60 píxeis, para se confirmar a legibilidade antes de entregar
Image.open(SAIDA + ".png").resize((60, 60), Image.LANCZOS).save(SAIDA + "-60.png")
print(f"{SAIDA}.png (512), {SAIDA}.svg e {SAIDA}-60.png gerados — ver a prova a 60")
