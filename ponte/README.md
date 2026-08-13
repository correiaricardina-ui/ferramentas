# Ponte casa–escola

**Autoria:** Ricardina Correia — Psicologia Pediátrica
**Versão:** 1.0 · agosto de 2026
**Aplicação:** `index.html` (ficheiro autónomo, sem dependências externas)
**Fonte:** `fonte.jsx` (código legível, a partir do qual o HTML é gerado)

Cartão diário de comportamento para crianças com dificuldades de atenção e de comportamento em
contexto escolar. O professor marca dois ou três alvos ao fim do dia e envia uma mensagem à
família; os pais dão nessa mesma noite um reforço combinado.

---

## Para quem

**1.º ciclo, dos 6 aos 10 anos, com um professor titular.**

O 2.º e o 3.º ciclo ficaram deliberadamente de fora. Com oito a dez professores, ou o cartão é
recolhido pelo diretor de turma — que não vê o comportamento — ou cobre uma ou duas disciplinas e
deixa de ser um cartão do dia. Isso não se resolve com código e não se resolveu aqui.

## Como se entrega

1. Configurar em consulta, no telemóvel dos pais: nome próprio, palavra de consulta.
2. Enviar ao professor a **ligação do levantamento** (`#q=`). Ele responde e devolve o texto.
3. Em consulta, com os pais presentes, escolher os alvos, as estratégias, o critério e os prémios.
4. Enviar ao professor a **ligação do cartão** (`#p=`), ou imprimir a folha de tiras.
5. Entregar as duas fichas: `Ponte-casa-escola-para-os-pais.docx` e
   `Ponte-casa-escola-para-o-professor.docx`.

**Um telemóvel gere** — o dos pais. Dois pais em duas casas ficam com dois registos que não se
juntam.

## O que a app faz

- Levantamento com o professor: 38 comportamentos em oito grupos com linha livre por grupo,
  contextos observados, o que já corre bem, quando é pior, 15 estratégias já tentadas, e
  sinalização do que não é alvo de cartão.
- Cartão diário: dois ou três alvos, manhã e tarde, três respostas por célula.
- Biblioteca de 31 estratégias agrupadas por função, com versão de escola, versão de casa e uma
  linha «quando não usar». O texto de casa edita-se em consulta.
- Períodos: mudar alvos abre período novo e reemite a ligação do professor.
- Prémio surpresa da noite (35 de partida), com duas trocas; quadro de oito peças, desligável.
- Revisão semanal simétrica: professor e pais, vinte segundos cada.
- Cartão em papel com cinco tiras destacáveis, uma por dia.
- Resumo em texto corrido e cópia de segurança.

## Fundamento

**Mecanismo:** cartão diário de comportamento (*daily report card*) com reforço em casa no próprio
dia. Alvos poucos, observáveis, escritos na forma positiva; marcação breve ao fim do dia; a
consequência acontece em casa nessa noite.

**O que a evidência sustenta:** é a **combinação** que tem apoio — o cartão sozinho, sem o reforço
em casa nesse dia, passa a ser um relatório. Os alvos devem ser poucos e descritos como
comportamentos; a marcação tem de ser rápida o suficiente para se sustentar todos os dias. A
literatura sobre prognóstico a longo prazo aponta menos para a desatenção e mais para o
cumprimento com os adultos e a relação com os pares — é por isso que o bloco de cumprimento vem à
cabeça do levantamento e que os itens de pares existem.

**O que a evidência não sustenta:** nada nesta app está validado como intervenção. O suporte ser
digital em vez de um cartão de papel não tem apoio empírico próprio — e o papel continua a ser um
caminho de primeira classe, não um plano B. Os quatro níveis de critério, o número de peças do
quadro, as duas trocas de prémio e o limite dos cinco dias sem registo são decisões clínicas, não
achados. As 31 estratégias são procedimentos correntes de gestão comportamental e de treino
parental, descritos: a app não afirma que funcionam, não as ordena por eficácia e não inventa
referências. **A app nunca afirma que é eficaz ou que está validada.**

## Fronteira com a avaliação

Esta é a ferramenta do catálogo que mais se aproxima de um instrumento, por três razões: os dados
são produzidos por um **terceiro informante profissional**, viajam entre aparelhos, e o cartão
diário é usado em investigação como medida de progresso. Fica do lado das ferramentas, e três
coisas têm de se manter para continuar assim.

**O levantamento não é uma escala.** Não tem cotação, nem total, nem ordenação por gravidade
calculada pela app, nem ponto de corte. O impacto marca-se por escolha — até três — e não por
graduação. Não serve de linha de base e não se repete para comparar. Se um dia for preciso medir
mudança com o professor, isso é uma escala validada, administrada à parte, e não se faz aqui.

**A app não interpreta.** Não declara que um alvo está consolidado, não diz onde o padrão mudou,
não sugere alterar o critério aos pais nem à criança. O sinal de subir o critério aparece **apenas
na área do plano**, atrás da palavra de consulta, como contagem com denominador.

**As contagens não são medida da criança.** Medem o que foi marcado, por quem marcou — e o resumo
diz isso por extenso. Uma sequência de dias fracos pode ser uma má fase ou um professor a marcar à
pressa à sexta-feira, e as duas coisas não se separam depois.

## Decisões de desenho que não devem ser revertidas sem pensar

- **O professor não conhece o critério do dia.** Saber o limiar leva qualquer adulto a arredondar
  para a criança ganhar, e a marcação deixa de dizer o que se passou.
- **O critério conta proporção do que foi observado, não número de marcas.** Com «não vi», o número
  de células muda de dia para dia; um critério em número penalizaria a criança sempre que o adulto
  marcasse menos. **O arredondamento é sempre a favor dela.**
- **O critério começa sempre no nível 1**, sem cálculo. Baixar é livre; **subir pede a palavra de
  consulta**, porque subir tem de ser um momento dito à criança e não uma mudança silenciosa.
- **«Não vi» e «sem cartão» não são falhas** e não interrompem nada. Dias sem cartão são a falha
  número um na prática e têm de existir como estado.
- **O que se ganhou na escola não se perde por causa do que acontece em casa.**
- **O prémio é sempre uma coisa a mais, nunca a devolução de uma coisa normal.** O dia depende de
  outro adulto se ter lembrado de marcar: nada do que é da criança por direito pode ficar refém
  disso.
- **Prémio pequeno e diário, revelado ao acaso, nunca escolhido por um adulto.** Um prémio escolhido
  volta a ser um pedido negociável. Duas trocas; na segunda sai um que não exige tempo de adulto.
- **Sem sequências, sem contadores de dias falhados, sem nada que se parta.** O quadro só sobe.
- **A revisão de estratégias é semanal, nunca diária.** Ninguém consegue julgar diariamente o efeito
  de uma estratégia, e um registo diário transformaria o cartão numa avaliação do professor.
- **Não se pergunta ao professor se aplicou a estratégia em cada dia.** A estratégia aparece como
  lembrete, não como casa a marcar.
- **Retirar um alvo consolidado é um momento, não um desaparecimento**, e vê-se no ecrã da criança.
  Abre período novo; o passado guarda os alvos que valiam na altura; o resumo não soma através da
  fronteira.
- **Nada entra sem os pais verem.** A importação tem ecrã de confirmação e pergunta antes de
  substituir um dia.
- **Os dois itens de vitimização** — ser gozado, ser excluído — ficam num bloco à parte e **não
  podem ser escolhidos como alvos**. Não são comportamentos da criança: não têm versão positiva nem
  estratégias associadas, e o código impede que apareçam na escolha de alvos.
- **Os prémios de comida e de tempo de ecrã existem, mas são os primeiros a pôr em pausa.** Doces
  ganhos por bom comportamento associam comida a mérito; o ecrã funciona como reforço mas acabar o
  ecrã à hora de deitar cria uma segunda guerra, precisamente na noite em que a criança ganhou. Por
  isso o único prémio de ecrã diz, no próprio texto, que é antes do banho e nunca antes de dormir.
- **O bloco de sinalização não gera alvos.** Agressão a um adulto, sair do recinto, destruir
  material de propósito, dizer que se quer magoar, recusa de ir à escola: o texto manda falar com a
  psicóloga antes de escolher alvos.
- **A app não é um canal de mensagens.** Só passa o cartão.
- **Sem registo de medicação e sem cruzamento entre comportamento e medicação.** É instrumento e é
  território médico.
- **O quadro de peças é ligável e desligável.** Existe porque a Rotina da manhã e da noite tem o
  mesmo mecanismo, e dois acumuladores de imagem em paralelo duplicam a mesma peça de reforço. O
  critério de o ligar ou não é da psicóloga. **Desligar não apaga peças já reveladas.**
- **Não se prescreve ao mesmo tempo que outra ferramenta com o mesmo mecanismo.** Duas economias de
  reforço em paralelo confundem a criança e desvalorizam as duas. Mecanismos diferentes podem
  coexistir; a decisão é da psicóloga, caso a caso, e a pausa preserva sempre os dados e os saldos.
- **A app não conhece o contacto da psicóloga.** Tudo o que sai, sai por ação de uma pessoa.

## Dados e privacidade

- Os dados da família ficam no armazenamento local do telemóvel dos pais, sob a chave `ponte:v1`.
  No aparelho do professor guarda-se apenas `ponte:rascunho`, com o que ainda não foi enviado, e
  limpa-se no envio.
- **Os dados viajam depois do cardinal.** O que está depois de `#` não segue no pedido ao servidor;
  no ponto de interrogação iria parar aos registos do GitHub.
- Apenas nomes próprios. Sem apelidos, sem identificadores clínicos, sem morada, sem escola.
- **O que sai do aparelho passa pelo WhatsApp ou pelo email do professor**, como já passa hoje em
  papel na mochila. Não há recolha nossa, mas há informação sobre uma criança a circular. Está
  escrito na ficha dos pais e na folha do professor.
- **A ligação do cartão fica no telemóvel do professor e não há forma de a revogar** no fim do ano
  ou se ele mudar de escola. A app dos pais pode gerá-la outra vez, o que resolve o professor novo,
  mas não apaga a antiga.
- O texto do levantamento é mais rico do que o cartão diário. Os pais devem ver o que foi perguntado
  e o que voltou.

## Limitações conhecidas

- **Sem sincronização entre aparelhos.** Não é preciso: o telemóvel do professor não guarda cópia
  nenhuma dos dados da família, produz uma mensagem e entrega-a. Mas dois pais em duas casas ficam
  com dois registos separados.
- **A ligação pode não funcionar no telemóvel dos pais.** Se abrir dentro do navegador interno do
  WhatsApp, o armazenamento pode não ser o mesmo do navegador onde a app vive, e o dia entra numa
  app fantasma. Não há solução limpa. A mitigação é o desenho: a mensagem legível é o mecanismo, a
  ligação é o atalho, e marcar à mão são três toques.
- **A app não sabe quais são os dias letivos** e não tenta saber. O resumo tem três categorias —
  dias com cartão, dias marcados sem cartão, e datas sem registo — e diz isso por extenso.
- **O gradiente manhã/tarde só aparece** se as duas colunas tiverem sido mesmo marcadas em pelo
  menos cinco dias.
- **Só um adulto marca.** Não há modo com dois professores a preencher colunas diferentes.
- **Não envia notificações.**
- Não é indexável, mas quem tiver o endereço entra: a restrição é de divulgação, não de segurança.
- Em navegação privada os dados desaparecem ao fechar a janela.

## Por verificar antes da primeira entrega

- **Imprimir o cartão em papel com três alvos.** Com dois alvos a folha ocupa cerca de dois terços
  de uma A4; com três fica no limite e pode empurrar a quinta tira para uma segunda página.
- **Medir a ligação do levantamento respondido num telemóvel real.** É a mais longa das quatro e
  ainda não foi confirmada a atravessar o WhatsApp intacta.
- **As três listas estão fechadas na versão longa**, por decisão da autora: 38 comportamentos, 31
  estratégias, 35 prémios e 15 estratégias já tentadas. Encurtam-se com uso real, à medida que se
  perceber o que ninguém marca. Cortar itens muda texto e não muda estrutura: substitui-se o bloco
  de código dentro do `index.html` sem recompilar o CSS.

## No registo clínico

Registar como **ferramenta entregue** — versão e data —, não como instrumento com cotação. O
levantamento é um menu que acelera uma conversa clínica, não uma medida, e não deve ser arquivado
como se fosse.

## Como o `index.html` é gerado

```bash
npx tailwindcss -i entrada.css -o estilo.css --minify
node compilar.js
```

Babel em **modo clássico** (`runtime: "classic"`), sem uma única instrução `import` ou `export`.
React e ReactDOM UMD, CSS, logótipo e ícone embebidos. As duas etiquetas de ícone são PNG de
512×512. Resultado: ~293 KB num ficheiro, sem um único pedido externo.

`icone.py` gera `icone.png`, `icone.svg` e a prova a 60 píxeis. `ficha-pais.js` e
`folha-professor.js` geram os dois documentos Word, a partir de `pecas.js` e do `qr.png` gerado e
verificado por `gerar-qr.py`.

## Verificação

`teste.js` corre treze percursos completos numa DOM simulada: arranque sem dados, modo do professor,
marcação e composição da mensagem, levantamento, importação e confirmação pelos pais, revelação do
prémio, resumo sem percentagem, dia sem cartão, criação do plano a partir do levantamento, o
critério a arredondar a favor da criança, retirada de um alvo consolidado, e as cinco tiras do
cartão em papel.

## Atualizar

Substituir o `index.html` no mesmo endereço. Os dados das famílias não se perdem: estão nos
telemóveis delas, presos ao endereço. **Não mudar o nome da pasta.**

Se a alteração for pequena, não recompilar o CSS — substituir apenas o bloco de código da app
dentro do `index.html` existente.

## Identidade

Logótipo no cabeçalho, no arranque, no rodapé e no fim do resumo. Azul `#9FB6D0` reservado à
autoria.

**Ícone: desenho à mão da Júlia** — casa, criança e escola ligadas por um tracejado — em ameixa
`#8E3B6B`, cor não repetida no catálogo. O traço é o dela e não foi redesenhado nem regularizado.
Sobre o original fizeram-se quatro coisas, todas documentadas em `icone.py`: remover o gradiente do
papel e a sombra da fotografia; **aproximar horizontalmente os três elementos e encurtar o
tracejado**, sem alterar um único traço, porque a composição original tem mais do dobro da largura
da altura e não cabia num quadrado sem ficar ilegível; engrossar uniformemente seis píxeis, para
aguentar 60 píxeis; e colorir.

Ficam guardados `desenho-julia.png` (traço limpo, em bruto, preto sobre branco) e
`desenho-julia.svg` (o mesmo, vetorizado). São a fonte: para refazer o ícone, parte-se deles e não
da fotografia.

**A tabuleta da escola diz «school».** À escala do ícone as letras deixam de se ler e ficam como
marcas dentro de uma tabuleta, mas o desenho original está em inglês e o projeto é todo em
português europeu. Fica assinalado por ser decisão da autora do desenho, não uma coisa a corrigir
sem lhe perguntar.
