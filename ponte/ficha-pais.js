const fs = require("fs");
const F = require("./pecas");
const { COR } = F;

const LOGO = fs.readFileSync("logotipo.png");
const QR = fs.readFileSync("qr.png");
const ENDERECO = "https://correiaricardina-ui.github.io/ferramentas/ponte-casa-escola/";
const NOME = "Ponte casa–escola";
const AMEIXA = "8E3B6B";

const corpo = [
  F.cabecalho(NOME, "Para os pais", LOGO),
  F.risco(AMEIXA),

  F.p("O professor marca duas ou três coisas no fim do dia. Os senhores recebem uma mensagem e " +
    "dão o reforço combinado nessa mesma noite. É a combinação das duas coisas que funciona: sem " +
    "o reforço em casa no próprio dia, o cartão vira relatório.", { tam: 21, cor: COR.sec, depois: 200 }),

  F.caixaEndereco(ENDERECO, QR, "vossa"),

  F.rotulo("Ficha técnica"),
  F.tabelaFicha([
    ["Nome", NOME],
    ["Para que idades", "1.º ciclo — dos 6 aos 10 anos, com um professor titular"],
    ["Quem usa", "O professor marca na escola; os pais leem e dão o reforço em casa; a criança vê o cartão"],
    ["Onde vive", "Abre-se pelo endereço acima, em qualquer telemóvel ou computador"],
    ["Precisa de conta?", "Não. Não há registo, palavra-passe nem instalação de nada"],
    ["Precisa de internet?", "Só na primeira vez, para carregar. Depois funciona sem ligação"],
    ["Onde ficam os dados", "No telemóvel dos pais. No do professor não fica nada guardado"],
    ["Envia alguma coisa sozinha?", "Nunca. Só sai o que decidirem enviar"],
    ["Custa alguma coisa?", "Não"],
  ]),

  F.rotulo("Instalar no telemóvel"),
  F.p("Não se descarrega de nenhuma loja de aplicações. Abre-se o endereço uma vez e junta-se ao " +
    "ecrã do telemóvel. O ícone é um quadrado branco com um desenho à mão — uma casa, uma criança e " +
    "uma escola — em cor de ameixa."),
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
  F.numerado("Tocar nos três pontos, no canto superior direito.", "android"),
  F.numerado("Escolher «Adicionar ao ecrã principal» ou «Instalar aplicação».", "android"),
  F.numerado("Confirmar.", "android"),

  F.caixa([F.p("Um telemóvel gere. Se abrirem a app em dois telemóveis, ficam com dois registos " +
    "separados que não se juntam. Escolham o telemóvel de quem costuma estar em casa à noite — " +
    "é essa pessoa que vai dar o reforço.", { depois: 0 })], AMEIXA),

  F.rotulo("O primeiro dia"),
  F.p("A configuração faz-se em consulta, comigo, e não é preciso fazerem nada sozinhos. Fica aqui " +
    "escrito para saberem o que foi combinado."),
  F.ponto("O nome próprio da criança e uma palavra de consulta, que protege a área do plano."),
  F.ponto("Os alvos — duas ou três coisas, escolhidas a partir do levantamento que o professor respondeu."),
  F.ponto("As estratégias: uma ou duas, com uma versão para a escola e outra para casa, escrita nas vossas palavras."),
  F.ponto("O critério do dia, que começa sempre no nível mais baixo para a criança ganhar quase sempre na primeira semana."),
  F.ponto("A lista de prémios da noite, que podem editar e pôr em pausa."),
  F.ponto("As ligações a enviar ao professor: uma para o levantamento e outra para o cartão diário."),

  F.rotulo("Como se usa, dia a dia"),

  F.passo(1, "A meio da tarde chega a mensagem do professor",
    "Traz o cartão escrito por extenso e uma ligação. Se tocarem na ligação, o dia entra sozinho e " +
    "aparece um ecrã a pedir confirmação — nada entra sem os senhores verem. Se a ligação não " +
    "funcionar no vosso telemóvel, tocam em «Marcar à mão» e marcam a partir do texto: são três toques.", AMEIXA),

  F.passo(2, "A app diz uma de três coisas",
    "«Hoje o [nome] ganhou o dia», «o cartão de hoje» quando não ganhou, ou «hoje não houve cartão».", AMEIXA),

  F.passo(3, "Nos dias ganhos, dizer a frase em voz alta",
    "A app escreve-a com o comportamento lá dentro — «Hoje conseguiste esperar pela vez para falar, " +
    "de manhã e à tarde». Dizer isto, e não «portaste-te bem», é metade do reforço.", AMEIXA),

  F.passo(4, "Revelar o prémio da noite, com a criança a ver",
    "Sai um ao acaso da lista. Podem pedir outro duas vezes; à terceira fica o que saiu. Na segunda " +
    "troca sai sempre um dos prémios que não exigem tempo de adulto — para as noites em que se chega " +
    "esgotado.", AMEIXA),

  F.passo(5, "Tocar em «Marcar que o prémio foi dado»",
    "Um toque. É o que me diz, depois, se o mecanismo chegou mesmo a existir. Não há aviso nenhum se " +
    "não tocarem.", AMEIXA),

  F.passo(6, "À sexta-feira, vinte segundos",
    "No separador Resumo aparecem duas perguntas sobre a estratégia de casa: se a usaram, e se " +
    "notaram diferença. «Não consegui usar» é uma resposta útil e é para usar.", AMEIXA),

  F.rotulo("Porque é que a app é assim"),

  F.p("Estas escolhas não são de gosto. Cada uma resolve uma coisa que costuma correr mal.",
    { cor: COR.sec }),

  F.pMisto([{ t: "Só duas ou três coisas de cada vez. ", bold: true },
  { t: "Um cartão com seis alvos não se marca, marca-se mal, e a criança não consegue ganhar nenhum. " +
    "Os outros comportamentos ficam guardados e entram quando estes estiverem consolidados.", cor: COR.sec }]),

  F.pMisto([{ t: "O critério começa baixo de propósito. ", bold: true },
  { t: "Se a criança não ganhar na primeira semana, acabou. A barra sobe depois, e sobe numa conversa " +
    "comigo — nunca em silêncio.", cor: COR.sec }]),

  F.pMisto([{ t: "Prémio pequeno todas as noites, nunca grande de vez em quando. ", bold: true },
  { t: "O que dá efeito é a proximidade entre o comportamento e o reforço, não o tamanho do prémio. " +
    "Por isso a lista só tem coisas que se fazem numa noite de semana, sem sair de casa e sem gastar dinheiro.", cor: COR.sec }]),

  F.pMisto([{ t: "O prémio é sempre uma coisa a mais, nunca a devolução de uma coisa normal. ", bold: true },
  { t: "Se a criança já tem história todas as noites, a história não pode ser prémio — nos dias em que " +
    "não ganha, o que aconteceria era ter-lhe sido tirada. E o dia depende de outro adulto se ter " +
    "lembrado de marcar: nada do que é dela por direito pode ficar refém disso.", cor: COR.sec }]),

  F.pMisto([{ t: "Não há dias seguidos nem contadores de falhas. ", bold: true },
  { t: "Uma sequência que se parte apaga o que a criança construiu e faz uma semana má valer mais do " +
    "que todas as boas. O quadro de oito peças só sobe: um dia mau não tira peças.", cor: COR.sec }]),

  F.pMisto([{ t: "O que se ganhou na escola não se perde por causa do que acontece em casa. ", bold: true },
  { t: "O prémio do cartão de hoje não se retira ao jantar. Se houver problema em casa, resolve-se " +
    "com o que rege a casa.", cor: COR.sec }]),

  F.pMisto([{ t: "Há um estado «sem cartão», e não é falha. ", bold: true },
  { t: "Esquecimento, professor substituto, criança que faltou. É a coisa que mais acontece, não " +
    "interrompe nada e não penaliza ninguém.", cor: COR.sec }]),

  F.pMisto([{ t: "Marca-se ao fim do dia, com a criança ao lado e discretamente. ", bold: true },
  { t: "Ver as marcas faz parte do mecanismo; ser marcada à frente da turma não faz.", cor: COR.sec }]),

  F.rotulo("O Resumo"),
  F.caixa([
    F.p("No separador Resumo há um texto em português corrido, que podem ler antes de enviar e " +
      "partilhar comigo se quiserem.", { bold: true, depois: 100 }),
    F.p("Diz em quantos dias houve cartão e em quantos ficou marcado que não houve; que alvos se " +
      "cumprem mais e quais resistem; se o reforço aconteceu na própria noite; e, quando manhã e " +
      "tarde foram as duas marcadas, se há diferença entre elas. Sempre com o número em cima do " +
      "número total, nunca em percentagem — uma percentagem parece uma cotação, e não é.", { cor: COR.sec, depois: 100 }),
    F.p("Porque é que isto me interessa: o que me contam em consulta é o que ficou na memória, e o " +
      "que fica na memória são os episódios piores. O resumo devolve as semanas inteiras.", { cor: COR.sec, depois: 100 }),
    F.p("A app não conhece o meu contacto. Nada sai daqui sem uma ação vossa.", { bold: true, depois: 0 }),
  ], COR.turquesa),

  F.rotulo("Cópia de segurança"),
  F.p("No fim do separador Resumo há «Exportar» e «Restaurar». Exportar guarda um ficheiro com tudo; " +
    "restaurar traz esse ficheiro de volta, noutro telemóvel ou no mesmo."),
  F.p("Convém exportar de vez em quando. Limpar os dados do navegador, ou trocar de telemóvel sem " +
    "cópia, apaga o histórico — e não há maneira de o recuperar, porque não existe em mais lado nenhum.",
    { cor: COR.sec }),

  F.rotulo("O que a app não faz"),
  F.ponto("Não envia notificações nem lembretes."),
  F.ponto("Não julga a criança nem interpreta os registos. Descreve comportamentos e conta dias."),
  F.ponto("Não fala comigo sozinha. Não conhece o meu contacto."),
  F.ponto("Não é um canal de mensagens entre a escola e a casa. Só passa o cartão."),
  F.ponto("Não regista medicação e não cruza comportamento com medicação. Isso é território médico."),
  F.ponto("Não substitui a consulta. É material de trabalho entre sessões."),

  F.rotulo("Perguntas que costumam aparecer"),
  ...F.pergunta("Perdemos o endereço.",
    "Está impresso nesta folha, com o código QR. Guardem esta folha; é a única cópia."),
  ...F.pergunta("Podemos pôr em dois telemóveis?",
    "Podem abrir, mas os dois registos não se juntam. Escolham um telemóvel para gerir; para passar " +
    "para outro aparelho, exporta-se num e restaura-se no outro."),
  ...F.pergunta("Esquecemo-nos durante duas semanas.",
    "Não há nada a recuperar e não há dívida nenhuma. Retoma-se no dia em que voltarem a abrir. Ao " +
    "quinto dia sem registo, a app sugere-vos, numa linha discreta, que falem comigo."),
  ...F.pergunta("O professor não usa a ligação.",
    "Não faz mal e estava previsto. Há um cartão em papel, com cinco tiras destacáveis, uma por dia — " +
    "a tira do dia vem na mochila e os senhores marcam à mão em três toques. Peçam-me a folha."),
  ...F.pergunta("A criança viu a mensagem no telemóvel antes de nós.",
    "É previsível e não é grave: o cartão é para ser visto por ela. O que convém é que a conversa " +
    "aconteça convosco, e não sozinha ao ecrã."),
  ...F.pergunta("Mudou o professor.",
    "A ligação do cartão gera-se outra vez, na área do plano, e envia-se ao novo professor."),
  ...F.pergunta("Usámos e correu mal.",
    "Digam-me. Quase sempre é uma de três coisas: o critério ficou alto de mais, o prémio não cabia " +
    "na noite, ou o cartão não chegou a casa — e as três resolvem-se em consulta."),

  F.p("Esta ferramenta é material clínico, entregue caso a caso. Não é um produto, não está validada " +
    "como intervenção, e não substitui o acompanhamento.",
    { tam: 17, cor: COR.rot, antes: 200, depois: 0 }),
];

F.escrever({
  ficheiro: "Ponte-casa-escola-para-os-pais.docx",
  nome: NOME, corpo, logo: LOGO, listas: ["iphone", "android"],
});
