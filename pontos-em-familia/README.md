# Pontos em Família

**Autoria:** Ricardina Correia — Psicologia Pediátrica
**Versão:** 2.0 · agosto de 2026
**Aplicação:** `index.html` (ficheiro autónomo, sem dependências externas)
**Fonte:** `fonte.jsx` (código legível, a partir do qual o HTML é gerado)

Sistema de pontos para uso doméstico, entregue às famílias em acompanhamento. Os pais registam
tarefas cumpridas e regras quebradas; cada criança tem uma meta própria e troca pontos por prémios
combinados.

---

## Para quem

Crianças dos 5 aos 14 anos, com escalões etários a filtrar as tarefas propostas. Funciona com filho
único ou vários irmãos, com listas independentes por criança quando necessário.

Até aos 7 anos a app conta os pontos **por dia**; a partir dos 8, **por semana**. É automático pela
idade e alterável por criança. Nas idades mais novas: meta baixa (20 a 40), prémio da meta muito
concreto e um prémio de loja barato ao alcance de dois ou três dias.

## Ficha de acompanhamento

A ferramenta é entregue com `Pontos-em-Familia-para-os-pais.docx`, com o endereço impresso e em
código QR, a instalação passo a passo, o raciocínio clínico por trás de cada opção de desenho, e o
Resumo como via de partilha.

## Como se entrega a uma família

1. Enviar o endereço da app (GitHub Pages). Não se envia o ficheiro: sem endereço fixo, o iPhone não
   deixa adicionar ao ecrã principal e os dados não persistem.
2. Os pais abrem no telemóvel — Safari no iPhone, Chrome no Android — e fazem *Adicionar ao ecrã
   principal*. Fica com ícone próprio.
3. **Um telemóvel gere o sistema.** Não há sincronização automática: os dados vivem no aparelho.
4. Juntar cada pessoa, rever as três listas **com a criança presente**, definir o prémio da meta.
5. Deixar a meta de partida duas semanas; só depois usar *Sugerir*, que calcula com o histórico real.
6. A criança vê o placar no telemóvel dos pais. Não há versão para o telemóvel dela: sem
   sincronização, mostraria pontos desatualizados.

## O que a app faz

- Tarefas, penalizações e prémios editáveis, com pausa em vez de apagar.
- Atribuição por criança em qualquer das três listas.
- Dois modos de placar: metas individuais (por omissão) ou classificação entre irmãos.
- Ritmo da meta por criança: diário até aos 7 anos, semanal a partir dos 8, com histórico de 7 dias
  ou de 5 semanas e contagem de dias/semanas seguidos.
- Bónus de pontos ao fechar o dia ou a semana com a meta cumprida, configurável, com ecrã de celebração.
- Catálogo de partida: 43 tarefas, 9 penalizações e 18 prémios, todos editáveis.
- Loja de prémios com saldo e estimativa de tempo a poupar.
- Fecho de ronda com arquivo no quadro de honra, com ou sem reposição dos saldos.
- Resumo em texto, da família toda ou de uma criança, para partilha voluntária pelos pais.
- Avatares construídos (pele, cabelo, expressão, óculos, fundo) ou ícone à escolha.
- Alternância entre esquema de telemóvel e ecrã largo (esta só a partir de 900 px).

## Fundamento

**Mecanismo:** economia de fichas — reforço positivo contingente e imediato, com um símbolo
intermédio (os pontos) trocável por reforços combinados com a família, e custo de resposta
limitado nas penalizações.

**O que a evidência sustenta:** sistemas de fichas bem construídos aumentam comportamentos-alvo em
casa e na escola, sobretudo quando os alvos são poucos, descritos como comportamentos observáveis,
e o reforço chega depressa. O envolvimento da criança na escolha das listas e dos prémios é parte
do procedimento, não cortesia.

**O que a evidência não sustenta:** nada nesta app está validado como intervenção, e o suporte ser
digital em vez de um quadro na parede não tem apoio empírico próprio. Os valores por omissão das
tarefas e das penalizações são um ajuste por raciocínio clínico, não por dados — estão para rever
com uso real, e a v1.2 di-lo. O limiar dos 8 anos entre ritmo diário e semanal é decisão clínica,
não achado empírico. A app nunca afirma que funciona.

## Fronteira com a avaliação

Os lançamentos guardam data, tipo, comportamento e valor: é um registo comportamental fino, e é a
parte desta ferramenta que mais se aproxima de um instrumento. Fica do lado das **ferramentas** por
três razões, e as três têm de se manter.

**Os dados servem à família primeiro.** O placar existe para a criança se ver a si própria, não
para produzir medidas.

**A partilha é voluntária e por texto.** O Resumo é escrito em português corrido, lido pelos pais
antes de sair, e a app não conhece o meu contacto. Chega-me, por isso, necessariamente incompleto —
e não deve ser lido como frequência real de comportamentos.

**Nada é apresentado como medida da criança.** As contagens de metas cumpridas levam denominador
explícito — «2 de 3 semanas» — e nunca percentagem. Uma percentagem parece uma cotação, e não é.

## Decisões de desenho que não devem ser revertidas sem pensar

- **Penalizações descrevem comportamentos, não rotulam a criança.**
- **A cor de cada pessoa é fixa.** É elemento de leitura do placar. Personaliza-se o fundo do avatar.
- **Mudar a pontuação de uma tarefa não reescreve o passado.**
- **Gastar prémios não faz perder posição no placar.**
- **Fechar ronda não zera os saldos por omissão.**
- **Sem variação de corpo, peso ou altura nos avatares.**
- **A loja não é bloqueada em semanas de meta falhada.** Evita a dupla perda.
- **O número sugerido de tarefas orienta, não bloqueia.** Bloquear levaria a juntar tarefas numa só.
- **A contagem de metas cumpridas nunca recua.** Mostra-se «2 de 3 semanas», não «2 semanas
  seguidas». Uma sequência que se parte apaga o que a criança construiu, e faz uma semana má valer
  mais do que as boas todas.
- **O limiar dos 8 anos é decisão clínica**, não técnica. Rever com dados de uso real.
- **Não há versão para o telemóvel da criança.** Sem sincronização, um placar desatualizado é pior
  do que nenhum. A consulta faz-se com os pais ao lado.
- **A app não conhece o contacto da psicóloga.** O resumo é partilhado pelos pais, por iniciativa
  deles, pela via que escolherem.

## Dados e privacidade

- Tudo fica no armazenamento local do browser daquele aparelho. Não há servidor, conta nem recolha.
- Apenas nomes próprios. Sem apelidos, identificadores clínicos, morada, escola ou datas de nascimento.
- O resumo em texto é a via prevista para chegar à consulta, e só por ação dos pais.
- A cópia de segurança é o ficheiro em bruto: serve para salvaguarda e para passar o placar a outro
  aparelho da casa. Só deve ser enviada à psicóloga se tiver sido combinado.

## No registo clínico

Registar como **ferramenta entregue** — versão e data —, não como instrumento com cotação. A app não
devolve dados ao processo do doente e não deve prometer que devolve.

## Limitações conhecidas

- **Sem sincronização entre aparelhos.** Um telemóvel gere; os outros recebem cópias manuais.
- **Limpar os dados do browser ou trocar de telemóvel sem cópia apaga o histórico.** Convém copiar
  ao fechar cada ronda.
- Não envia notificações.
- Não é indexável por motores de busca, mas quem tiver o endereço entra: a restrição é de
  divulgação, não de segurança.
- Em navegação privada, os dados desaparecem ao fechar a janela — serve para testar, não para usar.

## Como o `index.html` é gerado

O ficheiro é montado a partir de `fonte.jsx`:

1. O JSX é compilado para JavaScript com Babel, **em modo clássico** (`runtime: "classic"`). O modo
   automático gera instruções `import` e o ficheiro deixa de abrir.
2. O CSS é gerado com o Tailwind CLI, limitado às classes usadas (~9 KB).
3. React e ReactDOM (UMD de produção), CSS, código, logótipo e ícone são embebidos no HTML.
4. `window.storage` é substituído por uma camada sobre o armazenamento local, com a mesma interface.

Resultado: ~337 KB num ficheiro, sem um único pedido externo. Abre sem internet.

## Atualizar

Substituir o `index.html` no mesmo endereço. Os pontos das famílias não se perdem, porque estão nos
telemóveis delas. **Não mudar o nome do repositório nem da pasta**: o endereço muda com eles e as
famílias perdem o acesso aos seus dados.

## Identidade das ferramentas

Logótipo Ricardina Correia no cabeçalho, no arranque, no rodapé e no resumo. Azul `#9FB6D0` reservado
à autoria. Ícone de app próprio por ferramenta — quadrado branco, cantos a 22% — para se distinguirem no ecrã
principal. **O desta é o desenho à mão da autora**, vetorizado: uma medalha com fita e um coração.
Gera-se com `python3 icone.py`, a partir do caminho em `traco-medalha.txt`; para refazer desde a
fotografia, `python3 icone.py --refazer foto.jpeg`.

**É a única ferramenta policromática**, e é isso que a marca como principal: o desenho é pintado em
quatro faixas verticais, uma por cada acento do projeto. Português europeu, botões com verbos de ação,
comportamentos descritos em vez de pessoas rotuladas.
