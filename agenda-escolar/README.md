# Agenda escolar e mochila

Ferramenta clínica de Ricardina Correia · Psicologia Pediátrica.
Dos 8 aos 15 anos. Usada pelo próprio jovem, no telemóvel dele.

Ficheiro autónomo: `index.html` abre em qualquer telemóvel ou computador, sem instalar nada,
sem conta e sem ligação à Internet depois de carregado.

---

## O problema clínico

A partir do 5.º ano o número de disciplinas, professores e materiais multiplica-se e a exigência
sobre as funções executivas dá um salto. Esquecer material e datas não é falta de vontade: é falha
de organização e de memória prospetiva. Os testes aparecem como surpresa, os pais entram em
vigilância e o conflito instala-se.

Se correr bem, o jovem sabe o que tem de levar amanhã e o que aí vem, sem ninguém lho perguntar.

---

## O que a app faz

**Hoje** — um único momento por dia, à hora combinada em consulta, em dois passos:

1. **«Que aulas deixaram trabalho?»** — mostra as disciplinas que ele teve hoje e ele toca nas que
   têm trabalho. Cada uma abre uma linha com descrição curta opcional e data já preenchida com a
   próxima aula dessa disciplina, calculada a partir do horário.
2. **Mochila para amanhã** — gerada do horário do dia seguinte, em três blocos: *tem de estar
   pronto* (trabalhos com entrega nas aulas de amanhã), *material* (o que pertence a cada
   disciplina) e *extras* (equipamento, instrumento, autorizações). Vai-se marcando cada item à
   medida que entra na mochila.

Por baixo: aulas de hoje e o que se aproxima.

**Horário** — fita de dias e lista vertical, editável. Em ecrã largo, a grelha completa.
Os extras recorrentes definem-se aqui, dia a dia.

**Marcar** — botão sempre acessível na barra inferior. Trabalho de casa, teste, trabalho de grupo
ou apresentação: disciplina, data e descrição curta. Datas rápidas: *próxima aula desta disciplina*
e *amanhã*.

**Semana** — lista única por data, com três cabeçalhos: *já passou*, *esta semana* (agrupada por
dia) e *depois*. Cada item fecha por *feito*, *adiado* ou *já não conta*.

**Escola** — disciplinas e material, hora do momento do dia, módulo de notas, cópia de segurança
e o Resumo.

---

## Fundamento

**Mecanismo:** apoio externo à memória prospetiva e às funções executivas — a intenção de agir passa
de um plano mental para um suporte fixo, com o gatilho encostado a um momento do dia. No módulo de
notas, calibração metacognitiva: prever antes, comparar depois, com a previsão bloqueada para não
ser reescrita à luz do resultado.

**O que a evidência sustenta:** falhas de memória prospetiva e de organização respondem melhor a
apoios externos e a rotinas com gatilho do que a esforço de vontade ou a lembretes verbais de
terceiros. Comparar previsão com resultado é um procedimento estabelecido para melhorar a exatidão
do juízo sobre o próprio desempenho, e depende do registo da previsão ser anterior e inalterável.

**O que a evidência não sustenta:** nada nesta app está validado como intervenção. O apoio ser uma
app em vez de uma agenda de papel não tem apoio empírico próprio — e o telemóvel traz consigo tudo
o resto que lá está dentro. O ritual diário depende de um gatilho externo que a app não consegue
dar, porque não notifica. E a calibração melhorar não implica que as notas melhorem: são coisas
diferentes, e a app não promete a segunda. A app nunca afirma que funciona.

## Decisões que não devem ser revertidas

**A pasta chama-se `agenda-escolar` e nunca muda.** Os dados das famílias ficam presos ao
endereço.

**Não existe secção «por entregar».** Uma secção fixa com esse nome é uma lista de dívida com nome
próprio: fica no ecrã, cresce em semanas más e é a primeira coisa que ele vê quando volta depois de
uns dias sem abrir. O que passou aparece como posição no tempo — *já passou* — e o cabeçalho
desaparece quando esvazia.

**Fechar um item tem três saídas e nenhuma conta como falha.** *Feito*, *adiado* (nova data) e
*já não conta* (o professor cancelou, a data mudou, deixou de fazer sentido). Sem a terceira saída,
a lista transforma-se num registo de dívida por coisas que já não existem.

**A pergunta diária é por reconhecimento, não por evocação.** «Há trabalhos de casa marcados?»
com *sim/não* seria respondida «não» por hábito ao fim de uma semana. Mostrar as disciplinas do dia
e pedir que toque nas que têm trabalho apoia-se na operação em que ele está melhor, é mais rápido do
que responder «sim» e depois preencher um formulário, e deixa o prazo certo sem ele pensar em datas.

**A pergunta e a mochila estão no mesmo momento.** Um gatilho por dia sobrevive; dois perdem-se.

**Não há pergunta em dias sem aulas.** Ao fim de semana e nas férias o cartão desaparece em vez de
mostrar lista vazia. Não se fabricam falhas em dias vazios.

**O dia lógico vira às 04:00, não à meia-noite.** Quem prepara a mochila à 00:30 continua a ver a
mesma mochila que via às 23:00.

**Não há sequências nem contadores de dias falhados** dentro da app. A app abre sempre no presente.

**Não há área de pais, nem envio, nem notificações.** O aparelho é dele. O Resumo é lido por ele e
mostrado a quem ele decidir.

**As descrições que ele escreve ficam fora do Resumo por omissão.** O Resumo conta quantos e em que
disciplinas; o texto dele só entra se ele ligar essa opção no momento de gerar.

**Os testes não entram na lista de coisas para pôr na mochila.** Aparecem como aviso — «amanhã tens
teste de X» — porque um teste não é um objeto que se arrume.

**Mudar valores não reescreve o passado.** Cada previsão e cada nota guarda a escala que valia no
momento em que foi escrita. Mudar a escala nas definições não altera registos antigos, e o gráfico
diz quantos registos ficaram noutra escala.

**Pausar em vez de apagar.** Disciplinas já usadas em horário ou marcações são pausadas, não
apagadas. Extras por dia pausam-se e retomam-se.

---

## Módulo de notas

Desligado por omissão. Abre-se escrevendo uma palavra combinada em consulta — não um interruptor
livre, para que a ativação continue a ser um ato clínico. A palavra atual é `bussola`
(aceita-se com ou sem acento e em qualquer caixa; para a mudar, alterar `PALAVRA_NOTAS` em
`fonte.jsx` e recompilar).

Quando ligado:

- Na véspera do teste, a app pergunta que nota ele acha que vai ter. **A explicação do bloqueio
  aparece antes de guardar**, e é sobre ele — «só assim, quando a nota chegar, podes ver o que
  estavas mesmo à espera» — nunca sobre fiabilidade do registo.
- «Prefiro não dizer» é sempre uma saída, sem insistência.
- A nota real só é perguntada **sete dias depois da data do teste** (configurável), que é o tempo
  médio de correção. Uma pergunta que chega cedo de mais ensina a ignorá-la.
- **Só se pergunta a nota de testes com previsão registada.** O módulo é sobre calibração, não sobre
  guardar notas; sem previsão, o registo da nota não teria função e a app aproximar-se-ia de uma
  caderneta.
- O gráfico mostra a **distância** entre esperado e obtido ao longo do tempo, nunca a nota. O eixo
  central é o acerto: acima, esperou mais do que teve; abaixo, esperou menos.
- Notas de final de período: uma linha por disciplina e uma coluna por período (três períodos ou
  dois semestres). Sem médias, sem ordenação por valor, sem gráfico de evolução de nota.
- Fechar o módulo não apaga nada do que já ficou escrito.

A app nunca comenta, avalia nem interpreta notas.

---

## Fronteira com a avaliação

Esta é uma **ferramenta**: os dados servem ao jovem, ficam no aparelho dele e só saem se ele quiser.
Três zonas ficam perto da fronteira e foram desenhadas para não a atravessar.

**A calibração** usa um paradigma metacognitivo emprestado da investigação, e o bloqueio da previsão
existe para proteger a validade do dado — gramática de instrumento. Continua a ser ferramenta porque
o destinatário do gráfico é o próprio jovem. **Por isso o Resumo nunca apresenta um índice** («desvio
médio de 2,3 valores»): descreve a tendência por palavras e mostra sempre o denominador.

**As contagens de adesão** não medem organização: medem utilização da app. Um jovem que se organizou
e deixou de precisar de marcar apareceria como quem falhou. **Por isso aparecem sempre com a base
explícita** — «em 2 dos 4 dias em que abriu a app e havia aulas no dia seguinte» — e nunca como
percentagem ou taxa.

**A antecedência das marcações** mede a hora a que ele transcreveu, não a antecipação real: em muitas
escolas o telemóvel está guardado durante o dia. O Resumo di-lo por escrito, todas as vezes.

Nada aqui produz um valor comparável entre jovens ou entre momentos com garantias de fiabilidade.
Se algum dia for preciso isso, é outro repositório.

---

## Limitações conhecidas

**O arranque é o maior obstáculo.** Escrever disciplinas, material e horário são vinte a quarenta
minutos — exatamente o tipo de tarefa que este jovem não faz sozinho. E é o horário que faz a
mochila funcionar: com o horário incompleto na primeira semana, a app dá listas erradas e perde a
credibilidade toda. **A configuração é para fazer em consulta.**

**A app não notifica, e o ritual vive de um gatilho.** Isto não se resolve dentro do ficheiro:
resolve-se em consulta, com um alarme no telemóvel à hora combinada, ou encostando o ritual a uma
rotina que já existe. O ecrã de arranque di-lo explicitamente e não promete notificações.

**Safari e perda de dados.** No iPhone, o armazenamento local de um site pode ser apagado ao fim de
sete dias sem visitas. Um jovem que use a app de forma irregular pode perder tudo. **Instruir sempre
a juntar ao ecrã principal** — muda o comportamento do armazenamento — e propor exportação de tempos
a tempos. É o risco técnico mais sério desta ferramenta.

**Um aparelho, um dono.** Não há sincronização. Trocar de telemóvel exige exportar e restaurar.

**Horário semanal simples.** Não há semana A / semana B nem turnos alternados. Se aparecerem casos
reais que precisem disso, é a primeira coisa a rever.

**O bloqueio da previsão pode soar a desconfiança** a alguns jovens, e perfis ansiosos podem usar o
gráfico como mais uma superfície de auto-observação. É por isso que o módulo está fechado por
omissão e a decisão é caso a caso.

---

## Estrutura da pasta

```
agenda-escolar/
├── index.html      compilado, autónomo, não indexável
├── fonte.jsx       código legível
├── icone.png / icone.svg            ícone da app — mochila, roxo #7B5BD6
├── README.md
├── CHANGELOG.md
└── Agenda-escolar-para-ti.docx      ficha de acompanhamento, escrita para o jovem
```

O `robots.txt` que bloqueia toda a indexação vive na raiz do repositório `ferramentas`, não aqui.

## Como recompilar

Com `tailwindcss@3`, `@babel/core`, `@babel/preset-react`, `react@18` e `react-dom@18` instalados:

```
npx tailwindcss -i entrada.css -o estilo.css --minify
node compilar.js
```

`compilar.js` transforma o JSX com `preset-react` em **modo clássico** (`runtime: "classic"`) e
embebe o CSS, o React, o ReactDOM, o ícone e a camada `window.storage` sobre `localStorage`.
O modo automático gera instruções `import` e o ficheiro deixa de abrir.

---

## Nota sobre o logótipo

O logótipo embebido em `fonte.jsx` (constante `LOGOTIPO`) é um **marcador de posição**. Para trocar
pelo logótipo real, substituir apenas o conteúdo dessa constante por um SVG com traço em
`currentColor` e recompilar. O azul `#9FB6D0` fica reservado à autoria.

O ícone da app é **o desenho à mão da autora**, vetorizado — mochila com ansa, correia lateral e
bolso frontal com um coração, em roxo `#7B5BD6` sobre quadrado branco — e não usa o logótipo, para que as apps se distingam entre si no ecrã principal de
um telemóvel. Gera-se com `python3 icone.py`, que produz `icone.svg`, `icone.png` e a prova a 60 píxeis, a
partir do caminho guardado em `traco-mochila.txt`. Para refazer desde a fotografia:
`python3 icone.py --refazer foto.jpeg`.

**Três coisas vieram das provas a 60 píxeis**, e valem para qualquer desenho à mão que se vetorize:
reduzir a resolução antes de traçar, porque a 1500 píxeis o grão do papel produz milhares de
segmentos que não se veem sequer a 512; engrossar o traço, porque vetorizado tal e qual ele
desaparece quando o ícone encolhe; e ocupar cerca de três quartos do quadrado.

**O `apple-touch-icon` tem de ser PNG.** O iPhone não aceita SVG nessa etiqueta: em vez do ícone,
mostra uma miniatura cinzenta da página. O `index.html` traz PNG de 512 no `apple-touch-icon` e SVG
no `icon`.

## Sistema de ícones entre ferramentas

O que distingue as apps no ecrã principal é a **silhueta**, e só depois a cor. As duas primeiras
ferramentas ocupam a família das silhuetas circulares — o Pontos em Família é um anel de quatro
arcos com as quatro acentuações, o Entre Irmãos são dois anéis em magenta e turquesa. **Nenhuma
ferramenta nova usa silhueta circular**, e cada uma usa **uma só cor**: a policromia fica reservada
à ferramenta principal.

| Ferramenta | Silhueta | Cor |
|---|---|---|
| Pontos em Família | anel de quatro arcos | as quatro acentuações |
| Entre Irmãos | dois anéis | magenta `#E24B78` + turquesa `#12A594` |
| Agenda escolar e mochila | mochila com coração | roxo `#7B5BD6` |
| Rotina da manhã e da noite | sol e lua | laranja `#D97008` |
| Vamos conversar sobre…? | balão de fala | azul `#2E6FB7` |
| Escada da coragem | degraus | verde `#4D8B31` |
