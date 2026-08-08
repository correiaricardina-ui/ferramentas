/* =============================================================================
   Ponte casa–escola — Ricardina Correia, Psicologia Pediátrica
   1.º ciclo, 6 aos 10 anos.

   Um endereço, três modos. O modo decide-se pela ligação com que se entra:
     #l=…  professor a responder ao levantamento
     #p=…  professor a marcar o cartão do dia
     #d=…  pais a importar um dia
     sem ligação  →  modo dos pais

   O aparelho do professor guarda APENAS o que ainda não foi enviado.
   Os dados da família vivem num telemóvel só, o dos pais.
   ============================================================================= */

const { useState, useEffect, useMemo, useRef } = React;

const LOGO = "data:image/png;base64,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";
const COR = "#8E3B6B";
const CHAVE = "ponte:v1";
const CHAVE_RASCUNHO = "ponte:rascunho";

/* ---------------------------------------------------------------- conteúdo -- */

const GRUPOS = {
  A: "Cumprimento de instruções e regras",
  B: "Trabalho e atenção",
  C: "Movimento e impulso",
  D: "Transições",
  E: "Material e organização",
  F: "Reação emocional",
  G: "Com os colegas",
  H: "O que lhe acontece",
};

/* alvo:false — pode ser observado, mas nunca vira alvo de cartão */
const COMPORTAMENTOS = [
  { id: 1, g: "A", t: "Não cumpre uma instrução dada diretamente a ele" },
  { id: 2, g: "A", t: "Precisa de várias chamadas de atenção para cumprir a mesma regra" },
  { id: 3, g: "A", t: "Discute a instrução do adulto em vez de a seguir" },
  { id: 4, g: "A", t: "Responde ao adulto de forma desafiante" },
  { id: 5, g: "A", t: "Sai do lugar, ou da sala, sem autorização" },
  { id: 6, g: "B", t: "Demora a começar a tarefa depois de a instrução ser dada" },
  { id: 7, g: "B", t: "Interrompe a tarefa a meio e não a retoma sozinho" },
  { id: 8, g: "B", t: "Precisa que a instrução lhe seja repetida individualmente" },
  { id: 9, g: "B", t: "Perde-se em tarefas com vários passos" },
  { id: 10, g: "B", t: "Não termina o trabalho no tempo dado" },
  { id: 11, g: "B", t: "Distrai-se com o que se passa à volta — colegas, janela, material" },
  { id: 12, g: "B", t: "Comete erros em matéria que sabe, por ir depressa" },
  { id: 13, g: "B", t: "Fica parado sem pedir ajuda quando não sabe o que fazer" },
  { id: 14, g: "C", t: "Mexe-se muito na cadeira ou mexe constantemente em objetos" },
  { id: 15, g: "C", t: "Responde antes de a pergunta estar acabada" },
  { id: 16, g: "C", t: "Fala sem esperar a vez ou interrompe quem está a falar" },
  { id: 17, g: "C", t: "Faz comentários ou barulhos em voz alta durante a aula" },
  { id: 18, g: "C", t: "Perturba o trabalho dos colegas que estão ao lado" },
  { id: 19, g: "C", t: "Tem dificuldade em esperar pela vez numa atividade" },
  { id: 20, g: "D", t: "Demora a arrumar e a passar de uma tarefa para outra" },
  { id: 21, g: "D", t: "Custa-lhe voltar a entrar na sala depois do intervalo" },
  { id: 22, g: "E", t: "Chega à aula sem o material necessário" },
  { id: 23, g: "E", t: "Não regista os trabalhos de casa nem os avisos" },
  { id: 24, g: "E", t: "Perde ou estraga material com frequência" },
  { id: 25, g: "E", t: "A mesa e a mochila estão desorganizadas ao ponto de atrasarem o trabalho" },
  { id: 26, g: "E", t: "Entrega os trabalhos fora do prazo, ou não os entrega" },
  { id: 27, g: "F", t: "Fica muito frustrado quando erra ou quando não consegue" },
  { id: 28, g: "F", t: "Zanga-se ou chora de forma intensa por contrariedades pequenas" },
  { id: 29, g: "F", t: "Demora muito tempo a acalmar depois de um episódio" },
  { id: 30, g: "F", t: "Reage mal a ser corrigido à frente dos colegas" },
  { id: 31, g: "G", t: "Discute com frequência com colegas" },
  { id: 32, g: "G", t: "Entra em conflito físico" },
  { id: 33, g: "G", t: "Chama nomes ou goza com os colegas" },
  { id: 34, g: "G", t: "Tem dificuldade em cumprir as regras dos jogos" },
  { id: 35, g: "G", t: "Anda de grupo em grupo sem se fixar em nenhum" },
  { id: 36, g: "G", t: "Fica sozinho no recreio" },
  { id: 37, g: "H", t: "É gozado ou provocado pelos colegas", alvo: false },
  { id: 38, g: "H", t: "É excluído de brincadeiras ou de trabalhos de grupo", alvo: false },
];

/* Alvos escritos na positiva — é assim que aparecem no cartão, à criança e ao
   professor. O texto de cima descreve o problema; este descreve o que se pede. */
const NA_POSITIVA = {
  1: "Fazer o que o adulto pede à primeira",
  2: "Cumprir a regra sem precisar de ser chamado",
  3: "Seguir a instrução e falar depois",
  4: "Falar com o adulto sem responder mal",
  5: "Ficar no lugar até poder levantar-se",
  6: "Começar a tarefa logo a seguir à instrução",
  7: "Ir até ao fim da tarefa que começou",
  8: "Ouvir a instrução à primeira",
  9: "Fazer os passos todos da tarefa",
  10: "Acabar o trabalho no tempo dado",
  11: "Manter-se no trabalho apesar do que se passa à volta",
  12: "Fazer com calma e conferir no fim",
  13: "Pedir ajuda quando não sabe",
  14: "Manter o corpo quieto no lugar",
  15: "Ouvir a pergunta toda antes de responder",
  16: "Esperar pela vez para falar",
  17: "Estar em silêncio durante a aula",
  18: "Deixar os colegas do lado trabalhar",
  19: "Esperar pela vez na atividade",
  20: "Arrumar e mudar de tarefa quando é pedido",
  21: "Entrar na sala logo a seguir ao intervalo",
  22: "Trazer o material que é preciso",
  23: "Escrever os trabalhos e os avisos",
  24: "Cuidar do material",
  25: "Manter a mesa e a mochila arrumadas",
  26: "Entregar os trabalhos no prazo",
  27: "Continuar a tentar quando erra",
  28: "Aguentar as contrariedades pequenas",
  29: "Acalmar-se depois de uma zanga",
  30: "Aceitar uma correção sem se zangar",
  31: "Resolver com palavras o que corre mal",
  32: "Manter as mãos quietas nos conflitos",
  33: "Falar bem com os colegas",
  34: "Cumprir as regras do jogo",
  35: "Ficar no mesmo grupo no recreio",
  36: "Brincar com alguém no recreio",
};

const ESTRATEGIAS = [
  { id: 1, n: "Lembrar a regra mesmo antes",
    e: "Nos segundos que antecedem o momento difícil, dizer em poucas palavras o que se espera. Antes, não depois.",
    c: "O mesmo à porta do supermercado, antes de entrar no carro, antes de a visita chegar.",
    x: "Se a criança não sabe fazer aquilo. Lembrar só serve para o que ela já sabe." },
  { id: 2, n: "Uma instrução de cada vez",
    e: "Aproximar-se, apanhar o olhar, dizer uma coisa só, esperar dez segundos sem repetir.",
    c: "O mesmo à hora de sair de manhã e à hora de deitar.",
    x: "Em sequências que a criança já domina — aí trata-a como mais pequena do que é." },
  { id: 3, n: "Avisar quanto falta",
    e: "Avisar antes do fim da tarefa e antes da transição, sempre com o mesmo intervalo.",
    c: "O aviso antes de desligar o ecrã, antes do banho, antes de sair de casa de alguém.",
    x: "Com quem ainda não tem noção de tempo, o aviso é visual e não em minutos." },
  { id: 4, n: "Sinal combinado, discreto",
    e: "Um gesto acordado com a criança, que redireciona sem a expor à turma.",
    c: "O mesmo gesto à mesa, em casa de família, no carro.",
    x: "Se a criança não participou na escolha do sinal, ou se os colegas o usam para gozar." },
  { id: 5, n: "Onde se senta e ao pé de quem",
    e: "Mais perto do adulto, longe de determinados colegas, de costas para a passagem.",
    c: "Onde se fazem os trabalhos, o que está por cima da mesa e quem está na sala.",
    x: "Nunca como castigo nem em sítio que a marque à parte dos outros." },
  { id: 6, n: "Encurtar a tarefa antes de começar",
    e: "Dividir em partes com fim visível — «faz estes quatro e chama-me».",
    c: "O mesmo com os trabalhos de casa e com arrumar o quarto.",
    x: "Se a divisão passar a ser permanente sem nunca se voltar a juntar as partes." },
  { id: 7, n: "A mesma ordem todos os dias",
    e: "Anunciar a sequência da aula ou do dia, e mantê-la.",
    c: "A ordem fixa da manhã e da noite.",
    x: "Nada a impede num dia excecional; o que não se faz é mudar sem avisar." },
  { id: 8, n: "Confirmar que começou",
    e: "Voltar ao pé dela no primeiro minuto, só para confirmar que arrancou.",
    c: "Ficar por perto no primeiro minuto dos trabalhos, e depois sair.",
    x: "Se se transformar em vigilância contínua. É um minuto, não a aula toda." },
  { id: 9, n: "Pausa de movimento programada",
    e: "Um recado, uma ida buscar material, a meio de uma tarefa longa — marcada de antemão.",
    c: "Uma pausa combinada a meio dos trabalhos.",
    x: "Logo a seguir a um episódio de desregulação ou a uma recusa: reforça a fuga." },
  { id: 10, n: "As instruções também por escrito",
    e: "Os passos visíveis no quadro ou num cartão na mesa, além de ditos.",
    c: "O que é preciso fazer escrito num sítio à vista, em vez de dito da cozinha.",
    x: "Com quem ainda não lê com fluência — aí é imagem, não texto." },
  { id: 11, n: "Menos quantidade, mesma exigência",
    e: "Metade dos exercícios, com a mesma dificuldade.",
    c: "O mesmo nos trabalhos, quando a noite já se transformou em guerra.",
    x: "Sem combinação com o professor, e sem plano para voltar a subir." },
  { id: 12, n: "Um passo de revisão combinado",
    e: "Antes de entregar, verificar duas coisas escolhidas de antemão.",
    c: "O mesmo ao fechar a mochila.",
    x: "Se a revisão passar a ser feita pelo adulto. Quem revê é ela." },
  { id: 13, n: "Pedir ajuda de uma maneira combinada",
    e: "Um cartão levantado ou um gesto, para pedir ajuda sem desistir e sem perturbar.",
    c: "Uma frase combinada em vez de gritar da secretária.",
    x: "Se o adulto não conseguir responder em pouco tempo." },
  { id: 14, n: "Elogio que diz o comportamento",
    e: "«Estiveste no lugar toda a ficha» em vez de «muito bem». No momento, curto.",
    c: "A mesma frase à noite, quando se dá o prémio do cartão.",
    x: "Elogio genérico, adiado, ou com uma cauda atrás." },
  { id: 15, n: "Não pegar no pequeno e atender ao contrário",
    e: "Não reagir às chamadas de atenção menores, e dar atenção assim que aparecer o oposto.",
    c: "O mesmo com resmungos e comentários.",
    x: "Nunca com agressão, destruição ou risco. Isso responde-se sempre." },
  { id: 16, n: "Mais atenção ao que corre bem",
    e: "Procurar deliberadamente momentos para comentar o que está a correr bem.",
    c: "O mesmo, e é a que mais muda famílias que já só falam do que corre mal.",
    x: "Não há contraindicação. Há dificuldade: é a mais difícil de manter." },
  { id: 17, n: "Corrigir fora do olhar dos outros",
    e: "Aproximar-se e dizer baixo, em vez de dizer para a turma.",
    c: "Longe dos irmãos e das visitas.",
    x: "Quando é preciso parar alguma coisa depressa por segurança." },
  { id: 18, n: "A consequência combinada antes",
    e: "Curta, conhecida de antemão, aplicada sem discussão nem sermão.",
    c: "A mesma lógica, e sem tirar o que já foi ganho.",
    x: "Quando o adulto está zangado. Adia-se cinco minutos, não se improvisa." },
  { id: 19, n: "Dar logo a oportunidade de acertar",
    e: "A seguir à correção, criar uma ocasião curta para ela fazer bem, e comentá-la.",
    c: "Repetir o pedido em pequeno, e reconhecer.",
    x: "Se ainda estiver desregulada. Primeiro acalma." },
  { id: 20, n: "Uma saída combinada antes do pico",
    e: "Um recado a levar, um copo de água, uma volta ao corredor — com regresso combinado.",
    c: "Um sítio da casa onde se pode ir estar sozinho, sem ser o quarto como castigo.",
    x: "Se passar a servir para escapar sempre à mesma tarefa." },
  { id: 21, n: "Nomear e esperar",
    e: "Dizer o que se vê — «estás zangado com isto» — e não discutir enquanto está ativada.",
    c: "O mesmo, e resistir a explicar naquele momento.",
    x: "Como forma de a fazer parar depressa. Nomear não é técnica de travagem." },
  { id: 22, n: "Reparar depois, sem humilhação",
    e: "Combinar de antemão como se repara — arrumar o que caiu, dizer uma frase ao colega.",
    c: "O mesmo, e a reparação vale como fecho: acabou ali.",
    x: "Pedidos de desculpa públicos e forçados. Reparam a plateia, não a relação." },
  { id: 23, n: "Falar antes do que se sabe que vai custar",
    e: "Antes de um teste, de uma visita de estudo, de um professor substituto.",
    c: "Antes de uma festa, de uma consulta, de uma viagem.",
    x: "Se estiver a alimentar antecipação ansiosa. Uma vez, curto, e não se volta ao assunto." },
  { id: 24, n: "Trabalhar a pares com quem funciona",
    e: "Escolher o par, não sortear.",
    c: "",
    x: "Se o par ficar sempre com o papel de responsável pela criança." },
  { id: 25, n: "Uma função visível na turma",
    e: "Distribuir material, ir buscar uma coisa, ajudar um mais novo — que os outros vejam.",
    c: "Uma tarefa que seja mesmo dela e que os outros reconheçam.",
    x: "Como recompensa dependente do comportamento do dia. A função mantém-se nos dias maus." },
  { id: 26, n: "Ajudar a entrar no jogo nos primeiros minutos",
    e: "Nos primeiros minutos do intervalo, ajudar a entrar num grupo, discretamente.",
    c: "",
    x: "De forma visível. Ser vista a precisar de ajuda para brincar custa-lhe mais." },
  { id: 27, n: "Explicar a regra do jogo antes",
    e: "Rever as regras antes de começar, com todos, não só com ela.",
    c: "O mesmo nos jogos de família.",
    x: "No meio do conflito. Aí para-se o jogo e volta-se depois." },
  { id: 28, n: "Um sítio só, sempre o mesmo",
    e: "Um caderno único para avisos e trabalhos; um sítio fixo para o que vai para casa.",
    c: "Um sítio fixo para a mochila e para o que vai para a escola no dia seguinte.",
    x: "Se houver mais do que um sítio. Dois sítios é o mesmo que nenhum." },
  { id: 30, n: "Duas opções em vez de uma ordem",
    e: "«Fazes primeiro os problemas ou a leitura?» A tarefa não se negoceia, a ordem sim.",
    c: "«Vais de banho agora ou depois de arrumares?» Duas opções, ambas aceitáveis para o adulto.",
    x: "Quando não há mesmo escolha. Uma opção falsa descobre-se à segunda vez e custa a confiança." },
  { id: 31, n: "Quando… então",
    e: "«Quando acabares esta parte, então escolhes onde te sentas.» Primeiro o que custa, depois o que apetece.",
    c: "«Quando os dentes estiverem lavados, então há história.» Sempre por esta ordem.",
    x: "Como ameaça — «se não fizeres, não há». A frase é a mesma, o efeito é o contrário." },
  { id: 29, n: "Conferir à saída",
    e: "Trinta segundos no fim do dia a confirmar o que tem de levar.",
    c: "A mesma conferência à noite.",
    x: "Se for o adulto a preparar em vez de conferir. Confere-se, não se arruma por ela." },
];

/* comportamento → estratégias que fazem sentido para ele */
const MAPA = {
  1: [2, 30, 1, 19, 18], 2: [2, 15, 16, 18, 31], 3: [17, 30, 18, 21, 16], 4: [17, 21, 18, 22],
  5: [1, 5, 9, 18], 6: [8, 6, 2, 31, 10], 7: [8, 6, 9, 13], 8: [2, 10, 8],
  9: [6, 10, 12], 10: [11, 6, 3], 11: [5, 8, 9], 12: [12, 14, 11],
  13: [13, 8, 10], 14: [9, 5, 4], 15: [4, 15, 16], 16: [4, 15, 14, 16],
  17: [4, 15, 17], 18: [5, 4, 18, 9], 19: [1, 4, 14], 20: [1, 3, 2, 30],
  21: [1, 3, 7, 31], 22: [28, 29, 1], 23: [28, 29, 10], 24: [28, 29, 5],
  25: [28, 29, 12], 26: [28, 29, 6], 27: [6, 19, 21, 23], 28: [20, 21, 23],
  29: [20, 21, 22], 30: [17, 14, 22], 31: [27, 22, 24], 32: [20, 22, 26, 24],
  33: [17, 22, 16], 34: [27, 26, 24], 35: [26, 24, 25], 36: [26, 24, 25],
};

const POSITIVOS = [
  "Ajudou espontaneamente um colega",
  "Foi procurado pelos colegas",
  "Aceitou bem uma tarefa de responsabilidade",
  "Reparou depois de um conflito",
  "Participou com entusiasmo",
  "Cumpriu bem uma tarefa curta",
];

const QUANDO_PIOR = [
  "De manhã", "Depois do almoço", "No fim do dia",
  "Nos primeiros minutos da aula", "Nos últimos minutos da aula",
  "Quando trabalha sozinho", "Quando trabalha em grupo ou a pares",
  "Nas transições entre tarefas", "Depois do recreio", "Em aulas expositivas",
  "Em fichas de avaliação", "Quando há professor substituto ou mudança de rotina",
];

const CONTEXTOS = [
  "Sala de aula", "Recreio", "Refeitório", "Corredores e transições",
  "Educação física", "Apoio educativo ou sala de estudo", "Visitas de estudo",
];

const HORAS = ["menos de 3", "3 a 6", "6 a 12", "mais de 12"];

const JA_TENTEI = [
  "Sentar mais à frente ou perto do professor",
  "Sentar longe de determinados colegas",
  "Dividir a tarefa em partes mais pequenas",
  "Dar mais tempo para terminar",
  "Reduzir a quantidade mantendo a exigência",
  "Um sinal combinado, sem chamar a atenção da turma",
  "Instruções também por escrito, além de ditas",
  "Uma pausa de movimento a meio da aula",
  "Dar-lhe uma tarefa de responsabilidade",
  "Elogio dito em concreto, no momento",
  "Chamar à atenção fora do olhar da turma",
  "Contacto regular com a família",
  "Ficar ao pé dela no início da tarefa",
  "Reduzir a quantidade de trabalhos de casa",
  "Dar duas opções em vez de uma ordem",
];

const NAO_ALVO = [
  "Agressão física a um adulto",
  "Sair do recinto escolar",
  "Destruir material de propósito",
  "Dizer que se quer magoar",
  "Faltas frequentes ou recusa de ir à escola",
];

const PREMIOS = [
  { t: "Escolhes tu a música que toca durante o jantar.", m: 5 },
  { t: "Escolhes tu o livro desta noite.", m: 5 },
  { t: "Cinco minutos de guerra de almofadas.", m: 5 },
  { t: "Cinco minutos de festas nas costas antes de dormir.", m: 5 },
  { t: "Hoje sentas-te no lugar de quem manda à mesa.", m: 5 },
  { t: "Mandas uma mensagem de voz aos avós a contar como correu o dia.", m: 5 },
  { t: "Escolhes tu a ordem das coisas da noite: banho, jantar, dentes, cama.", m: 5 },
  { t: "Escolhes o que vais vestir amanhã, seja o que for.", m: 5, s: true },
  { t: "Dez minutos de jogo de tabuleiro só contigo e um adulto.", m: 10 },
  { t: "Vais para a cama dez minutos mais tarde.", m: 10 },
  { t: "Dez minutos a desenhar ou a construir, com um adulto sentado ao lado.", m: 10 },
  { t: "Chamada de vídeo com alguém da família à tua escolha.", m: 10 },
  { t: "Dez minutos a brincar com uma coisa que estava guardada há muito tempo.", m: 10 },
  { t: "Banho mais demorado, com os brinquedos todos.", m: 10 },
  { t: "Escolhes tu o que se janta amanhã, do que houver em casa.", m: 10, s: true },
  { t: "Trocas a tua tarefa de hoje com um adulto — e ele faz a tua.", m: 10 },
  { t: "Dez minutos de música alta na sala, escolhida por ti.", m: 10 },
  { t: "Quinze minutos do jogo que tu quiseres, com um adulto a jogar a sério.", m: 15 },
  { t: "Hoje és tu que contas a história, e o adulto ouve.", m: 15 },
  { t: "Montam uma tenda de lençóis na sala e ficas lá quinze minutos.", m: 15 },
  { t: "Quinze minutos a fazer uma coisa de adulto, com um adulto ao lado.", m: 15 },
  { t: "Quinze minutos a dançar, tu escolhes a música.", m: 15 },
  { t: "Escolhes tu o filme de sábado — e ninguém discute.", m: 15, s: true },
  { t: "Amanhã és tu o primeiro a escolher em tudo: o lugar, a vez, o caminho.", m: 0, s: true },
  { t: "Escolhes onde toda a gente se senta ao jantar de amanhã.", m: 0, s: true },
  { t: "Escolhes tu o que se faz amanhã depois do jantar.", m: 0, s: true },
  { t: "Amanhã mandas tu na música do carro, a caminho da escola.", m: 0, s: true },
  { t: "Escolhes quem te vai deitar hoje.", m: 0, s: true },
  { t: "Escolhes tu a história e quem a conta.", m: 5 },
  { t: "Escolhes o jogo que se joga no fim de semana.", m: 0, s: true },
  { t: "Escolhes tu a sobremesa de hoje.", m: 0, s: true },
  { t: "Escolhes o que vai no lanche de amanhã.", m: 5, s: true },
  { t: "Ajudas a fazer o jantar, e escolhes o que se cozinha.", m: 15 },
  { t: "Quinze minutos de ecrã à tua escolha — antes do banho, nunca antes de dormir.", m: 15 },
  { t: "Escolhes o vídeo que se vê todos juntos, quinze minutos.", m: 15 },
];

const NIVEIS = [
  { n: 1, t: "pelo menos metade do que foi observado" },
  { n: 2, t: "mais de metade do que foi observado" },
  { n: 3, t: "tudo menos uma marca" },
  { n: 4, t: "tudo o que foi observado" },
];

/* ----------------------------------------------------------------- funções -- */

const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

const hojeISO = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")].join("-");
};
const porExtenso = (iso, comDia) => {
  const [a, m, d] = iso.split("-").map(Number);
  const dt = new Date(a, m - 1, d);
  return (comDia ? DIAS[dt.getDay()] + ", " : "") + d + " de " + MESES[m - 1] + " de " + a;
};
const curta = (iso) => { const [, m, d] = iso.split("-"); return Number(d) + "/" + Number(m); };
const diasEntre = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const semanaUtil = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const w = dt.getDay();
  const segunda = new Date(dt); segunda.setDate(d - ((w + 6) % 7));
  return Array.from({ length: 5 }).map((_, i) => {
    const x = new Date(segunda); x.setDate(segunda.getDate() + i);
    return [x.getFullYear(), String(x.getMonth() + 1).padStart(2, "0"),
      String(x.getDate()).padStart(2, "0")].join("-");
  });
};

const eFimDeSemana = (iso) => { const [y, m, d] = iso.split("-").map(Number); const w = new Date(y, m - 1, d).getDay(); return w === 0 || w === 6; };

/* palavra de consulta: só o resumo de verificação viaja, nunca a palavra */
const fnv = (s) => {
  let h = 0x811c9dc5;
  const t = s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
};

/* dados dentro do endereço, depois do cardinal — nunca no ponto de interrogação,
   que iria parar aos registos do servidor */
const cifrar = (o) => {
  const s = JSON.stringify(o);
  return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const decifrar = (t) => {
  try {
    let s = t.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  } catch (e) { return null; }
};

const BASE = () => location.href.split("#")[0];

/* estados de cada célula: 0 por marcar · 1 conseguiu · 2 ainda não · 3 não observei */
const ESTADO_TXT = { 1: "conseguiu", 2: "ainda não", 3: "não observei" };

const contarDia = (dia, alvos) => {
  let obs = 0, bem = 0;
  alvos.forEach((a) => {
    ["m", "t"].forEach((p) => {
      const v = dia.marcas && dia.marcas[a.id] ? dia.marcas[a.id][p] : 0;
      if (v === 1) { obs++; bem++; } else if (v === 2) obs++;
    });
  });
  return { obs, bem };
};

/* O critério conta proporção do que foi observado, não número de marcas: com
   «não observei» o número de células muda de dia para dia, e um critério em
   número penalizaria a criança sempre que o adulto marcasse menos.
   O arredondamento é sempre a favor dela. */
const ganhou = (dia, alvos, nivel) => {
  const { obs, bem } = contarDia(dia, alvos);
  if (obs === 0) return null;
  if (nivel === 1) return bem >= Math.floor(obs / 2);
  if (nivel === 2) return bem >= Math.ceil(obs / 2);
  if (nivel === 3) return bem >= obs - 1;
  return bem >= obs;
};

const vazio = () => ({
  crianca: { nome: "", idade: 7 },
  palavra: 0,
  periodos: [],
  dias: {},
  premios: PREMIOS.map((p, i) => ({ id: i + 1, t: p.t, m: p.m, s: !!p.s, pausa: false })),
  reserva: [],
  levantamento: null,
  quadro: { ligado: true, pecas: 8 },
  revisoes: {},
  saiuRecente: [],
});

const periodoAtual = (d) => (d.periodos.length ? d.periodos[d.periodos.length - 1] : null);

/* ------------------------------------------------------------------- peças -- */

const Marca = ({ children }) => (
  <div className="flex items-center gap-2">
    <img src={LOGO} alt="" className="h-7 w-auto" />
    <div className="leading-tight">
      <div className="text-[11px] uppercase tracking-[0.18em] text-rot">Ricardina Correia</div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-rot">Psicologia Pediátrica</div>
    </div>
    {children}
  </div>
);

const Titulo = ({ children }) => (
  <div className="text-[11px] uppercase tracking-[0.18em] text-rot mb-2">{children}</div>
);

const Cartao = ({ children, className = "" }) => (
  <div className={"bg-sup border border-contorno rounded-2xl p-4 " + className}>{children}</div>
);

const Botao = ({ children, onClick, tipo = "principal", disabled }) => {
  const base = "w-full rounded-xl px-4 py-3 text-[15px] font-semibold transicao text-center ";
  const cores = {
    principal: "text-white",
    calmo: "bg-sup2 text-texto border border-contorno",
    linha: "bg-transparent text-sec text-[13px] font-normal py-2",
  };
  return (
    <button onClick={onClick} disabled={disabled}
      style={tipo === "principal" ? { background: disabled ? "#C9B4C1" : COR } : undefined}
      className={base + cores[tipo] + (disabled ? " opacity-70" : "")}>{children}</button>
  );
};

const Rodape = () => (
  <div className="pt-6 pb-8 text-center">
    <img src={LOGO} alt="" className="h-8 w-auto mx-auto opacity-80" />
    <div className="text-[10px] uppercase tracking-[0.18em] text-rot mt-1">
      Ricardina Correia · Psicologia Pediátrica
    </div>
  </div>
);

/* =========================================================== MODO PROFESSOR ==
   Guarda apenas o que ainda não foi enviado. No envio, limpa.
   O critério do dia não aparece em lado nenhum: se o professor o souber,
   começa a arredondar para a criança ganhar, e a marcação deixa de dizer nada.
   ============================================================================= */

const Enviar = ({ texto, ligacao, aoFechar, rotulo }) => {
  const [copiado, setCopiado] = useState(false);
  const completo = texto + (ligacao ? "\n\n" + ligacao : "");
  const copiar = async () => {
    try {
      if (navigator.share) { await navigator.share({ text: completo }); setCopiado(true); return; }
    } catch (e) { /* segue para a cópia */ }
    try { await navigator.clipboard.writeText(completo); } catch (e) { /* segue */ }
    setCopiado(true);
  };
  return (
    <div className="space-y-3">
      <Titulo>{rotulo || "A mensagem"}</Titulo>
      <Cartao className="whitespace-pre-wrap text-[15px] leading-relaxed">{texto}</Cartao>
      {ligacao ? (
        <div className="text-[11px] text-sec break-all bg-sup2 border border-contorno rounded-xl p-3">
          {ligacao}
        </div>
      ) : null}
      <Botao onClick={copiar}>{copiado ? "Copiado — enviar agora" : "Copiar e enviar"}</Botao>
      {copiado ? (
        <div className="text-center">
          <div className="text-[13px] text-sec py-2">
            Enviado? Pode fechar. Não fica nada guardado neste telemóvel.
          </div>
          <Botao tipo="calmo" onClick={aoFechar}>Já enviei</Botao>
        </div>
      ) : (
        <Botao tipo="linha" onClick={aoFechar}>Voltar às marcações</Botao>
      )}
    </div>
  );
};

const ProfessorCartao = ({ cfg }) => {
  const [marcas, setMarcas] = useState({});
  const [bom, setBom] = useState("");
  const [ecra, setEcra] = useState("marcar");
  const [semCartao, setSemCartao] = useState(false);
  const [abertoEstrat, setAbertoEstrat] = useState(false);
  const [abertoAjuda, setAbertoAjuda] = useState(false);
  const [revisao, setRevisao] = useState({ usos: {}, notou: "", nota: "" });
  const dia = hojeISO();

  /* o que ainda não foi enviado sobrevive a fechar a app — é o que permite
     marcar a manhã ao meio-dia e acabar ao fim do dia */
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(CHAVE_RASCUNHO);
        if (r) {
          const g = JSON.parse(r.value);
          if (g.dia === dia && g.n === cfg.n) { setMarcas(g.marcas || {}); setBom(g.bom || ""); }
          else await window.storage.delete(CHAVE_RASCUNHO);
        }
      } catch (e) { /* não havia nada */ }
    })();
  }, []);

  const guardar = (m, b) => {
    window.storage.set(CHAVE_RASCUNHO, JSON.stringify({ dia, n: cfg.n, marcas: m, bom: b }))
      .catch(() => { });
  };

  const marcar = (alvoId, parte, valor) => {
    const m = { ...marcas, [alvoId]: { ...(marcas[alvoId] || {}), [parte]: valor } };
    setMarcas(m); guardar(m, bom);
  };

  const algumaMarca = Object.values(marcas).some((v) => v && (v.m || v.t));

  const textoCartao = () => {
    const l = ["Cartão do " + cfg.n + " — " + porExtenso(dia, true) + "."];
    cfg.a.forEach((alvo) => {
      const v = marcas[alvo.id] || {};
      const p = [];
      if (v.m) p.push("de manhã " + ESTADO_TXT[v.m]);
      if (v.t) p.push("à tarde " + ESTADO_TXT[v.t]);
      l.push(alvo.t + ": " + (p.length ? p.join(", ") : "sem marcação") + ".");
    });
    if (bom) l.push("Boa notícia: " + bom.toLowerCase() + ".");
    return l.join("\n");
  };

  const ligacaoDia = () => {
    const carga = { n: cfg.n, dt: dia, v: cfg.v, b: bom, m: {} };
    cfg.a.forEach((alvo) => { carga.m[alvo.id] = marcas[alvo.id] || {}; });
    return BASE() + "#d=" + cifrar(carga);
  };

  const textoSemCartao = () =>
    "Cartão do " + cfg.n + " — " + porExtenso(dia, true) + ".\n" +
    "Hoje não houve cartão. Não é falha do " + cfg.n + " e não interrompe nada.";

  const ligacaoSemCartao = () =>
    BASE() + "#d=" + cifrar({ n: cfg.n, dt: dia, v: cfg.v, sc: 1 });

  const textoRevisao = () => {
    const l = ["Revisão da semana — " + cfg.n + " — " + porExtenso(dia) + "."];
    cfg.e.forEach((e) => {
      const u = revisao.usos[e.id];
      l.push(e.n + ": " + (u || "sem resposta") + ".");
    });
    l.push("Notou diferença esta semana? " + (revisao.notou || "sem resposta") + ".");
    if (revisao.nota) l.push(revisao.nota);
    l.push("Respondido pelo professor. Não é uma escala e não tem cotação.");
    return l.join("\n");
  };

  const limpar = () => {
    window.storage.delete(CHAVE_RASCUNHO).catch(() => { });
    setMarcas({}); setBom(""); setSemCartao(false); setEcra("marcar");
  };

  if (ecra === "enviar") {
    return (
      <div className="space-y-4">
        <Enviar texto={semCartao ? textoSemCartao() : textoCartao()}
          ligacao={semCartao ? ligacaoSemCartao() : ligacaoDia()}
          aoFechar={() => { if (semCartao) limpar(); else setEcra("marcar"); }} />
        <Botao tipo="linha" onClick={() => setEcra("revisao")}>
          É sexta-feira: fazer a revisão da semana (vinte segundos)
        </Botao>
      </div>
    );
  }

  if (ecra === "revisao") {
    return (
      <div className="space-y-4">
        <Titulo>A semana</Titulo>
        <Cartao className="text-[13px] text-sec">
          «Não consegui usar» é uma resposta útil e é para usar. O que interessa saber é o que foi
          mesmo feito, não o que estava previsto.
        </Cartao>
        {cfg.e.map((e) => (
          <Cartao key={e.id}>
            <div className="font-semibold text-[15px] mb-2">{e.n}</div>
            <div className="grid grid-cols-3 gap-2">
              {["usei", "não consegui usar", "deixei de usar"].map((op) => (
                <button key={op} onClick={() => setRevisao({ ...revisao, usos: { ...revisao.usos, [e.id]: op } })}
                  className={"rounded-xl px-2 py-3 text-[13px] border transicao " +
                    (revisao.usos[e.id] === op ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
                  style={revisao.usos[e.id] === op ? { background: COR } : undefined}>{op}</button>
              ))}
            </div>
          </Cartao>
        ))}
        <Cartao>
          <div className="font-semibold text-[15px] mb-2">Notou diferença esta semana?</div>
          <div className="grid grid-cols-3 gap-2">
            {["sim", "mais ou menos", "não"].map((op) => (
              <button key={op} onClick={() => setRevisao({ ...revisao, notou: op })}
                className={"rounded-xl px-2 py-3 text-[13px] border transicao " +
                  (revisao.notou === op ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
                style={revisao.notou === op ? { background: COR } : undefined}>{op}</button>
            ))}
          </div>
          <textarea value={revisao.nota} onChange={(e) => setRevisao({ ...revisao, nota: e.target.value })}
            maxLength={160} rows={2} placeholder="Se quiser acrescentar alguma coisa (opcional)"
            className="w-full mt-3 bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
        </Cartao>
        <Enviar rotulo="Para quem acompanha a criança" texto={textoRevisao()} ligacao=""
          aoFechar={() => setEcra("marcar")} />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-[13px] text-sec">{porExtenso(dia, true)}</div>
      <div className="text-[20px] font-semibold">Cartão do {cfg.n}</div>

      <div className="grid grid-cols-[1fr,auto,auto] gap-2 items-end text-[11px] uppercase tracking-[0.18em] text-rot px-1">
        <div />
        <div className="w-[68px] text-center">Manhã</div>
        <div className="w-[68px] text-center">Tarde</div>
      </div>

      {cfg.a.map((alvo) => (
        <Cartao key={alvo.id} className="p-3">
          <div className="text-[15px] font-semibold mb-2">{alvo.t}</div>
          <div className="grid grid-cols-2 gap-3">
            {["m", "t"].map((parte) => (
              <div key={parte}>
                <div className="text-[11px] uppercase tracking-[0.18em] text-rot mb-1">
                  {parte === "m" ? "Manhã" : "Tarde"}
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3].map((v) => {
                    const activo = (marcas[alvo.id] || {})[parte] === v;
                    return (
                      <button key={v} onClick={() => marcar(alvo.id, parte, activo ? 0 : v)}
                        className={"flex-1 rounded-lg py-2 text-[11px] leading-tight border transicao " +
                          (activo ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
                        style={activo ? { background: v === 1 ? COR : v === 2 ? "#6E86A6" : "#B9C6D8" } : undefined}>
                        {v === 1 ? "conseguiu" : v === 2 ? "ainda não" : "não vi"}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Cartao>
      ))}

      <Cartao className="p-3">
        <Titulo>Uma coisa boa de hoje</Titulo>
        <div className="flex flex-wrap gap-2 mb-2">
          {(cfg.p && cfg.p.length ? cfg.p : POSITIVOS).map((p) => (
            <button key={p} onClick={() => { const nb = bom === p ? "" : p; setBom(nb); guardar(marcas, nb); }}
              className={"rounded-full px-3 py-2 text-[13px] border transicao " +
                (bom === p ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
              style={bom === p ? { background: COR } : undefined}>{p}</button>
          ))}
        </div>
        <input value={POSITIVOS.indexOf(bom) >= 0 || (cfg.p || []).indexOf(bom) >= 0 ? "" : bom}
          onChange={(e) => { setBom(e.target.value); guardar(marcas, e.target.value); }}
          maxLength={90} placeholder="ou escrever outra coisa"
          className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
      </Cartao>

      <Botao onClick={() => { setSemCartao(false); setEcra("enviar"); }} disabled={!algumaMarca}>
        Compor a mensagem
      </Botao>
      {!algumaMarca ? (
        <div className="text-[12px] text-sec text-center">Marcar pelo menos uma coisa.</div>
      ) : null}

      <Botao tipo="linha" onClick={() => { setSemCartao(true); setEcra("enviar"); }}>
        Hoje não houve cartão
      </Botao>

      <button onClick={() => setAbertoEstrat(!abertoEstrat)}
        className="w-full text-left text-[13px] text-sec py-2 border-t border-contorno">
        {abertoEstrat ? "▾" : "▸"} As estratégias combinadas
      </button>
      {abertoEstrat ? (
        <div className="space-y-2">
          {cfg.e.map((e) => (
            <Cartao key={e.id} className="p-3">
              <div className="font-semibold text-[14px]">{e.n}</div>
              <div className="text-[13px] text-sec mt-1">{e.d}</div>
            </Cartao>
          ))}
        </div>
      ) : null}

      <button onClick={() => setAbertoAjuda(!abertoAjuda)}
        className="w-full text-left text-[13px] text-sec py-2 border-t border-contorno">
        {abertoAjuda ? "▾" : "▸"} O que é isto
      </button>
      {abertoAjuda ? (
        <Cartao className="text-[13px] leading-relaxed text-sec space-y-2">
          <p>É um cartão diário de comportamento. Marca-se <strong>ao fim do dia</strong>, com a
            criança ao lado e discretamente — ver as marcas faz parte; ser marcada à frente da turma
            não faz.</p>
          <p>O que dá efeito a isto não é o registo: é o reforço que os pais dão em casa
            <strong> nessa mesma noite</strong>. Por isso a mensagem sai hoje.</p>
          <p>Nada fica guardado neste telemóvel depois de enviar. Não há contas nem instalação.</p>
          <p>Se um dia não der para marcar, usar «hoje não houve cartão». O silêncio, em casa,
            lê-se como notícia má.</p>
        </Cartao>
      ) : null}
    </div>
  );
};

/* ------------------------------------------- MODO PROFESSOR · levantamento -- */

const Alternar = ({ opcoes, valor, aoMudar, colunas = 3 }) => (
  <div className={"grid gap-2 " + (colunas === 3 ? "grid-cols-3" : "grid-cols-2")}>
    {opcoes.map((op) => (
      <button key={op} onClick={() => aoMudar(valor === op ? "" : op)}
        className={"rounded-xl px-2 py-3 text-[13px] border transicao " +
          (valor === op ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
        style={valor === op ? { background: COR } : undefined}>{op}</button>
    ))}
  </div>
);

const Etiqueta = ({ activo, onClick, children }) => (
  <button onClick={onClick}
    className={"rounded-full px-3 py-2 text-[13px] border transicao text-left " +
      (activo ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
    style={activo ? { background: COR } : undefined}>{children}</button>
);

const Levantamento = ({ nome }) => {
  const [passo, setPasso] = useState(0);
  const [ctx, setCtx] = useState([]);
  const [horas, setHoras] = useState("");
  const [obs, setObs] = useState([]);
  const [livres, setLivres] = useState({});
  const [impacto, setImpacto] = useState([]);
  const [seguir, setSeguir] = useState("");
  const [bem, setBem] = useState([]);
  const [bemTxt, setBemTxt] = useState({ momentos: "", faz: "", adulto: "" });
  const [pior, setPior] = useState([]);
  const [tentei, setTentei] = useState({});
  const [tenteiOutra, setTenteiOutra] = useState("");
  const [sinais, setSinais] = useState([]);

  const alterna = (lista, set, v) =>
    set(lista.indexOf(v) >= 0 ? lista.filter((x) => x !== v) : lista.concat([v]));

  const gruposVisiveis = Object.keys(GRUPOS);

  const texto = () => {
    const l = ["Levantamento — " + nome + " — " + porExtenso(hojeISO()) + "."];
    l.push("Vejo esta criança em: " + (ctx.length ? ctx.join(", ").toLowerCase() : "não indicado") +
      (horas ? ", " + horas + " horas por semana" : "") + ".");
    const naoVe = CONTEXTOS.filter((c) => ctx.indexOf(c) < 0);
    if (naoVe.length) l.push("Não observo: " + naoVe.join(", ").toLowerCase() + ".");
    l.push("");
    gruposVisiveis.forEach((g) => {
      const its = COMPORTAMENTOS.filter((c) => c.g === g && obs.indexOf(c.id) >= 0);
      const livre = (livres[g] || "").trim();
      if (!its.length && !livre) return;
      l.push(GRUPOS[g] + ": " + its.map((i) => i.t.toLowerCase()).join("; ") +
        (livre ? (its.length ? "; " : "") + livre : "") + ".");
    });
    l.push("");
    l.push("Os que tornam o dia mais difícil: " +
      (impacto.length ? impacto.map((id) => {
        const c = COMPORTAMENTOS.find((x) => x.id === id);
        return c ? c.t.toLowerCase() : "";
      }).join("; ") : "não indicado") + ".");
    if (seguir) l.push("Quando isso acontece: " + seguir);
    l.push("");
    if (bem.length || bemTxt.momentos || bemTxt.faz || bemTxt.adulto) {
      l.push("Corre bem: " + bem.map((b) => b.toLowerCase()).join("; ") + ".");
      if (bemTxt.momentos) l.push("Funciona melhor: " + bemTxt.momentos);
      if (bemTxt.faz) l.push("Faz bem: " + bemTxt.faz);
      if (bemTxt.adulto) l.push("Dá-se bem com: " + bemTxt.adulto);
    }
    if (pior.length) l.push("É pior: " + pior.join(", ").toLowerCase() + ".");
    const usadas = Object.keys(tentei).filter((k) => tentei[k]);
    if (usadas.length) {
      l.push("Já tentei: " + usadas.map((k) => JA_TENTEI[Number(k)] + " — " + tentei[k]).join("; ") + ".");
    }
    if (tenteiOutra) l.push("Outra coisa que resultou: " + tenteiOutra);
    if (sinais.length) {
      l.push("");
      l.push("ATENÇÃO — assinalou: " + sinais.join("; ").toLowerCase() +
        ". Falar com quem acompanha a criança antes de escolher alvos.");
    }
    l.push("");
    l.push("Levantamento respondido pelo professor, para escolha de alvos em consulta. Não é uma escala e não tem cotação.");
    return l.join("\n");
  };

  const ligacao = () => BASE() + "#l=" + cifrar({
    n: nome, ctx, horas, obs, livres, impacto, seguir, bem, bemTxt, pior, tentei, tenteiOutra, sinais,
    dt: hojeISO(),
  });

  if (passo === 7) {
    return <Enviar texto={texto()} ligacao={ligacao()} aoFechar={() => setPasso(6)}
      rotulo="Para quem acompanha a criança" />;
  }

  const passos = [
    /* 0 */ (
      <div className="space-y-3">
        <Titulo>Onde vejo esta criança</Titulo>
        <div className="flex flex-wrap gap-2">
          {CONTEXTOS.map((c) => (
            <Etiqueta key={c} activo={ctx.indexOf(c) >= 0} onClick={() => alterna(ctx, setCtx, c)}>{c}</Etiqueta>
          ))}
        </div>
        <div className="text-[13px] text-sec pt-2">
          O que não marcar fica escrito como <strong>não observado</strong>, para não ser lido como
          «não acontece».
        </div>
        <Titulo>Quantas horas por semana, aproximadamente</Titulo>
        <div className="grid grid-cols-2 gap-2">
          {HORAS.map((h) => (
            <Etiqueta key={h} activo={horas === h} onClick={() => setHoras(horas === h ? "" : h)}>{h}</Etiqueta>
          ))}
        </div>
      </div>
    ),
    /* 1 */ (
      <div className="space-y-4">
        <Titulo>O que observo</Titulo>
        <div className="text-[13px] text-sec">
          Marcar o que acontece. Sem frequência e sem gravidade — isso vê-se depois, em conjunto.
        </div>
        {gruposVisiveis.map((g) => (
          <Cartao key={g} className="p-3">
            <div className="text-[14px] font-semibold mb-2">{GRUPOS[g]}</div>
            <div className="flex flex-col gap-2">
              {COMPORTAMENTOS.filter((c) => c.g === g).map((c) => (
                <Etiqueta key={c.id} activo={obs.indexOf(c.id) >= 0}
                  onClick={() => alterna(obs, setObs, c.id)}>{c.t}</Etiqueta>
              ))}
            </div>
            <input value={livres[g] || ""} onChange={(e) => setLivres({ ...livres, [g]: e.target.value })}
              maxLength={120} placeholder="outra coisa nesta secção (opcional)"
              className="w-full mt-2 bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
          </Cartao>
        ))}
      </div>
    ),
    /* 2 */ (
      <div className="space-y-3">
        <Titulo>Os que tornam o dia mais difícil</Titulo>
        <div className="text-[13px] text-sec">Escolher até três, dos que marcou.</div>
        <div className="flex flex-col gap-2">
          {COMPORTAMENTOS.filter((c) => obs.indexOf(c.id) >= 0).map((c) => (
            <Etiqueta key={c.id} activo={impacto.indexOf(c.id) >= 0}
              onClick={() => {
                if (impacto.indexOf(c.id) >= 0) setImpacto(impacto.filter((x) => x !== c.id));
                else if (impacto.length < 3) setImpacto(impacto.concat([c.id]));
              }}>{c.t}</Etiqueta>
          ))}
          {obs.length === 0 ? <div className="text-[13px] text-sec">Nada marcado no passo anterior.</div> : null}
        </div>
        <textarea value={seguir} onChange={(e) => setSeguir(e.target.value)} rows={2} maxLength={160}
          placeholder="O que acontece a seguir, quando isso acontece (opcional)"
          className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
      </div>
    ),
    /* 3 */ (
      <div className="space-y-3">
        <Titulo>O que já corre bem</Titulo>
        <div className="text-[13px] text-sec">
          É daqui que saem as palavras da boa notícia do cartão diário.
        </div>
        <div className="flex flex-col gap-2">
          {POSITIVOS.map((p) => (
            <Etiqueta key={p} activo={bem.indexOf(p) >= 0} onClick={() => alterna(bem, setBem, p)}>{p}</Etiqueta>
          ))}
        </div>
        {[["momentos", "Em que momentos ou disciplinas funciona melhor?"],
        ["faz", "O que faz bem, e que valia a pena ouvir?"],
        ["adulto", "Algum adulto da escola com quem se dê especialmente bem?"]].map(([k, t]) => (
          <input key={k} value={bemTxt[k]} onChange={(e) => setBemTxt({ ...bemTxt, [k]: e.target.value })}
            maxLength={120} placeholder={t}
            className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
        ))}
      </div>
    ),
    /* 4 */ (
      <div className="space-y-3">
        <Titulo>Quando é pior</Titulo>
        <div className="flex flex-wrap gap-2">
          {QUANDO_PIOR.map((q) => (
            <Etiqueta key={q} activo={pior.indexOf(q) >= 0} onClick={() => alterna(pior, setPior, q)}>{q}</Etiqueta>
          ))}
        </div>
      </div>
    ),
    /* 5 */ (
      <div className="space-y-3">
        <Titulo>O que já tentei</Titulo>
        <div className="text-[13px] text-sec">
          «Não resultou» é tão útil como «resultou» — evita propor outra vez o que já falhou.
        </div>
        {JA_TENTEI.map((t, i) => (
          <Cartao key={i} className="p-3">
            <div className="text-[14px] mb-2">{t}</div>
            <Alternar opcoes={["resultou", "não resultou", "não tentei"]} valor={tentei[i] || ""}
              aoMudar={(v) => setTentei({ ...tentei, [i]: v })} />
          </Cartao>
        ))}
        <textarea value={tenteiOutra} onChange={(e) => setTenteiOutra(e.target.value)} rows={2} maxLength={160}
          placeholder="Outra coisa que tenha resultado (opcional)"
          className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
      </div>
    ),
    /* 6 */ (
      <div className="space-y-3">
        <Titulo>Antes de enviar</Titulo>
        <Cartao className="text-[13px] text-sec leading-relaxed">
          Se alguma destas estiver a acontecer, assinale. Não são alvos de cartão: são motivo para
          falar com quem acompanha a criança <strong>antes</strong> de se escolherem alvos.
        </Cartao>
        <div className="flex flex-col gap-2">
          {NAO_ALVO.map((s) => (
            <Etiqueta key={s} activo={sinais.indexOf(s) >= 0}
              onClick={() => alterna(sinais, setSinais, s)}>{s}</Etiqueta>
          ))}
        </div>
      </div>
    ),
  ];

  return (
    <div className="space-y-4">
      <div className="text-[13px] text-sec">Levantamento · {nome} · passo {passo + 1} de 7</div>
      <div className="h-1 bg-sup2 rounded-full overflow-hidden">
        <div className="h-full transicao" style={{ width: ((passo + 1) / 7 * 100) + "%", background: COR }} />
      </div>
      {passos[passo]}
      <div className="flex gap-2 pt-2">
        {passo > 0 ? (
          <button onClick={() => setPasso(passo - 1)}
            className="rounded-xl px-4 py-3 text-[15px] bg-sup2 border border-contorno text-sec">Voltar</button>
        ) : null}
        <div className="flex-1">
          <Botao onClick={() => setPasso(passo + 1)}>
            {passo === 6 ? "Compor a mensagem" : "Continuar"}
          </Botao>
        </div>
      </div>
    </div>
  );
};

/* =============================================================== MODO PAIS == */

const sorteia = (dados, guardar) => {
  const disp = dados.premios.filter((p) => !p.pausa);
  if (!disp.length) return null;
  const recentes = dados.saiuRecente || [];
  let pool = disp.filter((p) => recentes.indexOf(p.id) < 0);
  if (!pool.length) pool = disp;
  return pool[Math.floor(Math.random() * pool.length)];
};

const Hoje = ({ dados, setDados, importar, limparImport }) => {
  const per = periodoAtual(dados);
  const dia = hojeISO();
  const reg = dados.dias[dia];
  const [trocas, setTrocas] = useState(0);
  const [premio, setPremio] = useState(reg && reg.premio ? reg.premio : null);
  const [manual, setManual] = useState(false);
  const [marcas, setMarcas] = useState({});

  useEffect(() => { setPremio(reg && reg.premio ? reg.premio : null); }, [reg && reg.premio && reg.premio.id]);

  if (!per) {
    return (
      <Cartao className="space-y-2">
        <div className="text-[15px] font-semibold">Ainda não há plano</div>
        <div className="text-[14px] text-sec">
          Os alvos, as estratégias e o critério definem-se em consulta, na área <strong>O plano</strong>.
        </div>
      </Cartao>
    );
  }

  /* ---- ecrã de confirmação, quando entram por uma ligação do professor ---- */
  if (importar) {
    const jaExiste = !!dados.dias[importar.dt];
    const nomes = per.alvos;
    return (
      <div className="space-y-3">
        <Titulo>A confirmar</Titulo>
        <Cartao className="space-y-2">
          <div className="text-[13px] text-sec">{porExtenso(importar.dt, true)}</div>
          <div className="text-[17px] font-semibold">{importar.n}</div>
          {importar.sc ? (
            <div className="text-[15px]">Hoje não houve cartão.</div>
          ) : (
            <div className="space-y-2 pt-1">
              {nomes.map((a) => {
                const v = (importar.m || {})[a.id] || {};
                return (
                  <div key={a.id} className="text-[15px]">
                    <div className="font-semibold">{a.t}</div>
                    <div className="text-sec text-[14px]">
                      {v.m ? "de manhã " + ESTADO_TXT[v.m] : "sem marcação de manhã"}
                      {" · "}
                      {v.t ? "à tarde " + ESTADO_TXT[v.t] : "sem marcação à tarde"}
                    </div>
                  </div>
                );
              })}
              {importar.b ? <div className="text-[15px] pt-1">Boa notícia: {importar.b}</div> : null}
            </div>
          )}
        </Cartao>
        {jaExiste ? (
          <Cartao className="text-[14px]">Já existe registo deste dia. Confirmar substitui o que estava.</Cartao>
        ) : null}
        <Botao onClick={() => {
          const d = { ...dados, dias: { ...dados.dias } };
          d.dias[importar.dt] = importar.sc
            ? { semCartao: true, periodo: per.id }
            : { marcas: importar.m || {}, bom: importar.b || "", periodo: per.id };
          setDados(d); limparImport();
        }}>{jaExiste ? "Substituir este dia" : "Confirmar"}</Botao>
        <Botao tipo="linha" onClick={limparImport}>Não é este dia</Botao>
      </div>
    );
  }

  /* ---- marcação à mão ---- */
  if (manual) {
    return (
      <div className="space-y-3">
        <Titulo>Marcar à mão</Titulo>
        <div className="text-[13px] text-sec">
          A partir do texto da mensagem do professor. É o mesmo que a ligação faz.
        </div>
        {per.alvos.map((a) => (
          <Cartao key={a.id} className="p-3">
            <div className="text-[15px] font-semibold mb-2">{a.t}</div>
            <div className="grid grid-cols-2 gap-3">
              {["m", "t"].map((parte) => (
                <div key={parte}>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-rot mb-1">
                    {parte === "m" ? "Manhã" : "Tarde"}
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((v) => {
                      const activo = (marcas[a.id] || {})[parte] === v;
                      return (
                        <button key={v}
                          onClick={() => setMarcas({ ...marcas, [a.id]: { ...(marcas[a.id] || {}), [parte]: activo ? 0 : v } })}
                          className={"flex-1 rounded-lg py-2 text-[11px] border transicao " +
                            (activo ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
                          style={activo ? { background: v === 1 ? COR : v === 2 ? "#6E86A6" : "#B9C6D8" } : undefined}>
                          {v === 1 ? "conseguiu" : v === 2 ? "ainda não" : "não vi"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Cartao>
        ))}
        <Botao onClick={() => {
          const d = { ...dados, dias: { ...dados.dias } };
          d.dias[dia] = { marcas, bom: "", periodo: per.id };
          setDados(d); setManual(false); setMarcas({});
        }}>Guardar o dia</Botao>
        <Botao tipo="calmo" onClick={() => {
          const d = { ...dados, dias: { ...dados.dias } };
          d.dias[dia] = { semCartao: true, periodo: per.id };
          setDados(d); setManual(false);
        }}>Hoje não houve cartão</Botao>
        <Botao tipo="linha" onClick={() => setManual(false)}>Voltar</Botao>
      </div>
    );
  }

  /* ---- há quantos dias não há registo nenhum ---- */
  const datas = Object.keys(dados.dias).sort();
  const ultima = datas.length ? datas[datas.length - 1] : per.inicio;
  const semRegistoHa = diasEntre(ultima, dia);

  /* ---- à espera ---- */
  if (!reg) {
    return (
      <div className="space-y-3">
        <div className="text-[13px] text-sec">{porExtenso(dia, true)}</div>
        <div className="text-[20px] font-semibold">À espera do cartão de hoje</div>
        <Cartao className="space-y-2">
          {per.alvos.map((a) => (
            <div key={a.id} className="text-[15px]">{a.t}</div>
          ))}
        </Cartao>
        <Botao tipo="calmo" onClick={() => setManual(true)}>Marcar à mão</Botao>
        <div className="text-[13px] text-sec text-center">
          Se receberam a mensagem com ligação, basta tocar nela.
        </div>
        {per.estrategias.length ? (
          <Cartao className="text-[14px]">
            <Titulo>Em casa, esta semana</Titulo>
            {per.estrategias.map((e) => (
              <div key={e.id} className="mb-1">{e.casa || e.escola}</div>
            ))}
          </Cartao>
        ) : null}
        {semRegistoHa >= 5 && !eFimDeSemana(dia) ? (
          <Cartao className="text-[14px] text-sec">
            Há cinco dias sem registo. Costuma ser sinal de que é preciso falar com quem acompanha
            a criança — não é falha de ninguém.
          </Cartao>
        ) : null}
      </div>
    );
  }

  /* ---- sem cartão ---- */
  if (reg.semCartao) {
    return (
      <div className="space-y-3">
        <div className="text-[13px] text-sec">{porExtenso(dia, true)}</div>
        <div className="text-[20px] font-semibold">Hoje não houve cartão</div>
        <Cartao className="text-[15px] leading-relaxed">
          Não é falha do {dados.crianca.nome} e não interrompe nada. O que já estava ganho continua
          ganho.
        </Cartao>
      </div>
    );
  }

  const g = ganhou(reg, per.alvos, per.nivel);
  const frase = () => {
    const bons = per.alvos.filter((a) => {
      const v = reg.marcas[a.id] || {};
      return v.m === 1 || v.t === 1;
    });
    if (!bons.length) return "";
    return "Hoje " + bons.map((a) => {
      const v = reg.marcas[a.id] || {};
      const dois = v.m === 1 && v.t === 1;
      return a.frase + (dois ? ", de manhã e à tarde" : v.m === 1 ? ", de manhã" : ", à tarde");
    }).join("; ") + ".";
  };

  /* ---- dia ganho ---- */
  if (g) {
    return (
      <div className="space-y-3 subir">
        <div className="text-[13px] text-sec">{porExtenso(dia, true)}</div>
        <div className="text-[22px] font-semibold" style={{ color: COR }}>
          Hoje o {dados.crianca.nome} ganhou o dia
        </div>
        <Cartao className="space-y-2">
          <Titulo>Para dizer em voz alta</Titulo>
          <div className="text-[17px] leading-relaxed">«{frase()}»</div>
        </Cartao>
        {reg.bom ? (
          <Cartao><Titulo>O professor escreveu</Titulo>
            <div className="text-[16px]">{reg.bom}</div></Cartao>
        ) : null}
        {!premio ? (
          <Botao onClick={() => {
            const p = sorteia(dados);
            if (!p) return;
            setPremio(p);
            const d = { ...dados, dias: { ...dados.dias } };
            d.dias[dia] = { ...reg, premio: { id: p.id, t: p.t } };
            d.saiuRecente = [p.id].concat((dados.saiuRecente || []).slice(0, 4));
            setDados(d);
          }}>Revelar o prémio da noite</Botao>
        ) : (
          <div className="space-y-2">
            <Cartao className="text-center py-6">
              <Titulo>O prémio de hoje</Titulo>
              <div className="text-[18px] leading-relaxed">{premio.t}</div>
            </Cartao>
            {trocas < 2 ? (
              <Botao tipo="calmo" onClick={() => {
                const disp = dados.premios.filter((p) => !p.pausa && p.id !== premio.id &&
                  (trocas === 1 ? p.m === 0 || p.s : true));
                const fonte = disp.length ? disp : dados.premios.filter((p) => !p.pausa && p.id !== premio.id);
                if (!fonte.length) return;
                const p = fonte[Math.floor(Math.random() * fonte.length)];
                setPremio(p); setTrocas(trocas + 1);
                const d = { ...dados, dias: { ...dados.dias } };
                d.dias[dia] = { ...dados.dias[dia], premio: { id: p.id, t: p.t } };
                setDados(d);
              }}>Pedir outro {trocas === 1 ? "(última troca)" : ""}</Botao>
            ) : (
              <div className="text-[13px] text-sec text-center">Fica este.</div>
            )}
            <button onClick={() => {
              const d = { ...dados, dias: { ...dados.dias } };
              d.dias[dia] = { ...dados.dias[dia], premioDado: !dados.dias[dia].premioDado };
              setDados(d);
            }} className={"w-full rounded-xl px-4 py-3 text-[15px] border transicao " +
              (reg.premioDado ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
              style={reg.premioDado ? { background: "#12A594" } : undefined}>
              {reg.premioDado ? "Prémio dado ✓" : "Marcar que o prémio foi dado"}
            </button>
          </div>
        )}
      </div>
    );
  }

  /* ---- dia não ganho ---- */
  return (
    <div className="space-y-3">
      <div className="text-[13px] text-sec">{porExtenso(dia, true)}</div>
      <div className="text-[20px] font-semibold">O cartão de hoje</div>
      <Cartao className="space-y-2">
        {per.alvos.map((a) => {
          const v = reg.marcas[a.id] || {};
          return (
            <div key={a.id}>
              <div className="text-[15px] font-semibold">{a.t}</div>
              <div className="text-[14px] text-sec">
                {v.m ? "manhã: " + ESTADO_TXT[v.m] : "manhã: sem marcação"} ·{" "}
                {v.t ? "tarde: " + ESTADO_TXT[v.t] : "tarde: sem marcação"}
              </div>
            </div>
          );
        })}
      </Cartao>
      {reg.bom ? (
        <Cartao><Titulo>O professor escreveu</Titulo><div className="text-[16px]">{reg.bom}</div></Cartao>
      ) : null}
      <Cartao className="text-[14px] text-sec leading-relaxed">
        Hoje não deu. Nada do que já estava ganho se perde, e amanhã começa outra vez do zero.
      </Cartao>
    </div>
  );
};

/* ------------------------------------------------------- o cartão da criança -- */

const CartaoCrianca = ({ dados }) => {
  const per = periodoAtual(dados);
  const dia = hojeISO();
  const reg = dados.dias[dia];
  if (!per) return <Cartao className="text-[15px]">Ainda não há plano.</Cartao>;

  const ganhos = Object.keys(dados.dias).filter((k) => {
    const r = dados.dias[k];
    return !r.semCartao && ganhou(r, per.alvos, per.nivel);
  }).length;
  const pecas = dados.quadro.pecas;
  const cheias = Math.min(ganhos % pecas === 0 && ganhos > 0 ? pecas : ganhos % pecas, pecas);

  return (
    <div className="space-y-3">
      <div className="text-[20px] font-semibold">O cartão do {dados.crianca.nome}</div>
      <Cartao className="space-y-3">
        {per.alvos.map((a) => {
          const v = reg && reg.marcas ? reg.marcas[a.id] || {} : {};
          return (
            <div key={a.id}>
              <div className="text-[17px] font-semibold mb-1">{a.t}</div>
              <div className="flex gap-2">
                {[["m", "manhã"], ["t", "tarde"]].map(([p, r]) => (
                  <div key={p} className="flex-1 rounded-xl px-3 py-2 text-center text-[13px] border"
                    style={{
                      background: v[p] === 1 ? COR : "#F3F5F9",
                      color: v[p] === 1 ? "#fff" : "#6E86A6",
                      borderColor: "#E2E7EF",
                    }}>
                    {r}{v[p] === 1 ? " ✓" : ""}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </Cartao>
      {reg && reg.bom ? (
        <Cartao className="text-center py-5" >
          <Titulo>Hoje na escola</Titulo>
          <div className="text-[18px]">{reg.bom}</div>
        </Cartao>
      ) : null}
      {dados.quadro.ligado ? (
        <Cartao>
          <Titulo>O quadro</Titulo>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: pecas }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl border transicao"
                style={{ background: i < cheias ? COR : "#F3F5F9", borderColor: "#E2E7EF" }} />
            ))}
          </div>
          <div className="text-[13px] text-sec mt-2">
            {cheias} de {pecas} peças. Só sobe.
          </div>
        </Cartao>
      ) : null}
      {per.retirados && per.retirados.length ? (
        <Cartao className="text-[15px]">
          <Titulo>Já conseguiste</Titulo>
          {per.retirados.map((r, i) => <div key={i}>{r}</div>)}
        </Cartao>
      ) : null}
    </div>
  );
};

/* ------------------------------------------------------- o cartão em papel -- */

/* Cinco tiras destacáveis, uma por dia — não uma grelha semanal que fica na
   escola. No cartão diário clássico quem transporta o cartão é a criança: é o
   que lhe dá posse do mecanismo e o que faz com que ela veja as marcas no
   próprio dia. Uma folha que fica na secretária do professor perde isso. */
const CartaoPapel = ({ dados, aoVoltar }) => {
  const per = periodoAtual(dados);
  const dias = semanaUtil(hojeISO());
  if (!per) return null;
  return (
    <div>
      <style>{`
        .papel { color: #000; background: #fff; font-size: 11pt; }
        .tira { border: 1px solid #000; border-radius: 6px; padding: 7px 9px; margin-bottom: 7px;
                page-break-inside: avoid; }
        .tira + .tira { border-top-style: dashed; }
        .lin { display: flex; align-items: center; gap: 6px; margin-top: 3px; }
        .alvo { flex: 1; font-size: 10pt; }
        .par { font-size: 8.5pt; width: 34px; text-align: right; }
        .cx { width: 15px; height: 15px; border: 1px solid #000; border-radius: 3px; }
        .risco { flex: 1; border-bottom: 1px dotted #000; height: 13px; }
        @media print {
          .nao-imprimir { display: none !important; }
          @page { size: A4; margin: 12mm; }
          body { background: #fff; }
        }
      `}</style>
      <div className="nao-imprimir space-y-3 pb-5">
        <Cartao className="text-[13px] text-sec leading-relaxed">
          Cinco tiras, uma por dia, para destacar. <strong>A tira do dia vai na mochila</strong> —
          é a criança que leva o cartão, e é isso que faz com que ela o veja no próprio dia.
          Imprimir uma folha por semana.
        </Cartao>
        <Botao onClick={() => window.print()}>Imprimir</Botao>
        <Botao tipo="calmo" onClick={aoVoltar}>Voltar</Botao>
      </div>
      <div className="papel">
        {dias.map((d) => (
          <div className="tira" key={d}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <strong style={{ fontSize: "11pt" }}>{dados.crianca.nome}</strong>
              <span style={{ fontSize: "9pt" }}>{porExtenso(d, true)}</span>
            </div>
            {per.alvos.map((a) => (
              <div key={a.id}>
                <div style={{ fontSize: "10pt", marginTop: "3px" }}>{a.t}</div>
                {[["manhã", "m"], ["tarde", "t"]].map(([r]) => (
                  <div className="lin" key={r}>
                    <span className="par">{r}</span>
                    <span className="cx" /><span style={{ fontSize: "8pt" }}>conseguiu</span>
                    <span className="cx" /><span style={{ fontSize: "8pt" }}>ainda não</span>
                    <span className="cx" /><span style={{ fontSize: "8pt" }}>não vi</span>
                  </div>
                ))}
              </div>
            ))}
            <div className="lin">
              <span style={{ fontSize: "8.5pt" }}>uma coisa boa de hoje</span>
              <span className="risco" />
            </div>
          </div>
        ))}
        <div style={{ fontSize: "8pt", marginTop: "4px" }}>
          Marcar ao fim do dia, com a criança ao lado e discretamente. Se num dia não der para
          marcar, escrever «sem cartão» — não é falha de ninguém. Ricardina Correia · Psicologia
          Pediátrica.
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------- o plano ---- */

const Plano = ({ dados, setDados, levRecebido, limparLev, aoImprimir }) => {
  const per = periodoAtual(dados);
  const [aba, setAba] = useState(per ? "resumo" : "alvos");
  const [escolhidos, setEscolhidos] = useState(per ? per.alvos.map((a) => a.id) : []);
  const [estrat, setEstrat] = useState(per ? per.estrategias.map((e) => e.id) : []);
  const [casas, setCasas] = useState(() => {
    const o = {}; if (per) per.estrategias.forEach((e) => { o[e.id] = e.casa; }); return o;
  });
  const [copiado, setCopiado] = useState("");

  const lev = levRecebido || dados.levantamento;
  const sugeridos = lev ? (lev.impacto || []) : [];
  const observados = lev ? (lev.obs || []) : [];

  const candidatos = COMPORTAMENTOS.filter(
    (c) => c.alvo !== false && (observados.indexOf(c.id) >= 0 || escolhidos.indexOf(c.id) >= 0)
  );

  const estratégiasPossiveis = () => {
    const ids = [];
    escolhidos.forEach((id) => (MAPA[id] || []).forEach((e) => { if (ids.indexOf(e) < 0) ids.push(e); }));
    return ids.map((i) => ESTRATEGIAS.find((e) => e.id === i)).filter(Boolean);
  };

  const criarPeriodo = () => {
    const alvos = escolhidos.map((id) => ({
      id, t: NA_POSITIVA[id] || COMPORTAMENTOS.find((c) => c.id === id).t,
      frase: "conseguiste " + (NA_POSITIVA[id] || "").toLowerCase(),
      origem: COMPORTAMENTOS.find((c) => c.id === id).t,
    }));
    const estrategias = estrat.map((id) => {
      const e = ESTRATEGIAS.find((x) => x.id === id);
      return { id, n: e.n, escola: e.e, casa: casas[id] !== undefined ? casas[id] : e.c };
    });
    const novo = {
      id: "p" + Date.now(), inicio: hojeISO(), alvos, estrategias,
      nivel: 1, retirados: per ? (per.retirados || []) : [],
    };
    const d = { ...dados, periodos: dados.periodos.concat([novo]) };
    if (levRecebido) { d.levantamento = levRecebido; limparLev(); }
    d.reserva = observados.filter((o) => escolhidos.indexOf(o) < 0);
    setDados(d); setAba("resumo");
  };

  const ligacaoProfessor = () => {
    if (!per) return "";
    return BASE() + "#p=" + cifrar({
      n: dados.crianca.nome, v: per.id,
      a: per.alvos.map((a) => ({ id: a.id, t: a.t })),
      e: per.estrategias.map((e) => ({ id: e.id, n: e.n, d: e.escola })),
      p: lev && lev.bem && lev.bem.length ? lev.bem : POSITIVOS,
    });
  };
  const ligacaoLevantamento = () =>
    BASE() + "#q=" + cifrar({ n: dados.crianca.nome });

  const copiar = async (texto, qual) => {
    try { await navigator.clipboard.writeText(texto); } catch (e) { /* segue */ }
    setCopiado(qual); setTimeout(() => setCopiado(""), 2500);
  };

  /* sinal de subir o critério — só aqui, nunca aos pais no dia a dia e nunca à criança */
  const sinalSubir = () => {
    if (!per || per.nivel >= 4) return null;
    const chaves = Object.keys(dados.dias).filter((k) => !dados.dias[k].semCartao &&
      dados.dias[k].periodo === per.id).sort().slice(-12);
    if (chaves.length < 12) return null;
    const g = chaves.filter((k) => ganhou(dados.dias[k], per.alvos, per.nivel)).length;
    return g >= 9 ? g : null;
  };
  const subir = sinalSubir();

  const abas = [["alvos", "Alvos"], ["estrategias", "Estratégias"], ["criterio", "Critério"],
  ["premios", "Prémios"], ["professor", "Professor"], ["resumo", "Estado"]];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1">
        {abas.map(([k, r]) => (
          <button key={k} onClick={() => setAba(k)}
            className={"rounded-full px-3 py-2 text-[13px] transicao " +
              (aba === k ? "text-white" : "bg-sup2 text-sec")}
            style={aba === k ? { background: COR } : undefined}>{r}</button>
        ))}
      </div>

      {aba === "alvos" ? (
        <div className="space-y-3">
          {lev ? (
            <Cartao className="text-[13px] text-sec leading-relaxed">
              <Titulo>Levantamento de {lev.dt ? porExtenso(lev.dt) : "data não indicada"}</Titulo>
              {lev.sinais && lev.sinais.length ? (
                <div className="text-texto font-semibold mb-2">
                  O professor assinalou: {lev.sinais.join("; ").toLowerCase()}. Falar sobre isto antes
                  de escolher alvos.
                </div>
              ) : null}
              <div>Contextos: {(lev.ctx || []).join(", ").toLowerCase() || "não indicado"}.</div>
              <div>Não observa: {CONTEXTOS.filter((c) => (lev.ctx || []).indexOf(c) < 0).join(", ").toLowerCase() || "nada"}.</div>
              {lev.seguir ? <div className="mt-1">Quando acontece: {lev.seguir}</div> : null}
              {lev.pior && lev.pior.length ? <div className="mt-1">É pior: {lev.pior.join(", ").toLowerCase()}.</div> : null}
            </Cartao>
          ) : (
            <Cartao className="text-[14px] text-sec">
              Ainda não chegou nenhum levantamento. Pode escolher-se alvos à mesma, mas o levantamento
              é o que dá a lista de reserva para quando um alvo sair.
            </Cartao>
          )}
          <Titulo>Alvos deste período — até três</Titulo>
          {sugeridos.length ? (
            <div className="text-[13px] text-sec">
              Marcados a cheio os que o professor assinalou como os de maior impacto. A escolha final
              é da consulta.
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            {(candidatos.length ? candidatos : COMPORTAMENTOS.filter((c) => c.alvo !== false)).map((c) => (
              <button key={c.id}
                onClick={() => {
                  if (escolhidos.indexOf(c.id) >= 0) setEscolhidos(escolhidos.filter((x) => x !== c.id));
                  else if (escolhidos.length < 3) setEscolhidos(escolhidos.concat([c.id]));
                }}
                className={"rounded-xl px-3 py-3 text-[14px] border text-left transicao " +
                  (escolhidos.indexOf(c.id) >= 0 ? "text-white border-transparent"
                    : sugeridos.indexOf(c.id) >= 0 ? "bg-sup2 border-contorno text-texto font-semibold"
                      : "bg-sup2 border-contorno text-sec")}
                style={escolhidos.indexOf(c.id) >= 0 ? { background: COR } : undefined}>
                <div>{c.t}</div>
                <div className="text-[12px] opacity-80 mt-1">no cartão: {NA_POSITIVA[c.id]}</div>
              </button>
            ))}
          </div>
          <Botao onClick={() => setAba("estrategias")} disabled={!escolhidos.length}>Continuar</Botao>
        </div>
      ) : null}

      {aba === "estrategias" ? (
        <div className="space-y-3">
          <Titulo>Estratégias — uma ou duas</Titulo>
          <div className="text-[13px] text-sec">
            Só aparecem as que fazem sentido para os alvos escolhidos. O texto de casa edita-se aqui,
            nas palavras dos pais.
          </div>
          {estratégiasPossiveis().map((e) => {
            const activo = estrat.indexOf(e.id) >= 0;
            return (
              <Cartao key={e.id} className="p-3">
                <button onClick={() => setEstrat(activo ? estrat.filter((x) => x !== e.id) : estrat.concat([e.id]))}
                  className="w-full text-left">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-md border mt-[2px] shrink-0"
                      style={{ background: activo ? COR : "#fff", borderColor: "#E2E7EF" }} />
                    <div>
                      <div className="text-[15px] font-semibold">{e.n}</div>
                      <div className="text-[13px] text-sec mt-1">{e.e}</div>
                      <div className="text-[12px] text-rot mt-1">Não usar: {e.x}</div>
                    </div>
                  </div>
                </button>
                {activo ? (
                  <div className="mt-3">
                    <Titulo>Em casa</Titulo>
                    <textarea rows={2} maxLength={200}
                      value={casas[e.id] !== undefined ? casas[e.id] : e.c}
                      onChange={(ev) => setCasas({ ...casas, [e.id]: ev.target.value })}
                      placeholder={e.c ? "" : "Esta não tem versão de casa — fica só na escola."}
                      className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[14px]" />
                  </div>
                ) : null}
              </Cartao>
            );
          })}
          <Botao onClick={criarPeriodo} disabled={!escolhidos.length}>
            {per ? "Abrir período novo com estes alvos" : "Criar o plano"}
          </Botao>
          {per ? (
            <div className="text-[13px] text-sec text-center">
              Abrir um período novo não apaga nada: o passado guarda os alvos que valiam na altura.
              É preciso enviar a ligação nova ao professor.
            </div>
          ) : null}
        </div>
      ) : null}

      {aba === "criterio" && per ? (
        <div className="space-y-3">
          <Titulo>Critério do dia</Titulo>
          <Cartao className="text-[14px] text-sec leading-relaxed">
            O dia ganha-se por proporção do que foi <strong>observado</strong>, não por número de
            marcas — com «não observei», o número de células muda de dia para dia. O arredondamento é
            sempre a favor da criança. Começa sempre no nível 1.
          </Cartao>
          {subir ? (
            <Cartao className="text-[14px]">
              Ganhou o dia em {subir} dos últimos 12 dias com cartão. Pode ser altura de subir o
              critério — e isso diz-se à criança, não se muda em silêncio.
            </Cartao>
          ) : null}
          {NIVEIS.map((n) => (
            <button key={n.n} onClick={() => setDados({
              ...dados,
              periodos: dados.periodos.map((p) => p.id === per.id ? { ...p, nivel: n.n } : p),
            })}
              className={"w-full rounded-xl px-4 py-3 text-left text-[14px] border transicao " +
                (per.nivel === n.n ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
              style={per.nivel === n.n ? { background: COR } : undefined}>
              <span className="font-semibold">Nível {n.n}</span> — ganha se conseguir {n.t}
            </button>
          ))}
          <Titulo>O quadro de peças</Titulo>
          <button onClick={() => setDados({ ...dados, quadro: { ...dados.quadro, ligado: !dados.quadro.ligado } })}
            className={"w-full rounded-xl px-4 py-3 text-[14px] border transicao " +
              (dados.quadro.ligado ? "text-white border-transparent" : "bg-sup2 border-contorno text-sec")}
            style={dados.quadro.ligado ? { background: COR } : undefined}>
            {dados.quadro.ligado ? "Ligado" : "Desligado"}
          </button>
          <div className="text-[13px] text-sec">
            Desligar não apaga peças: o que já foi revelado continua visível.
          </div>
        </div>
      ) : null}

      {aba === "premios" ? (
        <div className="space-y-2">
          <Titulo>Prémios da noite</Titulo>
          <div className="text-[13px] text-sec">
            Pausa em vez de apagar. Os que não exigem tempo de adulto estão assinalados — na segunda
            troca sai sempre um desses.
          </div>
          {dados.premios.map((p) => (
            <button key={p.id} onClick={() => setDados({
              ...dados, premios: dados.premios.map((x) => x.id === p.id ? { ...x, pausa: !x.pausa } : x),
            })}
              className={"w-full rounded-xl px-3 py-3 text-left text-[14px] border transicao " +
                (p.pausa ? "bg-sup2 border-contorno text-rot line-through" : "bg-sup border-contorno text-texto")}>
              {p.t}
              <span className="text-[12px] text-rot"> · {p.m ? p.m + " min" : "sem tempo de adulto"}</span>
            </button>
          ))}
        </div>
      ) : null}

      {aba === "professor" ? (
        <div className="space-y-3">
          <Titulo>Enviar ao professor</Titulo>
          <Cartao className="text-[13px] text-sec leading-relaxed">
            Envia-se uma vez. O professor guarda a ligação — mensagem fixada, favorito, ou juntar ao
            ecrã principal. Não fica nada guardado no telemóvel dele.
          </Cartao>
          <Botao tipo="calmo" onClick={() => copiar(
            "Boa tarde. Envio a ligação do levantamento sobre o " + dados.crianca.nome +
            ", para escolhermos em conjunto o que vamos trabalhar. Leva poucos minutos e o texto fica " +
            "visível antes de enviar.\n\n" + ligacaoLevantamento(), "lev")}>
            {copiado === "lev" ? "Copiado ✓" : "Copiar a ligação do levantamento"}
          </Botao>
          {per ? (
            <Botao onClick={() => copiar(
              "Boa tarde. Envio a ligação do cartão diário do " + dados.crianca.nome +
              ". Abre, marca ao fim do dia e envia — não fica nada guardado no telemóvel.\n\n" +
              ligacaoProfessor(), "cart")}>
              {copiado === "cart" ? "Copiado ✓" : "Copiar a ligação do cartão"}
            </Botao>
          ) : null}
          {per ? (
            <Botao tipo="calmo" onClick={aoImprimir}>Ver e imprimir o cartão da semana</Botao>
          ) : null}
          <div className="text-[13px] text-sec">
            O papel não é plano B: um professor que não use ligações marca à mão e os pais registam em
            três toques.
          </div>
        </div>
      ) : null}

      {aba === "resumo" && per ? (
        <div className="space-y-3">
          <Titulo>Período em curso</Titulo>
          <Cartao className="space-y-2 text-[14px]">
            <div className="text-[13px] text-sec">desde {porExtenso(per.inicio)}</div>
            {per.alvos.map((a) => <div key={a.id} className="font-semibold">{a.t}</div>)}
            <div className="text-[13px] text-sec pt-2">
              Critério: nível {per.nivel} — {NIVEIS[per.nivel - 1].t}.
            </div>
            {per.estrategias.map((e) => (
              <div key={e.id} className="text-[13px] text-sec">Estratégia: {e.n}</div>
            ))}
          </Cartao>
          <Titulo>Retirar um alvo consolidado</Titulo>
          <div className="text-[13px] text-sec">
            Quem declara que um alvo está consolidado é a psicóloga. Retirar abre período novo e vê-se
            no ecrã da criança.
          </div>
          {per.alvos.map((a) => {
            const chaves = Object.keys(dados.dias).filter((k) => dados.dias[k].periodo === per.id && !dados.dias[k].semCartao);
            const bem = chaves.filter((k) => {
              const v = dados.dias[k].marcas[a.id] || {};
              return v.m === 1 || v.t === 1;
            }).length;
            return (
              <Cartao key={a.id} className="p-3">
                <div className="text-[15px] font-semibold">{a.t}</div>
                <div className="text-[13px] text-sec mt-1">
                  Conseguiu, pelo menos numa parte do dia, em {bem} de {chaves.length} dias com cartão.
                </div>
                <div className="pt-2">
                  <Botao tipo="calmo" onClick={() => {
                    const restantes = per.alvos.filter((x) => x.id !== a.id);
                    if (!restantes.length) return;
                    const novo = {
                      ...per, id: "p" + Date.now(), inicio: hojeISO(), alvos: restantes,
                      retirados: (per.retirados || []).concat([a.t]),
                    };
                    setDados({ ...dados, periodos: dados.periodos.concat([novo]) });
                  }}>Retirar este alvo</Botao>
                </div>
              </Cartao>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

/* -------------------------------------------------------- resumo e cópia ---- */

const plural = (n, s, p) => n + " " + (n === 1 ? s : p);

const gerarResumo = (dados) => {
  const l = [];
  const nome = dados.crianca.nome || "a criança";
  l.push("Ponte casa–escola — " + nome + ".");
  const datas = Object.keys(dados.dias).sort();
  if (!datas.length) { l.push("Ainda não há registos."); return l.join("\n"); }

  dados.periodos.forEach((per) => {
    const chaves = datas.filter((k) => dados.dias[k].periodo === per.id);
    if (!chaves.length) return;
    const fim = chaves[chaves.length - 1];
    l.push("");
    l.push("De " + porExtenso(per.inicio) + " a " + porExtenso(fim) + ".");
    l.push("Alvos deste período: " + per.alvos.map((a) => a.t.toLowerCase()).join("; ") + ".");
    const comCartao = chaves.filter((k) => !dados.dias[k].semCartao);
    const semCartao = chaves.filter((k) => dados.dias[k].semCartao);
    l.push("Houve cartão em " + plural(comCartao.length, "dia", "dias") + ". Em " +
      plural(semCartao.length, "dia", "dias") +
      " ficou marcado que não houve cartão. Nas restantes datas não há registo.");

    per.alvos.forEach((a) => {
      const bem = comCartao.filter((k) => {
        const v = dados.dias[k].marcas[a.id] || {};
        return v.m === 1 || v.t === 1;
      }).length;
      l.push(a.t + ": conseguiu, pelo menos numa parte do dia, em " + bem + " de " +
        plural(comCartao.length, "dia com cartão", "dias com cartão") + ".");
    });

    /* o gradiente manhã/tarde só aparece se as duas colunas foram mesmo marcadas */
    const duas = comCartao.filter((k) => per.alvos.some((a) => {
      const v = dados.dias[k].marcas[a.id] || {};
      return (v.m === 1 || v.m === 2) && (v.t === 1 || v.t === 2);
    }));
    if (duas.length >= 5) {
      const m = duas.filter((k) => per.alvos.some((a) => (dados.dias[k].marcas[a.id] || {}).m === 1)).length;
      const t = duas.filter((k) => per.alvos.some((a) => (dados.dias[k].marcas[a.id] || {}).t === 1)).length;
      l.push("Nos " + duas.length + " dias em que manhã e tarde foram as duas marcadas: conseguiu de " +
        "manhã em " + m + " e à tarde em " + t + ".");
    }

    const ganhos = comCartao.filter((k) => ganhou(dados.dias[k], per.alvos, per.nivel));
    const dados_dados = ganhos.filter((k) => dados.dias[k].premioDado);
    l.push("Ganhou o dia em " + ganhos.length + " de " +
      plural(comCartao.length, "dia com cartão", "dias com cartão") + ".");
    l.push("O prémio foi dado em " + dados_dados.length + " de " +
      plural(ganhos.length, "noite ganha", "noites ganhas") + ".");
    const bons = comCartao.filter((k) => dados.dias[k].bom);
    l.push("O professor escreveu alguma coisa boa em " + bons.length + " de " +
      plural(comCartao.length, "dia", "dias") + ".");
    per.estrategias.forEach((e) => {
      const revs = Object.keys(dados.revisoes || {}).map((k) => dados.revisoes[k])
        .filter((r) => r && r.usos && r.usos[e.id]);
      if (!revs.length) return;
      const usou = revs.filter((r) => r.usos[e.id] === "usei").length;
      l.push("Estratégia em casa — " + e.n.toLowerCase() + ": os pais registaram que a usaram em " +
        usou + " de " + plural(revs.length, "semana", "semanas") + ".");
    });
  });

  l.push("");
  l.push("As contagens dizem respeito ao que foi marcado no cartão, por quem o marcou. Não são uma " +
    "medida do comportamento da criança nem uma medida do professor.");
  l.push("");
  l.push("Ricardina Correia · Psicologia Pediátrica");
  return l.join("\n");
};

const Resumo = ({ dados, setDados }) => {
  const [copiado, setCopiado] = useState(false);
  const texto = useMemo(() => gerarResumo(dados), [dados]);
  const ficheiro = useRef(null);
  const per = periodoAtual(dados);
  const semana = hojeISO().slice(0, 4) + "-S" + Math.ceil(new Date(hojeISO()).getDate() / 7) +
    "-" + hojeISO().slice(5, 7);
  const rev = (dados.revisoes || {})[semana] || { usos: {}, notou: "" };
  const guardarRev = (r) => setDados({ ...dados, revisoes: { ...(dados.revisoes || {}), [semana]: r } });

  return (
    <div className="space-y-4">
      {per && per.estrategias.length ? (
        <div className="space-y-2">
          <Titulo>A semana em casa · vinte segundos</Titulo>
          <div className="text-[13px] text-sec">
            «Não consegui usar» é resposta útil e é para usar.
          </div>
          {per.estrategias.map((e) => (
            <Cartao key={e.id} className="p-3">
              <div className="text-[15px] font-semibold mb-2">{e.n}</div>
              <Alternar opcoes={["usei", "não consegui usar", "deixei de usar"]}
                valor={rev.usos[e.id] || ""}
                aoMudar={(v) => guardarRev({ ...rev, usos: { ...rev.usos, [e.id]: v } })} />
            </Cartao>
          ))}
          <Cartao className="p-3">
            <div className="text-[15px] font-semibold mb-2">Notaram diferença esta semana?</div>
            <Alternar opcoes={["sim", "mais ou menos", "não"]} valor={rev.notou}
              aoMudar={(v) => guardarRev({ ...rev, notou: v })} />
          </Cartao>
        </div>
      ) : null}

      <Titulo>Resumo para a consulta</Titulo>
      <Cartao className="whitespace-pre-wrap text-[14px] leading-relaxed">{texto}</Cartao>
      <Botao onClick={async () => {
        try { await navigator.clipboard.writeText(texto); } catch (e) { /* segue */ }
        setCopiado(true);
      }}>{copiado ? "Copiado ✓" : "Copiar o resumo"}</Botao>
      <div className="text-[13px] text-sec">
        Nada sai daqui sozinho. O resumo é lido antes de ser enviado, e é enviado por quem quiser,
        pela via que quiser.
      </div>

      <Titulo>Cópia de segurança</Titulo>
      <div className="flex gap-2">
        <button onClick={() => {
          const b = new Blob([JSON.stringify(dados)], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(b);
          a.download = "ponte-" + (dados.crianca.nome || "copia") + "-" + hojeISO() + ".json";
          a.click();
        }} className="flex-1 rounded-xl px-4 py-3 text-[14px] bg-sup2 border border-contorno text-sec">
          Exportar
        </button>
        <button onClick={() => ficheiro.current && ficheiro.current.click()}
          className="flex-1 rounded-xl px-4 py-3 text-[14px] bg-sup2 border border-contorno text-sec">
          Restaurar
        </button>
      </div>
      <input ref={ficheiro} type="file" accept="application/json" className="hidden"
        onChange={(e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => { try { setDados(JSON.parse(r.result)); } catch (x) { /* ficheiro inválido */ } };
          r.readAsText(f);
        }} />
      <Rodape />
    </div>
  );
};

/* ================================================================== raiz ==== */

function App() {
  const [dados, setDadosBruto] = useState(null);
  const [modo, setModo] = useState(null);
  const [carga, setCarga] = useState(null);
  const [aba, setAba] = useState("hoje");
  const [aberto, setAberto] = useState(false);
  const [palavra, setPalavra] = useState("");
  const [importar, setImportar] = useState(null);
  const [levRecebido, setLevRecebido] = useState(null);
  const [papel, setPapel] = useState(false);

  const setDados = (d) => {
    setDadosBruto(d);
    window.storage.set(CHAVE, JSON.stringify(d)).catch(() => { });
  };

  useEffect(() => {
    const h = location.hash.slice(1);
    const par = h.indexOf("=");
    const tipo = par > 0 ? h.slice(0, par) : "";
    const dado = par > 0 ? decifrar(h.slice(par + 1)) : null;

    if (tipo === "q" && dado) { setModo("levantamento"); setCarga(dado); return; }
    if (tipo === "p" && dado) { setModo("professor"); setCarga(dado); return; }

    (async () => {
      let d = null;
      try {
        const r = await window.storage.get(CHAVE);
        if (r) d = JSON.parse(r.value);
      } catch (e) { /* primeira vez */ }
      if (!d) d = vazio();
      if (tipo === "d" && dado) setImportar(dado);
      if (tipo === "l" && dado) { setLevRecebido(dado); setAba("plano"); }
      setDadosBruto(d);
      setModo("pais");
    })();
  }, []);

  if (!modo) return null;

  const cabecalho = (
    <div className="flex items-center justify-between pb-4">
      <Marca />
      <div className="text-[11px] uppercase tracking-[0.18em] text-rot">Ponte</div>
    </div>
  );

  const moldura = (conteudo) => (
    <div className="min-h-screen bg-fundo">
      <div className="mx-auto max-w-[520px] px-4 pt-5">
        <div className="nao-imprimir">{cabecalho}</div>
        {conteudo}
      </div>
    </div>
  );

  if (modo === "levantamento") {
    return moldura(
      <div className="space-y-4">
        <Cartao className="text-[14px] leading-relaxed text-sec">
          Obrigada por responder. Isto serve para escolhermos, em conjunto, <strong>duas ou três
            coisas</strong> para trabalhar — não todas ao mesmo tempo. Não é uma escala, não tem
          cotação e nada fica guardado neste telemóvel.
        </Cartao>
        <Levantamento nome={carga.n} />
        <Rodape />
      </div>
    );
  }

  if (modo === "professor") {
    return moldura(<div className="space-y-4"><ProfessorCartao cfg={carga} /><Rodape /></div>);
  }

  /* ------------------------------------------------------------ modo pais -- */
  if (!dados) return null;

  const semNome = !dados.crianca.nome;
  if (semNome) {
    return moldura(
      <div className="space-y-4">
        <Cartao className="space-y-3">
          <Titulo>Configuração, em consulta</Titulo>
          <input value={dados.crianca.nome}
            onChange={(e) => setDadosBruto({ ...dados, crianca: { ...dados.crianca, nome: e.target.value } })}
            placeholder="Nome próprio da criança"
            className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[15px]" />
          <input value={palavra} onChange={(e) => setPalavra(e.target.value)}
            placeholder="Palavra de consulta"
            className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[15px]" />
          <div className="text-[13px] text-sec">
            A palavra protege o plano — alvos, estratégias e critério. O dia a dia não a pede.
          </div>
          <Botao disabled={!dados.crianca.nome || palavra.length < 3}
            onClick={() => setDados({ ...dados, palavra: fnv(palavra) })}>Guardar</Botao>
        </Cartao>
        <Rodape />
      </div>
    );
  }

  if (papel) return moldura(<CartaoPapel dados={dados} aoVoltar={() => setPapel(false)} />);

  const abas = [["hoje", "Hoje"], ["cartao", "O cartão"], ["plano", "O plano"], ["resumo", "Resumo"]];

  return moldura(
    <div>
      <div className="flex gap-1 pb-4">
        {abas.map(([k, r]) => (
          <button key={k} onClick={() => setAba(k)}
            className={"flex-1 rounded-xl px-2 py-2 text-[13px] transicao " +
              (aba === k ? "text-white" : "bg-sup2 text-sec")}
            style={aba === k ? { background: COR } : undefined}>{r}</button>
        ))}
      </div>

      {aba === "hoje" ? (
        <Hoje dados={dados} setDados={setDados} importar={importar}
          limparImport={() => { setImportar(null); if (location.hash) history.replaceState(null, "", BASE()); }} />
      ) : null}

      {aba === "cartao" ? <CartaoCrianca dados={dados} /> : null}

      {aba === "plano" ? (
        aberto ? (
          <Plano dados={dados} setDados={setDados} levRecebido={levRecebido}
            aoImprimir={() => setPapel(true)}
            limparLev={() => { setLevRecebido(null); if (location.hash) history.replaceState(null, "", BASE()); }} />
        ) : (
          <Cartao className="space-y-3">
            <Titulo>O plano</Titulo>
            <div className="text-[14px] text-sec">
              {levRecebido ? "Chegou um levantamento do professor. " : ""}
              Esta área é da consulta: alvos, estratégias e critério.
            </div>
            <input value={palavra} onChange={(e) => setPalavra(e.target.value)} type="password"
              placeholder="Palavra de consulta"
              className="w-full bg-sup2 border border-contorno rounded-xl p-3 text-[15px]" />
            <Botao onClick={() => { if (fnv(palavra) === dados.palavra) { setAberto(true); setPalavra(""); } }}>
              Abrir
            </Botao>
          </Cartao>
        )
      ) : null}

      {aba === "resumo" ? <Resumo dados={dados} setDados={setDados} /> : null}

      {aba !== "resumo" ? <Rodape /> : null}
    </div>
  );
}
