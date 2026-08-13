# Registo de versões — Ponte casa–escola

Formato: cada versão indica o que mudou e o que isso implica para famílias que já estejam a usar
a ferramenta.

---

## v1.0 — 8 de agosto de 2026

Primeira versão entregável. 1.º ciclo, dos 6 aos 10 anos.

**Estrutura**

- Um endereço, três modos, decididos pela ligação com que se entra: `#q=` levantamento do
  professor, `#p=` cartão diário do professor, `#d=` importação de um dia pelos pais, `#l=`
  levantamento respondido a chegar aos pais. Sem ligação, abre no modo dos pais.
- Os dados viajam **depois do cardinal**, nunca no ponto de interrogação: o que está depois de `#`
  não segue no pedido ao servidor.
- O aparelho do professor guarda **apenas o que ainda não foi enviado**, e limpa no envio. É isso
  que permite marcar a manhã ao meio-dia e acabar ao fim do dia sem criar uma segunda cópia dos
  dados.

**Modo do professor**

- Levantamento em sete passos: onde vê a criança e quantas horas por semana, 38 comportamentos em
  oito grupos com uma linha livre por grupo, até três de maior impacto, o que já corre bem, quando
  é pior, 15 estratégias já tentadas, e um bloco final de sinalização.
- Cartão diário com dois ou três alvos, manhã e tarde, três respostas por célula — conseguiu,
  ainda não, não vi.
- Campo positivo de um toque, com sugestões vindas do que o próprio professor marcou no
  levantamento.
- Estado «hoje não houve cartão», que compõe mensagem própria.
- Revisão semanal, depois do envio: usei · não consegui usar · deixei de usar, e se notou diferença.

**Modo dos pais**

- Quatro áreas: Hoje, O cartão, O plano, Resumo.
- Importação com ecrã de confirmação; marcação à mão em três toques; substituição de um dia já
  registado só depois de perguntar.
- Dia ganho com a frase para dizer em voz alta, escrita com o comportamento lá dentro.
- Prémio surpresa revelado ao acaso, com duas trocas; na segunda troca sai um dos prémios que não
  exigem tempo de adulto. Trinta e cinco prémios de partida, editáveis, com pausa em vez de apagar,
  incluindo os de comida e de tempo de ecrã — que são os primeiros a pôr em pausa quando não
  servirem à família.
- Biblioteca de 31 estratégias por função, com versão de escola, versão de casa e «quando não usar».
  As três listas ficam fechadas na versão longa, para encurtarem com uso real.
- Quadro de oito peças, ligável e desligável na configuração.
- Plano protegido por palavra de consulta, guardada apenas como resumo de verificação FNV-1a.
- Cartão em papel com cinco tiras destacáveis, uma por dia.
- Resumo em texto corrido e cópia de segurança.

**Documentos**

- Ficha para os pais, quatro páginas, com endereço impresso e código QR verificado.
- Folha A4 de uma página para o professor.

**Ícone:** desenho à mão da Júlia — casa, criança e escola ligadas por um tracejado — em ameixa
`#8E3B6B`, cor nova no quadro do projeto. O traço não foi redesenhado; os três elementos foram
aproximados na horizontal para a composição caber num quadrado. Fonte guardada em
`desenho-julia.png` e `desenho-julia.svg`.
