# Registo de alterações — Os trabalhos de casa sem guerra

## 1.2 — 30 de outubro de 2026

Revisão geral depois de uma primeira experiência de uso. **A pasta, o endereço e os dados guardados
não mudam: quem já tem a app instalada continua a usá-la sem configurar nada, e nada se perde.**

**Erros corrigidos**
- **Idade.** O campo já deixa escrever qualquer idade de 5 a 14. Antes limitava o valor a cada tecla,
  por isso «11» passava por «1» e saltava para 5. O limite aplica-se ao sair do campo. Mudar a idade
  também deixou de sobrescrever um bloco que os pais tinham afinado: só o substitui se ainda for o de
  partida da idade anterior; caso contrário a app oferece o ponto de partida e o adulto decide.
- **«Juntar» sem disciplina** não fazia nada e não dizia porquê. Agora diz o que falta, destaca a
  caixa e mantém o que já estava escrito. A disciplina não se escolhe por omissão, para não ficar
  registada uma que ninguém escolheu.
- **«Continuar» bloqueado sem explicação.** Passa a dizer, junto ao botão, o que falta. O passo faz
  agora parte do desenho novo das listas (ver abaixo).
- **A lista de trabalhos do dia passa a guardar-se logo.** Sair a meio e voltar já não a apaga.
- **O tempo até começar conta desde o primeiro arranque do dia**, e não do último: sair a meio e
  voltar mais tarde já não o empurra para a frente.

**Novidades**
- **Duas listas no dia da criança.** Escreve todos os trabalhos de hoje e toca em cada um:
  «faço por mim» ou «com um adulto ao pé». Só os segundos fazem a sessão (blocos, carimbo e carta).
  Os primeiros ficam só escritos, e a criança pode marcar um como «quero mostrar», que aparece no
  ecrã final dela e em mais lado nenhum. Respeita-se a decisão central: o carimbo ganha-se por
  começar e parar, nunca por acabar. Sessões guardadas antes da 1.2 mantêm-se válidas.
- **Hora combinada por dia da semana**, de segunda a domingo. Um dia sem hora fica sem sessão
  prevista (a criança pode fazê-la na mesma) e não entra no «tempo até começar». A hora única que
  já existia passa a valer nos sete dias.
- **Bloco e pausa com qualquer valor** (5 a 40 e 1 a 20 minutos), além dos valores habituais. Os
  blocos de partida por idade ficam como estavam — 10, 15, 20 e 25 minutos —, declarados como convenção.
- **Cartas próprias.** Os pais escrevem cartas nas quatro famílias, nos dois baralhos, e ligam-nas e
  desligam-nas como as outras. Ecrãs e doces continuam desligados por omissão.
- **Lista de disciplinas de partida** (Português, Matemática, Estudo do Meio, Inglês) só em
  instalações novas; editável. Opção, desligada por omissão, para a criança poder juntar uma nova.
- **Opções para quem reage ao tempo visível**, todas desligadas por omissão: esconder qualquer
  indicação de tempo à criança (barra, contador da pausa e hora prevista de fim) e um sinal de
  arranque — uma primeira ação combinada no início do bloco, sem efeito no carimbo e fora do Resumo.
- **Cada sessão guarda a hora, o bloco e a pausa que valiam quando arrancou**, e o Resumo lê-os dali:
  mudar valores não reescreve o passado.

**Resumo**
- Passa a mostrar **como a criança arrumou os trabalhos** (por si / com um adulto ao pé), com
  denominador e sem percentagens, e diz por escrito que é o que ela escolheu, não uma medida do que
  consegue fazer.
- O «tempo até começar» só conta sessões de dias com hora combinada, e diz quantas ficaram de fora.
- Frases corrigidas: sem género fixo («a criança achava») e singular/plural nas contagens.

**Sem recompilar o CSS.** Só o bloco da app mudou no `index.html`; o CSS, o React, o armazenamento,
o manifesto e os ícones ficam byte a byte iguais.

**Nomes.** Retiraram-se do código, do `icone.py` e dos textos os nomes que lá estavam, e o ficheiro
com o traço original passou a chamar-se `desenho-original.png` (o conteúdo é o mesmo).

**A ficha em Word** foi atualizada nas secções do primeiro dia, do uso e das perguntas frequentes.

---

## 1.1 — 13 de agosto de 2026

- **Ícone novo: é um desenho à mão**, vetorizado, e não uma reconstrução. Uma casa com um
  coração no telhado e um livro aberto lá dentro, com o «a/b/c/d» por cima. Substitui a ampulheta.
- O desenho substitui a ampulheta **também dentro da app**, no arranque e no botão de começar.
- Ficheiros novos na pasta: `icone.py`, `traco-casa.txt` e `desenho-original.png`. São a fonte do
  ícone: para o refazer, parte-se deles e não da fotografia.
- **Decisão tomada com conhecimento do custo:** a 60 píxeis, as linhas das páginas e o «a/b/c/d»
  juntam-se numa mancha. Recusou-se um traço mais grosso, que resolvia isso mas achatava a
  diferença de peso entre a casa e as páginas — que é o que faz o desenho parecer feito à mão.
- A ficha para os pais descrevia a ampulheta; passou a descrever o desenho.
- **Nenhuma alteração ao funcionamento da app.** Quem já a tiver no ecrã principal pode ter de a
  remover e voltar a juntar para ver o ícone novo; **os dados não se perdem.**

---

## 1.0 — 7 de agosto de 2026

Primeira versão entregue.

- **Sessão em seis passos:** lista dos trabalhos do dia, escolha de um ou dois para fazer com a
  app, preparação da mesa, previsão da criança, blocos com pausas, e fim.
- **Blocos por idade** como orientação declarada — 10 minutos até aos 7, 15 até aos 9, 20 até aos
  11, 25 a partir dos 12 — com sugestão de ajuste a partir das últimas sessões. A app sugere, o
  adulto decide.
- **Barra que encolhe sem números**, desligável.
- **Pausa com as regras no próprio ecrã:** o que se pode e o que não se pode fazer, e porquê.
- **Um carimbo por sessão**, ganho por começar e parar — nunca por acabar. Estrela dourada quando
  começou dentro dos quinze minutos combinados; chegar tarde nunca custa o carimbo.
- **Prémio-surpresa em carta**, sempre tempo com o adulto: 31 cartas no baralho do dia e 19 no do
  super prémio, mais 6 desligadas por omissão (ecrãs e doces). Cartas desligáveis uma a uma. Botão
  de tirar outra carta que desaparece ao segundo uso.
- **Pergunta do porquê** no fim, à criança, sem consequência nenhuma no cartão.
- **Resumo** assente no tempo até começar e em onde o trabalho para, com denominadores explícitos.
- Duas vistas com código, cópia de segurança, ícone próprio, manifesto de Android,
  `noindex/nofollow`, sem pedidos externos, `prefers-reduced-motion` respeitado.
