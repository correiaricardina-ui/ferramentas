const fs = require("fs");
const F = require("./pecas");
const { COR } = F;

const LOGO = fs.readFileSync("logotipo.png");
const NOME = "Ponte casa–escola";
const AMEIXA = "8E3B6B";

/* Uma página. Um professor que recebe quatro páginas devolve-as em branco, e o
   primeiro contacto com ele decide se vai marcar o cartão durante três meses. */
const corpo = [
  F.cabecalho(NOME, "Para o professor · uma página", LOGO),
  F.risco(AMEIXA),

  F.p("Obrigada por aceitar. Ocupa-lhe cerca de dez segundos por dia.",
    { tam: 21, cor: COR.sec, depois: 120 }),

  F.rotulo("O que é"),
  F.p("Um cartão diário de comportamento. Combinámos em consulta duas ou três coisas — não todas — " +
    "escritas na forma positiva. Marca-se ao fim do dia e envia-se uma mensagem à família, que dá " +
    "nessa noite um reforço combinado.", { depois: 100 }),
  F.caixa([F.pMisto([
    { t: "É a combinação que funciona. ", bold: true },
    { t: "Sem o reforço em casa no próprio dia, o cartão passa a ser um relatório e deixa de ter " +
      "efeito. Por isso a mensagem sai hoje, e não na sexta-feira.", cor: COR.sec },
  ], { depois: 0 })], AMEIXA),

  F.rotulo("Porque é ao fim do dia, com a criança ao lado"),
  F.p("Marcar com a criança, e não sobre ela, dá-lhe informação previsível sobre o próprio " +
    "comportamento — coisa que raramente tem. Discretamente: ver as marcas faz parte, ser marcada à " +
    "frente da turma não faz.", { depois: 80 }),

  F.rotulo("O que se espera"),
  F.ponto("Abrir a ligação ao fim do dia. Sem instalação, sem conta, e sem nada guardado no seu telemóvel."),
  F.ponto("Marcar cada alvo em manhã e tarde: conseguiu · ainda não · não vi."),
  F.ponto("«Não vi» é resposta a sério — substituição, aula de apoio, criança que faltou. Não conta como falha."),
  F.ponto("Tocar numa coisa boa do dia. É o que impede a mensagem de ser só notícia má."),
  F.ponto("Enviar por onde já fala com a família; o texto fica visível antes de sair."),
  F.ponto("Num dia em que não dê, tocar em «hoje não houve cartão»: o silêncio, em casa, lê-se como notícia má."),

  F.caixa([F.pMisto([
    { t: "À sexta-feira, depois de enviar, aparecem vinte segundos sobre a semana. «Não consegui " +
      "usar» é a resposta mais útil que me pode dar. ", bold: true },
    { t: "Preciso de saber o que foi feito, não o que estava previsto. Três dias sem cartão numa " +
      "semana é problema dos adultos, e é para eu resolver.", cor: COR.sec },
  ], { depois: 0 })], COR.turquesa),

  F.rotulo("Duas coisas que talvez estranhe"),
  F.pMisto([{ t: "Não verá quantas marcas fazem o dia ganho. ", bold: true },
  { t: "É deliberado e não é desconfiança: saber o limiar leva qualquer adulto — a mim inclusive — a " +
    "arredondar para a criança ganhar, e aí as marcas deixam de dizer o que se passou.", cor: COR.sec },
  ], { depois: 80 }),
  F.pMisto([{ t: "Só lhe pergunto pela estratégia uma vez por semana. ", bold: true },
  { t: "Um registo diário transformaria o cartão numa avaliação do professor.", cor: COR.sec }],
    { depois: 80 }),
  F.pMisto([{ t: "Se preferir papel, ", bold: true },
  { t: "há uma folha com cinco tiras, uma por dia, que a criança leva na mochila. E se alguma " +
    "coisa aqui não for exequível, diga-me — mudamos o que for preciso.", cor: COR.sec }],
    { depois: 0 }),
];

F.escrever({ ficheiro: "Ponte-casa-escola-para-o-professor.docx", nome: NOME, corpo, logo: LOGO });
