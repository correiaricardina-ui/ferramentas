# Registo de alterações — Os trabalhos de casa sem guerra

## 1.4 — 30 de outubro de 2026

Acrescenta o **nível 3 — fazer e corrigir**. **A pasta, o endereço e os dados guardados não mudam;
quem está no nível 1 ou 2 continua exatamente como estava.**

- **Nível 3.** Depois dos blocos, a criança entrega ao adulto, que assinala no papel o que há para
  corrigir. A criança diz quais dos trabalhos do dia têm marcas (também os feitos por si) e faz um
  bloco de correção, mais curto (10 minutos por omissão; 5 a 25). O prémio abre com todos os blocos e a
  correção, se houver. A app não sabe o que estava certo nem quantas correções havia.
- **Carimbo por começar e parar o bloco de correção**, como nos outros blocos.
- **«Preciso de uma pausa curta»** no bloco de correção: um mini-guião de recuperação (reparei que me
  custa, respirei devagar, escolhi uma só coisa). Não custa o carimbo; o tempo que faltava fica guardado.
- **«A correção»**, ecrã para a criança (4 passos, com um treino sem tempo). O nível 3 só se abre
  depois de a criança o ver, e só os pais o ligam (botão na área dos adultos).
- **Conferência antes de entregar**, de três passos, **desligada por omissão**, sem efeito no carimbo e
  fora do Resumo.
- Porquê opcional novo no bloco de correção: «custou-me corrigir».
- **Resumo:** nível 3 contado com os outros e nova secção «A correção», só com o que a app sabe (blocos
  de correção, respostas, pausas curtas pedidas), com denominador e sem percentagens.
- Explicação para os adultos passa a «três níveis».
- **Primeiro ecrã mais leve.** O arranque passou de cerca de 2000 px de texto a cerca de 1100 px: quatro
  cartões com ícone (escrever o dia, blocos, carimbo, prémio), uma frase sobre o telemóvel e o código.
  Os níveis e a explicação completa ficam em «Como funciona», na área dos adultos.
- **Sem recompilar o CSS.** Só mudou o bloco da app.

---

## 1.3 — 30 de outubro de 2026

Mudança de desenho nos carimbos e no prémio. **A pasta, o endereço e os dados guardados não mudam:
quem já tem a app instalada continua a usá-la sem configurar nada, e as sessões antigas mantêm-se.**

- **O carimbo passa a ser do bloco, não do dia.** Cada bloco dá um carimbo no fim, por ter começado
  e parado — nunca por acabar. Cada trabalho «com adulto ao pé» pode ter 1 a 3 partes e cada parte é
  um bloco. Há um **cartão do dia** com um lugar por bloco planeado.
- **Pergunta no fim de cada bloco:** «acabei esta parte» ou «preciso de mais tempo» (e, se quiser,
  porquê). É opcional, vem depois do carimbo e não muda nada. Substitui a pergunta «acabaste tudo?»
  do fim do dia nas sessões novas.
- **Dois níveis.** Nível 1 (o de partida): o prémio abre com um mínimo de blocos começados e fechados
  (por omissão, metade dos previstos; ou um número fixo dos pais), e a criança pode parar aí
  («já chega por hoje»). Nível 2: o prémio abre quando se fazem todos os blocos planeados. O nível 2
  está fechado até a criança ver «Como funciona»; os pais ligam-no, e a app só sugere, depois de 5
  sessões com prémio no nível 1.
- **O cartão grande conta um carimbo por dia com prémio**, não um por bloco.
- **Prémio revelado com festa.** O prémio chega fechado, a criança toca e ele abre com uma chuva de
  festa (três conjuntos, que rodam). As cartas dos últimos dias não se repetem, nem logo a seguir a o
  baralho recomeçar. Com «reduzir movimento» ligado no aparelho, não há animação.
- **«Como funciona» para a criança**, com um treino de um minuto (sem tempo e sem avaliação): aparece
  antes da primeira sessão e fica sempre acessível. Os adultos têm o seu no primeiro ecrã, mais claro
  e passo a passo, e na área dos adultos.
- **Antes de começar, a criança vê quantos blocos são precisos para abrir o prémio.**
- Se se sai a meio, os blocos já fechados mantêm o carimbo e retoma-se no seguinte.
- **Resumo:** nova secção «Blocos e prémio» (blocos começados e fechados de blocos planeados, nível,
  prémios abertos, respostas por bloco, disciplinas onde pediu mais tempo — sempre com denominador e
  sem percentagens). «O que ficou por acabar» só conta sessões com resposta.
- Corrigida a frase do ecrã da criança («Cartão cheio, super prémio» aparecia com o cartão vazio).
- O botão «Já acabei este» chama-se agora «Parar este bloco».
- **Sem recompilar o CSS.** Só o bloco da app mudou; as animações vão no próprio bloco.

---

## 1.2.1 — 30 de outubro de 2026

- **O ecrã dos trabalhos de hoje tem agora uma tabela.** Escolhe-se a disciplina, escreve-se o que é
  (uma cópia, a ficha da página 12…) e junta-se; a disciplina fica escolhida, porque pode haver várias
  coisas na mesma. No fundo, uma tabela mostra tudo o que há para fazer, uma linha por coisa, e é lá
  que se marca quem faz: «faço por mim» ou «com adulto ao pé». Substitui os três blocos separados da 1.2;
  a lógica é a mesma (só as coisas «com adulto ao pé» fazem a sessão) e as sessões guardadas continuam válidas.
- **«O que é» passa a ser obrigatório ao juntar**, com um aviso que diz o que falta. O texto escrito já
  não se corta em ecrã estreito.
- **«Guardado» visível** na área dos adultos depois de cada alteração. A app já guardava tudo sozinha;
  faltava o sinal.

---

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
