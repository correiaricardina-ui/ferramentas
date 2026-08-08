/* Ficha para os pais — Entre Irmãos v2.0
   Conteúdo escrito a partir dos textos e tempos reais da app. */

const fs = require("fs");
const F = require("./pecas");
const { COR } = F;

const LOGO = fs.readFileSync("logotipo.png");
const QR = fs.readFileSync("qr.png");
const ENDERECO = "https://correiaricardina-ui.github.io/ferramentas/entre-irmaos/";
const NOME = "Entre Irmãos";

const corpo = [
  F.cabecalho(NOME, "Para levar para casa", LOGO),
  F.risco(COR.magenta),

  F.p("Uma ferramenta para usar em casa, com duas partes: uma para o tempo bom entre irmãos, que é a que se usa mais vezes, e outra para o momento em que discutem. É vossa: os dados ficam no vosso telemóvel e nada me chega sem que sejam os senhores a enviar.",
    { tam: 21, cor: COR.sec, depois: 200 }),

  F.caixaEndereco(ENDERECO, QR, "vossa"),

  F.rotulo("Ficha técnica"),
  F.tabelaFicha([
    ["Nome", "Entre Irmãos, versão 2.0"],
    ["Para que idades", "Dos 5 aos 15 anos"],
    ["Quem usa", "A família. Com os mais novos, o adulto conduz; a partir dos 9 ou 10, os próprios seguem os passos"],
    ["Onde vive", "Abre-se pelo endereço acima, em qualquer telemóvel ou computador"],
    ["Precisa de conta?", "Não. Não há registo, palavra-passe nem instalação de nada"],
    ["Precisa de internet?", "Só na primeira vez, para carregar. Depois funciona sem ligação"],
    ["Onde ficam os dados", "No aparelho onde a abriram. Não há servidor, não há recolha, nada é enviado"],
    ["Envia alguma coisa sozinha?", "Nunca. Só sai o que decidirem enviar"],
    ["Custa alguma coisa?", "Não"],
  ]),

  F.rotulo("Instalar no telemóvel"),
  F.p("Não se descarrega de nenhuma loja de aplicações. Abre-se o endereço uma vez e junta-se ao ecrã do telemóvel — depois passa a comportar-se como qualquer outra app, com ícone próprio."),
  F.caixa([F.pMisto([
    { t: "Fazer isto é importante e não é só por comodidade: ", bold: true },
    { t: "é o que garante que os registos não se apagam sozinhos ao fim de alguns dias.", cor: COR.sec },
  ], { depois: 0 })], COR.laranja),

  F.titulo("No iPhone"),
  F.numerado("Abrir o endereço no Safari — não resulta no Chrome nem noutro navegador.", "iphone"),
  F.numerado("Tocar no botão de partilha: o quadrado com a seta para cima, no fundo do ecrã.", "iphone"),
  F.numerado("Deslizar a lista para baixo e tocar em «Adicionar ao ecrã principal».", "iphone"),
  F.numerado("Confirmar em «Adicionar», no canto superior direito.", "iphone"),

  F.titulo("No Android"),
  F.numerado("Abrir o endereço no Chrome.", "android"),
  F.numerado("Tocar nos três pontinhos, no canto superior direito.", "android"),
  F.numerado("Tocar em «Instalar aplicação» ou «Adicionar ao ecrã principal».", "android"),
  F.numerado("Confirmar.", "android"),

  F.p("Fica um ícone branco com duas figuras lado a lado, uma cor-de-rosa e uma verde-azulada. É por aí que se distingue das outras ferramentas que eu possa ter dado à família.", { antes: 140 }),
  F.p("Um telemóvel gere. Não há sincronização entre aparelhos: escolham qual é o telemóvel da casa onde a app vive, e usem sempre esse."),

  F.rotulo("O primeiro dia — cinco minutos, antes de haver zanga nenhuma"),
  F.p("Abrir a app com as crianças presentes e ir a «Casa»:"),
  F.numerado("Juntar as pessoas que vivem na casa, uma a uma, pelo nome próprio. A idade é opcional e serve só para o baralho não tirar cartas desajustadas — sem idades, saem todas.", "primeirodia"),
  F.numerado("Ler as regras em voz alta, todos juntos. Estão lá as que combinámos, e podem acrescentar as vossas. É importante que as crianças as ouçam antes de haver conflito — não no meio dele.", "primeirodia"),
  F.numerado("Ver os motivos que a app já traz e acrescentar os que são desta casa.", "primeirodia"),
  F.numerado("Abrir «O baralho» e ver as cartas com as crianças. Se alguma não servir a esta casa, pôr em pausa — não desaparece, e pode servir daqui a uns meses.", "primeirodia"),
  F.p("Feito isto, ir a «Juntos» e tirar a primeira carta.", { antes: 100 }),

  F.rotulo("O dia a dia — o separador «Juntos»"),
  F.p("É a entrada da app e a parte que se usa mais vezes. Tem três coisas."),

  F.pMisto([{ t: "A carta. ", bold: true },
    { t: "Sai uma de cada vez, à sorte, de um baralho de vinte e duas cartas. São coisas curtas para os irmãos fazerem juntos — ensinar um jogo ao outro, adivinhar as escolhas do outro, inventar um sinal para dizer «estou a ficar zangado» sem falar. Quando está cumprida, toca-se em «Feito». Se não servir hoje, há «Trocar de carta» e «Hoje não», e nenhum dos dois custa seja o que for.", cor: COR.sec }]),

  F.pMisto([{ t: "«Aconteceu uma coisa boa». ", bold: true },
    { t: "Um botão, um toque, sem escolher quem foi e sem avaliar nada. Serve para o que acontece sem carta nenhuma: brincaram bem a tarde toda, um ajudou o outro sem ninguém pedir.", cor: COR.sec }]),

  F.pMisto([{ t: "O mosaico. ", bold: true },
    { t: "Vinte e quatro peças que enchem com as duas coisas — quatro por carta cumprida, uma por momento bom. São da casa: não têm dono, não se dividem por criança e não se tiram. Quando o mosaico enche, destranca-se uma carta grande: uma tarde escolhida pelos dois fora de casa, dormir os dois na sala, uma manhã sem horário. Não se compra nada.", cor: COR.sec }]),

  F.rotulo("No momento da zanga — o separador «Agora»"),
  F.p("São sete passos e a app conduz. Não é preciso saber nada de cor. Em cada passo há uma linha em roxo dirigida a quem está a conduzir — é a parte que muda mais o resultado."),

  F.passo(1, "Quem esteve nisto", "Tocar nos nomes de quem esteve envolvido. A app diz, logo aqui: não é preciso saber quem começou.", COR.magenta),
  F.passo(2, "Parar", "Dois minutos com o cronómetro no ecrã, cada um para o seu canto, ninguém fala. São dois minutos para toda a gente, quem conduz incluído.", COR.turquesa),
  F.passo(3, "Contar, à vez", "Sessenta segundos cada um, com o mesmo tempo para os dois. Quem ouve não interrompe.", COR.laranja),
  F.passo(4, "O que achas que o outro queria?", "Cada um adivinha o que o outro queria, antes de saber a resposta. É o passo com melhor apoio na investigação, e o mais fácil de estragar: pergunta-se e não se corrige a resposta.", COR.roxo),
  F.passo(5, "O que eu queria mesmo", "Agora cada um diz como se sentiu e o que queria. A app põe o palpite do outro ao lado, para se ver onde é que estavam enganados.", COR.magenta),
  F.passo(6, "Ideias para resolver", "Cada um dá pelo menos uma ideia. Ainda não se escolhe nenhuma. As ideias são delas: uma ideia vinda do adulto é a que ganha, e as crianças deixam de pensar.", COR.turquesa),
  F.passo(7, "Combinar e fechar", "Escolhe-se uma das ideias, decide-se o que se faz para compor a relação, e respondem-se duas perguntas curtas: por causa de quê, e como acabou. No fim, a app dá uma frase para dizer em voz alta.", COR.laranja),

  F.caixa([F.pMisto([
    { t: "Estes passos servem discussões entre pessoas com poder parecido. ", bold: true },
    { t: "Quando há medo, ou quando é sempre na mesma direção — o mesmo a bater e o mesmo a levar — não é isto que é preciso. Digam-me, e tratamos disso na consulta.", cor: COR.sec },
  ], { depois: 0 })], COR.magenta),

  F.rotulo("Porque é que a app é assim"),
  F.p("Cada opção tem uma razão clínica, e vale a pena conhecê-las porque é isso que vos permite defender o método quando as crianças o tentarem contornar."),

  F.pMisto([{ t: "As duas partes estão separadas de propósito. ", bold: true },
    { t: "Uma zanga não dá peças ao mosaico nem tira peças nenhumas. Se desse, haveria vantagem em encenar conflitos; se tirasse, haveria vantagem em escondê-los. É por isso que não há pontos nem classificação em nenhum sítio desta app.", cor: COR.sec }]),

  F.pMisto([{ t: "Uma boa relação não se faz só a baixar conflitos. ", bold: true },
    { t: "Irmãos que discutem pouco não são por isso irmãos próximos: são coisas diferentes, e a que mais conta é o tempo bom que passam juntos. É por isso que a app abre no baralho e não no protocolo — a parte mais importante é a que parece menos séria.", cor: COR.sec }]),

  F.pMisto([{ t: "A carta sai à sorte e não se escolhe. ", bold: true },
    { t: "Uma carta escolhida por um adulto é um pedido de um adulto, e a partir daí há o que negociar, recusar e ressentir. À sorte, não há com quem discutir.", cor: COR.sec }]),

  F.pMisto([{ t: "As peças não se tiram. ", bold: true },
    { t: "Nada do que já ganharam pode ser retirado, em circunstância nenhuma. Isto impede que a app venha a ser usada como ameaça no dia mau — que é o que acontece a todos os sistemas de recompensa que o permitem.", cor: COR.sec }]),

  F.pMisto([{ t: "Tempo igual para cada um a contar. ", bold: true },
    { t: "É a regra que mais muda a dinâmica de uma casa. Sem cronómetro, o mais falador ocupa todo o espaço e o outro aprende que não vale a pena falar. O relógio é neutro de uma forma que os senhores não conseguem ser: não é o pai a mandar calar, é o tempo que acabou.", cor: COR.sec }]),

  F.pMisto([{ t: "Não é preciso saber quem começou. ", bold: true },
    { t: "É a pergunta mais comum e a que mais estraga. Quem a faz vira juiz, e a partir daí as crianças não discutem uma com a outra: argumentam para o ouvido do adulto. Quem conduz segura o processo, não decide quem tem razão.", cor: COR.sec }]),

  F.pMisto([{ t: "O palpite vem antes da resposta. ", bold: true },
    { t: "Se viesse depois, já se ouviu o que o outro queria e o exercício não é nada. Adivinhar primeiro e conferir depois é o que faz uma criança perceber que o irmão não estava a fazer aquilo por maldade.", cor: COR.sec }]),

  F.pMisto([{ t: "A reparação está separada da solução. ", bold: true },
    { t: "Resolver o problema — quem fica com o brinquedo — e compor a relação são coisas diferentes. A segunda é a que se está a ensinar, e é a que se perde se não tiver um passo só para ela.", cor: COR.sec }]),

  F.pMisto([{ t: "No fim não há festa, há uma frase. ", bold: true },
    { t: "A app propõe uma frase para dizer em voz alta, do género «reparei que esperaste que ele acabasse de falar». Descreve o que a criança fez, e não o que a criança é. Elogiar o comportamento ensina; elogiar a pessoa não.", cor: COR.sec }]),

  F.pMisto([{ t: "Os senhores vão sair de cena aos poucos. ", bold: true },
    { t: "Nos primeiros tempos conduzem os passos. Depois ficam por perto. Depois só lembram que existe a app. Esse desaparecimento gradual é o tratamento.", cor: COR.sec }]),

  F.rotulo("Se forem três ou mais irmãos"),
  F.p("As zangas são quase sempre entre dois, e cada par de irmãos é uma relação diferente. Por isso, com três ou mais crianças, em «Casa» pode indicar-se o par que estamos a trabalhar: duas em cada três cartas passam a sair a esse par, e a terceira vai aos outros ou à casa toda."),
  F.p("Isto não aparece no ecrã das crianças e não tem nome: elas veem sair cartas com dois nomes, e mais nada. Se preferirem que se repartam por todos, é só não indicar par nenhum.", { cor: COR.sec }),

  F.rotulo("À medida que eles forem conseguindo"),
  F.p("Em «Casa» escolhe-se como o protocolo se faz. São três modos, e mudam o texto dos passos:"),
  F.pMisto([{ t: "Conduzo eu. ", bold: true },
    { t: "Como começa. Cada passo traz a linha em roxo, e é um adulto que lê em voz alta.", cor: COR.sec }]),
  F.pMisto([{ t: "Assisto. ", bold: true },
    { t: "As linhas em roxo ficam só em dois passos — o primeiro e o das ideias, que são aqueles em que um adulto mais estraga sem dar por isso. O resto fala diretamente com eles.", cor: COR.sec }]),
  F.pMisto([{ t: "Fazem sozinhos. ", bold: true },
    { t: "Nenhuma linha em roxo: a app fala só com as crianças, e termina a lembrar que chamar um adulto não é queixinha.", cor: COR.sec }]),
  F.p("Escolham pelo que já acontece hoje, e não pelo que gostariam que acontecesse — a descrição de cada modo diz o que as crianças já fazem, para ajudar. Se se enganarem, volta-se atrás sem custo nenhum.", { cor: COR.sec }),
  F.p("Este desaparecimento gradual é o tratamento. A app não vos sugere quando mudar, e é de propósito: se sugerisse a partir dos episódios resolvidos sem adulto, passava a haver razão para marcar esse campo de outra maneira.", { cor: COR.sec }),

  F.rotulo("Uma coisa para pensar até à próxima"),
  F.p("No fim de cada episódio aparece uma carta curta, dirigida a quem conduziu. São oito, saem uma de cada vez e nunca se repetem — não é preciso ler nada de seguida. Ficam todas em «Casa», para reler."),
  F.p("São as coisas que, na minha experiência, mais mudam o resultado destes passos, e quase nenhuma é intuitiva: por que razão não se pergunta quem começou, por que razão a ideia tem de ser deles, por que razão igual não é o mesmo que justo, e por que razão «deixá-los resolver sozinhos» é bom conselho só quando as forças são parecidas.", { cor: COR.sec }),

  F.rotulo("O Resumo — a parte que chega até mim", COR.magenta),
  F.caixa([
    F.pMisto([{ t: "No separador «Registo», ao fundo. Escolhe-se o período, toca-se em «Enviar resumo», e sai um texto curto em português que dá para ler antes de mandar." }], { depois: 140 }),
    F.pMisto([{ t: "Enviem-me pela via que tivermos combinado, antes de cada consulta.", bold: true }], { depois: 0 }),
  ], COR.magenta),
  F.p("O texto diz quantas cartas saíram e quantas cumpriram, quantos momentos bons registaram, quantos episódios houve e em quantos chegaram a acordo sem adulto, os motivos mais frequentes, as alturas do dia, e as soluções que a família já combinou mais vezes.", { antes: 140 }),
  F.p("Porque é que isto me interessa: o que me contam em consulta é o que ficou na memória, e o que fica na memória são os episódios piores. O resumo mostra-me o padrão — se é sobretudo ao fim da tarde, se é sempre pelo mesmo motivo, se já há soluções que resultam e valia a pena repetir."),
  F.pMisto([{ t: "Não há percentagens, de propósito. ", bold: true },
    { t: "Os números contam o que registaram na app, e não tudo o que aconteceu em casa. Aparecem sempre como «2 de 5», para se ver de onde vêm.", cor: COR.sec }]),
  F.pMisto([{ t: "A app não sabe o meu contacto e nunca me envia nada. ", bold: true },
    { t: "São os senhores que enviam, quando quiserem, pela via que escolherem. Se numa semana preferirem não mandar, não mandam — e não fica registo disso em lado nenhum." }]),

  F.rotulo("Cópia de segurança"),
  F.p("No separador «Casa», ao fundo. Serve para duas coisas: guardar o histórico caso o telemóvel se perca ou se troque, e passar os registos para outro aparelho da casa."),
  F.p("Vale a pena fazer de vez em quando. Se limparem os dados do navegador ou trocarem de telemóvel sem cópia, o histórico desaparece, e não há forma de o recuperar.", { cor: COR.sec }),
  F.p("A cópia é o ficheiro em bruto. Só ma enviem se tivermos combinado isso; para a consulta, o Resumo é o que interessa.", { cor: COR.sec }),

  F.rotulo("O que a app não faz"),
  F.ponto("Não manda notificações. Não avisa de nada. Só existe quando a abrem."),
  F.ponto("Não decide quem tem razão. Não julga, não arbitra, não sugere culpados."),
  F.ponto("Não dá nem tira pontos por causa de zangas, e não compara os irmãos: não há contagem por criança em sítio nenhum."),
  F.ponto("Não fala comigo sozinha. Nada sai deste telemóvel sem uma ação vossa."),
  F.ponto("Não substitui a consulta. É a extensão do trabalho da sessão para dentro de casa, no momento em que as coisas acontecem — que é o momento em que eu não estou lá."),

  F.rotulo("Perguntas frequentes"),
  ...F.pergunta("Perdemos o endereço.",
    "Está impresso nesta folha, na caixa do início. Enquanto a app estiver no ecrã do telemóvel, os dados estão lá."),
  ...F.pergunta("Podemos pôr no telemóvel do pai e no da mãe?",
    "Podem abrir nos dois, mas os registos não se juntam: cada aparelho tem os seus. É melhor escolher um."),
  ...F.pergunta("Um deles recusa-se a fazer a carta.",
    "Toca-se em «Hoje não» e acabou. Não custa nada e não tira peças nenhumas. Se a recusa se repetir sempre com o mesmo irmão, isso é informação — digam-me."),
  ...F.pergunta("Podemos escolher a carta, ou mudar as que não servem?",
    "Escolher a carta do dia não, e é de propósito: escolhida por um adulto, passa a ser um pedido de um adulto. Mudar o baralho sim. Em «Casa», dentro de «O baralho», cada carta liga e desliga, o texto reescreve-se, e podem escrever cartas novas — as das crianças costumam ser as mais cumpridas. Três regras: precisa dos dois, leva menos de vinte minutos, e não é tarefa de casa."),
  ...F.pergunta("Já não precisamos de conduzir os passos — eles fazem-nos.",
    "Então é altura de mudar o modo em «Casa». É esse o objetivo: os senhores irem saindo de cena. Se um dia voltar a ser preciso conduzir, volta-se atrás."),
  ...F.pergunta("Esquecemo-nos de usar durante duas semanas.",
    "Não faz mal e não há nada a recuperar. Nada se perde por não se usar, porque não há sequências para partir nem dias falhados para contar."),
  ...F.pergunta("Usámos e correu mal — as crianças recusaram-se a seguir os passos.",
    "Isso é informação útil e não é fracasso. Anotem em que passo travou e digam-me na consulta."),
  ...F.pergunta("Já tínhamos a versão anterior no telemóvel.",
    "Não se perde nada e não há nada a reinstalar: o endereço é o mesmo, tudo o que já lá tinham continua, e o baralho aparece acrescentado."),
];

F.escrever({
  ficheiro: "Entre-Irmaos-para-os-pais.docx",
  nome: NOME,
  corpo,
  listas: ["iphone", "android", "primeirodia"],
  logo: LOGO,
});
