# Plano de estudo

Ferramenta do próprio jovem, dos 10 aos 17 anos. A partir de um teste marcado, distribui a matéria
pelos dias que existem até à data, em blocos curtos, cada pedaço com uma primeira passagem e uma
revisão noutro dia. Ensina e guia as técnicas de estudo, e produz um resumo em texto corrido que o
jovem pode partilhar em consulta.

Endereço: `https://correiaricardina-ui.github.io/ferramentas/plano-estudo/`

## O que a app faz

- **Quiz de entrada** — o que mais lhe custa quando estuda (até duas de dez opções) e uma segunda
  pergunta, curta, sobre o que se passa fora do estudo. Termina num ecrã de perfil que não se salta,
  com o botão de partilhar.
- **Os meus dias** — hora a que chega a casa, hora a que se deita e o que já está ocupado em cada
  dia da semana. A app calcula o tempo de estudo autónomo que existe de facto.
- **Marcar um teste** — disciplina, data, tipo de matéria e a matéria partida em pedaços.
- **O plano proposto** — conta da data para trás e distribui. A véspera é só de revisão.
- **O bloco de hoje** — matéria, técnica com os passos guiados, temporizador opcional, e três
  saídas: *feito*, *fica para outro dia*, *isto já sei*.
- **As minhas técnicas** — até três ativas de cada vez, escolhidas pelo jovem.
- **Como se estuda** — as treze fichas, incluindo as cinco que explicam o que parece resultar e não
  resulta.
- **Resumo** e **cópia de segurança**.

## Fundamento

**Mecanismo:** prática de recuperação e prática distribuída, com apoio de auto-explicação e prática
intercalada nas técnicas de utilidade moderada.

**O que a evidência sustenta:** testar-se a si próprio sobre o material, em vez de o reler, melhora
a retenção a prazo; e repartir o mesmo tempo de estudo por vários dias retém mais do que concentrá-lo
numa sessão. São dos efeitos mais replicados da psicologia da aprendizagem, com meta-análises em
contexto escolar real e não apenas laboratorial.

**O que a evidência não sustenta:** que uma aplicação que organiza estes mecanismos produza os
mesmos efeitos dos estudos que os testaram; que reler e sublinhar não sirvam de nada em absoluto —
rendem pouco pelo tempo que ocupam, o que é diferente; e que exista qualquer benefício em ajustar o
estudo a um «estilo de aprendizagem» do jovem. A hipótese de correspondência entre estilo preferido
e formato de ensino não tem apoio empírico, e por isso está explicitamente fora desta ferramenta.

A app não afirma em lado nenhum que é eficaz ou que está validada.

## Decisões que não devem ser revertidas

**Não há quiz de estilos de aprendizagem.** Foi proposto e recusado, por duas razões: a hipótese de
correspondência não tem apoio empírico, e um perfil de estilo entrega ao jovem uma explicação pronta
para o insucesso — *sou visual, por isso não consigo estudar assim*. O quiz que existe pergunta pelo
obstáculo e pelo tipo de matéria, que têm consequência real na escolha da técnica.

**A app não sabe nada da Agenda escolar, e a data escreve-se à mão.** Importar a cópia de segurança
da Agenda pouparia uma data e criaria um acoplamento invisível entre as duas apps: se o formato de
uma mudasse, a importação partia-se em silêncio. As duas ferramentas servem momentos diferentes e as
idades só se cruzam em parte.

**«Reler» não é uma técnica ativável.** Existe só na secção explicativa. Posta ao lado das outras
como opção equivalente, seria sempre a escolhida.

**O máximo são três técnicas ativas.** Um menu de oito leva sempre à mais confortável.

**O ecrã das técnicas é do jovem, sem palavra de consulta.** Uma app do próprio com uma zona
trancada pelo adulto deixa de ser sentida como dele. A restrição é clínica, não técnica: marcam-se
as técnicas em sessão e fica o botão *voltar ao que combinámos*.

**O ecrã do perfil é obrigatório, mas não prende a ferramenta.** Quem recusa partilhar avança na
mesma e volta a ver o ecrã no arranque seguinte; o Resumo diz que o perfil ainda não foi partilhado.
Prender transformaria uma ferramenta do jovem numa exigência da psicóloga.

**O que ficou por saber, escrito pelo jovem, só entra no Resumo se ele marcar.** Por omissão fica
de fora.

**Adiar não é falhar.** O bloco procura o próximo dia com espaço. Quando já não há dia nenhum antes
do teste, a app di-lo em linguagem de realidade. Não há contadores de dias falhados nem sequências
que se partem.

**«Isto já sei» fecha a primeira passagem e mantém a revisão.** O desfasamento entre o que o jovem
dá por sabido e o que se confirma na revisão é o dado clínico mais útil da ferramenta, e deriva-se
sozinho do uso.

**A app nunca enche o tempo livre.** Respeita o limite diário escolhido, um dia de folga que não se
negoceia, e um tempo reservado todos os dias para jantar, banho e descanso.

**Mudar o horário só afeta os dias que ainda não chegaram.** Cada bloco guarda o dia e a duração que
valiam quando foi criado.

**O Resumo não nomeia problemáticas.** É sempre lido pelo jovem antes de sair da app; ninguém deve
receber uma etiqueta clínica pelo telemóvel. O Resumo descreve o que ele marcou, com as palavras
que ele viu no ecrã. A leitura clínica é da consulta.

## Fronteira com a avaliação

Três pontos aproximam-se de instrumento e foram mantidos do lado da ferramenta:

**As duas perguntas de fora do estudo** — *não me apetece nada* e *ando sempre cansado* — são
indicação clínica pedida pela autora. Não têm escala, frequência, seguimento nem pontuação, e não
alteram o plano. São uma marca que vai para a consulta, não um rastreio.

**As notas dos testes ficam fora.** Cruzar plano cumprido com resultado obtido transformaria a app
numa medida de desempenho alimentada por dados que o próprio introduz sobre si. As notas têm sítio
próprio, no módulo protegido da Agenda escolar.

**As contagens medem uso da app.** O Resumo leva sempre denominador explícito, nunca percentagem, e
uma linha final que diz o que as contagens medem e o que não medem.

## Limitações conhecidas

- **A antecedência com que começou a estudar mede quando fechou o primeiro bloco na app**, não
  quando abriu o caderno. Um jovem que estude sem marcar aparece como quem não estudou.
- **Um obstáculo assinalado no quiz não é diagnóstico de nada.** É o que o jovem reconheceu de si
  próprio num dia, com dez frases à escolha.
- **A app não sabe se o resumo chegou à psicóloga.** Não há servidor nem contacto; qualquer portão
  é de confiança.
- **Um telemóvel gere.** Não há sincronização entre aparelhos; a cópia de segurança serve para
  mudar de aparelho, não para trabalhar em dois.
- **O tempo livre calculado é o que o jovem declarou**, e adolescentes subestimam o tempo que
  perdem entre chegar a casa e sentar-se.
- **Nada disto substitui a consulta**, e o plano não se ajusta a quem tem a matéria mal organizada
  na origem — se ele não sabe o que tem de estudar, os pedaços saem errados.
