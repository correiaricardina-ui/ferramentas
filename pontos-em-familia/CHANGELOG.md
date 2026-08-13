# Registo de versões — Pontos em Família

Formato: cada versão indica o que mudou e o que isso implica para famílias que já estejam a usar
a ferramenta.

---

## v2.0 — 13 de agosto de 2026

- **Ícone novo: é o desenho à mão da autora**, não uma reconstrução. Uma medalha com fita e um
  coração — o prémio, que é o que a ferramenta é. Substitui o anel de quatro arcos.
- **Continua a ser a única ferramenta policromática**, que é o que a distingue à distância como
  ferramenta principal: o desenho é pintado em quatro faixas verticais, uma por cada acento do
  projeto. Como é um traço só, a cor não se pode dar curva a curva — usam-se quatro `clipPath`.
- Com isto, **as cinco ferramentas passam a ter o traço da autora**, e os corações que se repetem
  em todas dão ao conjunto uma assinatura comum.
- O `fonte.jsx` não muda: o ícone vive apenas nas etiquetas do `index.html`.
- Quem já tiver a app no ecrã principal pode ter de a remover e voltar a juntar para ver o ícone
  novo. **Os pontos não se perdem**, porque estão presos ao endereço e não ao ícone.

---

## v1.9 — 6 de agosto de 2026

- **A contagem de metas cumpridas deixa de ser uma sequência.** Onde dizia «3 semanas seguidas»,
  passa a dizer **«3 de 5 semanas com a meta cumprida»** — no placar, no ecrã de celebração e no
  Resumo. Uma sequência que se parte apaga o que a criança construiu: uma semana falhada valia mais
  do que todas as boas anteriores, e isso contradizia a regra da casa de que o progresso só sobe.
  A nova contagem nunca recua e traz denominador explícito, que é o que o Resumo precisa para não
  parecer uma cotação.
  **Não há perda de dados:** a contagem é calculada a partir dos lançamentos que já existem, e
  placares antigos passam a mostrá-la sem qualquer conversão.
- **Ficha para os pais** em Word, com o endereço impresso e em código QR, instalação em iPhone e
  Android, o raciocínio clínico por trás do desenho, e o Resumo como via de partilha. Era a única
  ferramenta sem documento de acompanhamento.
- **README:** secções novas de **Fundamento** — o mecanismo emprestado e os seus limites — e de
  **Fronteira com a avaliação**. Corrigido o traço do ícone de 11,5% para cerca de 11%, alinhando
  com as instruções do projeto.
- Nenhuma alteração ao funcionamento dos pontos, das metas, da loja ou das rondas.

---

## v1.8 — 4 de agosto de 2026

- **Sugestão do número de tarefas por criança.** Cada pessoa na aba Família mostra quantas tarefas
  vê e quantas costumam chegar para aquela idade (3 a 5 até aos 7 anos; 5 a 7 dos 8 aos 11; 6 a 9
  a partir dos 12). Acima de duas além do máximo, o aviso fica laranja e sugere pôr as restantes em
  pausa. O mesmo aviso aparece no ecrã de pontuar.
- **Não é um limite.** Sugere-se, não se bloqueia: um limite rígido levaria os pais a juntar tarefas
  numa só, com descrições vagas, e perder-se-ia a precisão do registo. Os intervalos são valores de
  partida, a rever com uso real.

---

## v1.7 — 4 de agosto de 2026

- **Celebração ao fechar o dia ou a semana.** Fechar a meta deixa de ser um registo silencioso: passa
  a mostrar um ecrã curto com o avatar da criança, os pontos, os dias ou semanas seguidos, o bónus e
  o prémio conquistado. Ritualiza o fecho do ciclo, que é o momento clínico que interessa. Respeita a
  preferência do sistema por movimento reduzido.
- **Catálogo alargado**: 43 tarefas por omissão (antes 25) e 18 prémios (antes 8). Entre as novas,
  algumas de uso terapêutico direto — fazer o exercício de respiração combinado, pedir ajuda em vez
  de gritar, falar sobre um problema, tomar a medicação à hora certa. Só se aplica a placares novos.

---

## v1.6 — 4 de agosto de 2026

- **Modo de consulta removido.** Sem sincronização, o telemóvel da criança ficaria congelado no
  momento da última cópia — mostrando pontos desatualizados, que é pior do que não mostrar nada.
  A criança vê o placar no telemóvel dos pais. Removidos o painel de ativação, o desbloqueio por
  código e o painel do próprio avatar.
- **Não indexação**: etiquetas `noindex/nofollow` no ficheiro e `robots.txt` na raiz do repositório.
  As ferramentas são entregues caso a caso, não se destinam a ser encontradas por pesquisa.
- Cópia de segurança reposicionada como salvaguarda e mudança de aparelho, já não como forma de
  pôr o placar no telemóvel da criança.

---

## v1.5 — 4 de agosto de 2026

Mudança de suporte: a app deixa de viver dentro do Claude e passa a ficheiro HTML autónomo,
alojado em GitHub Pages.

- **Armazenamento local.** Os dados passam a ficar no browser do aparelho. Sem contas, sem servidor,
  sem login — que era o que impedia as famílias de usar a versão anterior.
- **Fim do código de família e da sincronização automática.** Um telemóvel gere o sistema. Em
  substituição, um painel discreto de **cópia de segurança**, para salvaguarda e para passar o placar
  a outro aparelho da casa.
- **Ficheiro sem dependências externas**: React, CSS, logótipo e ícone embebidos (~337 KB). Abre sem
  internet, mesmo à primeira.
- **Ícone próprio da app** — anel de quatro cores —, distinto do logótipo, para as ferramentas se
  distinguirem entre si no ecrã principal. Manifesto incluído para instalação no Android.
- **Correções de ecrã estreito**: a lista da família e o editor de tarefas deixavam o nome e o texto
  cortados a 360 px; passaram a duas linhas. Retiradas margens que desperdiçavam largura.
- Alternância entre esquema de telemóvel e ecrã largo, esta só a partir de 900 px.

---

## v1.4 — 3 de agosto de 2026

- **Meta diária, definida por criança.** Cada pessoa conta os pontos por semana ou por dia — numa
  casa pode haver uma criança de 5 anos em ritmo diário e outra de 12 em ritmo semanal.
- **A idade decide por omissão: até aos 7 anos conta-se por dia, a partir dos 8 por semana.** Uma
  escolha explícita dos pais prevalece sobre a idade. Ao mudar a idade através do limiar, a meta
  ajusta-se ao novo ritmo apenas se ainda estiver no valor de partida.
- Em ritmo diário: anel com os pontos de hoje, histórico dos últimos 7 dias, sequência em dias e
  botão *Fechar o dia*. O bónus e o prémio da meta passam a poder ser entregues uma vez por dia.
- Sugestão de meta adaptada: média dos últimos 7 dias, com 30 por omissão sem histórico.
- Resumo indica meta diária ou semanal, conforme o caso.

---

## v1.3 — 3 de agosto de 2026

- Idade mínima passa dos 6 para os **5 anos**; seletores passam a cobrir 5 a 17.
- Quatro tarefas novas próprias dessa idade: vestir o pijama, lavar as mãos antes de comer,
  guardar casaco e sapatos, ir sozinho à casa de banho.
- Mínimos revistos em oito tarefas para que uma criança de 5 anos veja uma lista utilizável.
- Idade por omissão ao juntar alguém passa de 8 para 7.

---

## v1.2 — 3 de agosto de 2026

- **Bónus ao cumprir a meta.** Fechar a semana com a meta cumprida passa a somar pontos ao saldo
  (20 por omissão, configurável, zero desliga). Liga as metas à loja pelo lado positivo, sem
  bloquear a loja em semanas falhadas.
- **Resumo por criança**, além do resumo da família, com seletor no painel do resumo.
- **Penalizações por omissão reduzidas**: mentir 20→10, bater 25→15, faltar ao respeito 10→5,
  gritar 10→5, ecrãs 10→5, estragar 20→10, recusar deitar 10→5, desarrumação 5→3. Ajuste provisório
  por raciocínio, não por dados; a revisão a sério fica pendente de uso real em várias famílias.
  Só se aplica a placares novos — quem já tem listas montadas mantém os valores.

---

## v1.1 — 3 de agosto de 2026

- Código de família passa a ser **atribuído pela psicóloga**, não escolhido pela família. O painel
  de partilha pede o código recebido e avisa que quem o souber vê e altera os pontos.
- Botão discreto de geração de códigos (`tejo-kqm4718`), identificado como uso da psicóloga.
- Folha de entrega aos pais reescrita: os dois códigos — o da família e o do telemóvel da criança —
  passam a estar distinguidos à cabeça, com campos para os escrever.
- Ordem obrigatória documentada para o telemóvel da criança: ligar o código da família **antes** de
  ativar o modo de consulta, sob pena de ficar sem acesso à aba Família.

---

## v1.0 — 3 de agosto de 2026

Primeira versão entregável.

**Base**
- Membros da família com idade, avatar e cor própria.
- Tarefas, penalizações e prémios editáveis, com escalões etários nas tarefas.
- Registo de lançamentos com anulação.

**Placar**
- Modo de metas individuais, por omissão: meta semanal por criança, anel de progresso, histórico
  das cinco semanas anteriores e contagem de semanas seguidas cumpridas.
- Modo alternativo de classificação entre irmãos, com pódio.
- Filtros por ronda, semana, mês e desde o início.
- Sugestão automática de meta a partir do histórico de cada criança.

**Prémios**
- Loja com saldo acumulado e estimativa de semanas de poupança.
- Prémio da meta, desbloqueado ao cumprir a semana, com registo de entrega.

**Rondas**
- Fecho de ronda com arquivo no quadro de honra e reposição opcional dos saldos.

**Partilha e acesso**
- Código de família para sincronizar telemóveis dos adultos.
- Modo de consulta para telemóveis das crianças, protegido por código, com edição do próprio
  avatar como única exceção.
- Resumo em texto para partilha voluntária pelos pais.

**Identidade**
- Marca Ricardina Correia — Psicologia Pediátrica no cabeçalho, no arranque, no rodapé e no
  resumo partilhável.
- Direção visual clara, com acentos vivos por criança.

**Avatares**
- Construtor em SVG: pele, cabelo e cor, expressão, óculos, fundo.
- Alternativa de ícone para quem não quer construir.

---

## A considerar em versões futuras

- Revisão dos valores por omissão das penalizações **com dados reais** de várias famílias, para
  substituir o ajuste provisório da v1.2.
- Verificar, no primeiro piloto, se famílias já a usar recebem automaticamente as versões novas.
