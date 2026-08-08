/* =============================================================================
   Plano de estudo — Ricardina Correia, Psicologia Pediátrica
   Ferramenta do próprio jovem, 10 aos 17 anos.

   Mecanismo emprestado: prática de recuperação e prática distribuída.
   Os dados ficam no aparelho. Não há servidor, contas, nem envio automático.
   ============================================================================= */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

const CHAVE = "plano-estudo:v1";

/* logótipo embebido: nenhum pedido externo */
const LOGOTIPO = "data:image/png;base64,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";

/* ---------------------------------------------------------------- técnicas */
/* apoio: "forte" e "moderado" podem ficar ativas; "explicacao" só se lê. */

const TECNICAS = [
  {
    id: "perguntas",
    nome: "Perguntas a mim próprio",
    apoio: "forte",
    recuperacao: true,
    oque: "Em vez de leres a matéria outra vez, tapas tudo e tentas responder de cabeça. Puxar a informação de memória fixa-a muito melhor do que voltar a lê-la.",
    como: "Lê uma parte pequena. Tapa. Escreve ou diz três perguntas sobre ela e responde sem espreitar. Só depois destapa e confere o que falhou.",
    boa: "Quase tudo: ciências, história, geografia, biologia, definições.",
    naoVale: "Ainda não percebeste a matéria. Primeiro percebe-se, depois puxa-se de memória.",
    passos: [
      "Lê a parte que escolheste, uma vez, com atenção.",
      "Tapa tudo. Escreve três perguntas sobre o que leste.",
      "Responde-lhes sem espreitar. Escreve mesmo, não penses só.",
      "Destapa e confere. O que falhaste é o que vais rever.",
    ],
  },
  {
    id: "escrever",
    nome: "Escrever de memória",
    apoio: "forte",
    recuperacao: true,
    oque: "Livro fechado, escreves tudo o que te lembras. Só depois abres e completas noutra cor. O que aparece a essa cor é exatamente o que ainda não sabes.",
    como: "Fecha o caderno. Escreve num papel tudo o que te lembras do tema, em tópicos. Abre e acrescenta o que faltou, noutra cor. Guarda o papel para a revisão.",
    boa: "Matérias com muita informação seguida: história, filosofia, biologia, português.",
    naoVale: "A matéria é feita de exercícios. Aí faz-se, não se escreve.",
    passos: [
      "Fecha o caderno. Fica só com uma folha.",
      "Escreve em tópicos tudo o que te lembras deste tema.",
      "Quando parares, espera mais um pouco. Costuma vir mais.",
      "Abre o caderno e acrescenta o que faltou, noutra cor.",
    ],
  },
  {
    id: "cartoes",
    nome: "Cartões",
    apoio: "forte",
    recuperacao: true,
    oque: "Pergunta de um lado, resposta do outro. Os que falhas voltam depressa; os que acertas voltam mais tarde. É a forma mais eficiente de guardar coisas soltas.",
    como: "Um cartão, uma coisa só. Testa-te. Separa em três montes: falhei, hesitei, sabia. Repete os dois primeiros hoje e o terceiro daqui a uns dias.",
    boa: "Vocabulário de línguas, datas, fórmulas, símbolos, verbos, nomes.",
    naoVale: "O que tens de saber é explicar uma ideia. Não cabe num cartão, e fazê-lo caber faz-te decorar sem perceber.",
    passos: [
      "Passa os cartões deste pedaço, um a um.",
      "Faz três montes: falhei, hesitei, sabia.",
      "Repete o monte do «falhei» até saíres sem hesitar.",
      "Guarda o «sabia» para daqui a uns dias.",
    ],
  },
  {
    id: "exercicios",
    nome: "Exercícios sem consulta",
    apoio: "forte",
    recuperacao: true,
    oque: "Fazer exercícios com o caderno fechado, como no teste. Com o caderno aberto parece que sabes, e depois no teste não sai.",
    como: "Escolhe poucos exercícios de tipos diferentes. Fecha tudo. Faz. Corrige e anota onde te enganaste, não só que erraste.",
    boa: "Matemática, físico-química, gramática, tudo o que tenha procedimento.",
    naoVale: "Ainda não viste um exemplo resolvido. Vê primeiro um, depois fecha.",
    passos: [
      "Escolhe poucos exercícios, de tipos diferentes.",
      "Fecha o caderno e a matéria. Faz como se fosse o teste.",
      "Corrige. Em cada erro, escreve onde te enganaste, não só o certo.",
      "Repete um exercício do mesmo tipo do que falhaste.",
    ],
  },
  {
    id: "explicar",
    nome: "Explicar em voz alta",
    apoio: "moderado",
    recuperacao: true,
    oque: "Explicas a matéria como se estivesses a ensiná-la a alguém que não sabe nada do assunto. Ouves-te a tropeçar exatamente onde não percebeste.",
    como: "Fecha o caderno. Explica em voz alta, do princípio ao fim, sem saltar. Quando encravares, para: é ali que falta perceber. Vai ver só essa parte e recomeça daí.",
    boa: "Conceitos que têm de ser explicados por palavras tuas: ciências naturais, história, filosofia, economia.",
    naoVale: "A matéria é uma lista de coisas soltas. Explicar vocabulário a alguém não o fixa.",
    passos: [
      "Fecha tudo. Escolhe alguém imaginário que não sabe nada disto.",
      "Explica em voz alta, do princípio ao fim, sem saltar.",
      "Onde encravares, para. É aí que falta perceber.",
      "Vê só essa parte e recomeça a explicação daí.",
    ],
  },
  {
    id: "porque",
    nome: "Perguntar porquê",
    apoio: "moderado",
    recuperacao: false,
    oque: "A cada facto, perguntas porque é que é assim e não de outra maneira. Ligar as coisas umas às outras torna-as muito mais difíceis de esquecer do que decorá-las à parte.",
    como: "Lê uma frase da matéria. Pergunta «porquê?» e responde com o que já sabes. Se não conseguires responder, é sinal de que decoraste sem perceber.",
    boa: "Matérias com causas e consequências: história, geografia, biologia, ciências.",
    naoVale: "A resposta é simplesmente convenção. Um verbo irregular é irregular, e não há porquê.",
    passos: [
      "Lê uma frase da matéria.",
      "Pergunta a ti próprio: porque é que isto é assim?",
      "Responde com o que já sabes, sem ir ver.",
      "Se não conseguires responder, marca essa frase. Decoraste sem perceber.",
    ],
  },
  {
    id: "misturar",
    nome: "Misturar tipos de exercício",
    apoio: "moderado",
    recuperacao: true,
    oque: "Em vez de fazeres vinte exercícios iguais seguidos, misturas tipos diferentes. Faz parecer que estás pior do que estavas — e é isso que te prepara para o teste, onde os exercícios também vêm misturados.",
    como: "Junta exercícios de três matérias diferentes. Baralha-os. Antes de resolver cada um, decide primeiro que tipo é e que método pede.",
    boa: "Matemática e físico-química, sobretudo quando confundes métodos parecidos.",
    naoVale: "Acabaste de aprender o método e ainda não o fizeste bem uma vez. Primeiro dominas um, depois misturas.",
    passos: [
      "Junta exercícios de três partes diferentes da matéria.",
      "Baralha-os, para não saberes qual vem a seguir.",
      "Antes de resolver cada um, diz que tipo é e que método pede.",
      "Só depois resolve.",
    ],
  },
  {
    id: "esquema",
    nome: "Esquema desenhado de memória",
    apoio: "moderado",
    recuperacao: true,
    oque: "Desenhas o esquema da matéria sem olhar: caixas, setas, o que leva a quê. Vale porque é feito de memória — copiado do livro é só cópia bonita.",
    como: "Fecha tudo. Desenha o que te lembras e liga com setas, escrevendo em cima das setas o que as liga. Abre e corrige.",
    boa: "Processos e sistemas: ciclos da natureza, aparelhos do corpo, cronologias, causas de acontecimentos.",
    naoVale: "Estás a copiar em vez de puxar da memória. Se estás a olhar para o livro, não é esta técnica.",
    passos: [
      "Fecha tudo. Uma folha grande, ao alto.",
      "Desenha as caixas do que te lembras deste tema.",
      "Liga-as com setas e escreve em cima de cada seta o que as liga.",
      "Abre o caderno e corrige noutra cor.",
    ],
  },
  {
    id: "reler",
    nome: "Reler",
    apoio: "explicacao",
    parece: "À segunda leitura tudo parece familiar, e o cérebro confunde familiar com sabido. É a razão número um para se sair de um teste surpreendido.",
    rende: "Ler uma vez com atenção e depois testares-te. A releitura repetida é das formas de estudo com menos retorno pelo tempo que ocupa.",
  },
  {
    id: "sublinhar",
    nome: "Sublinhar",
    apoio: "explicacao",
    parece: "Dá sensação de trabalho feito e deixa a página com bom aspeto. Mas o esforço está em escolher a cor, não em perceber.",
    rende: "Sublinha pouco, e depois tapa o sublinhado e tenta dizer o que estava lá.",
  },
  {
    id: "copiar",
    nome: "Copiar apontamentos",
    apoio: "explicacao",
    parece: "Demora muito tempo, e tempo parece esforço. Copiar passa pela mão sem passar pela cabeça.",
    rende: "Escrever de memória em vez de copiar. Se os apontamentos estão ilegíveis, refaz uma vez e passa logo a testar-te.",
  },
  {
    id: "resumir",
    nome: "Resumir com o livro aberto",
    apoio: "explicacao",
    parece: "O resumo fica feito e dá para estudar depois. Mas com o livro aberto estás a escolher frases, não a aprendê-las.",
    rende: "O mesmo resumo com o livro fechado. É a técnica «escrever de memória», e a diferença entre as duas é enorme.",
  },
  {
    id: "vespera",
    nome: "Deixar tudo para a véspera",
    apoio: "explicacao",
    parece: "Às vezes resulta: dá para ter nota no dia seguinte. Uma semana depois já não lá está — e a matéria do próximo período assenta nesta.",
    rende: "O mesmo tempo total repartido por vários dias. Não é estudar mais; é estudar o mesmo, espalhado.",
  },
];

const porId = (id) => TECNICAS.find((t) => t.id === id);
const ATIVAVEIS = TECNICAS.filter((t) => t.apoio !== "explicacao");

/* ------------------------------------------------------------- obstáculos */

const OBSTACULOS = [
  { id: "arrancar", grupo: "Antes de começar", rotulo: "Arrancar — deixo sempre para o último dia" },
  { id: "sozinho", grupo: "Antes de começar", rotulo: "Estudar sem ninguém ao lado" },
  { id: "saber", grupo: "Antes de começar", rotulo: "Saber o que tenho de estudar" },
  { id: "concentrar", grupo: "Enquanto estudo", rotulo: "Manter-me concentrado até ao fim" },
  { id: "guardar", grupo: "Enquanto estudo", rotulo: "Guardar a matéria — estudo e depois esqueço" },
  { id: "render", grupo: "Enquanto estudo", rotulo: "Render — demoro imenso e faço pouco" },
  { id: "perceber", grupo: "Enquanto estudo", rotulo: "Perceber o que leio" },
  { id: "sabida", grupo: "Enquanto estudo", rotulo: "Dar a matéria por sabida — nunca acho que chega" },
  { id: "lembrar", grupo: "No teste", rotulo: "Lembrar-me do que estudei — na aula parecia que sabia" },
  { id: "calma", grupo: "No teste", rotulo: "Manter a cabeça calma — dá-me branca" },
];

const FORA = [
  { id: "apetece", rotulo: "Não me apetece nada, nem isto nem outras coisas" },
  { id: "cansado", rotulo: "Ando sempre cansado" },
  { id: "nenhuma", rotulo: "Nenhuma" },
];

/* Frases devolvidas ao jovem. Descrevem, não nomeiam problemáticas: o Resumo é
   sempre lido por ele antes de sair da app, e ninguém deve receber uma etiqueta
   clínica pelo telemóvel. A leitura clínica é da consulta. */
const NOTA_JOVEM = {
  calma: "Ficar em branco no teste não se resolve estudando mais — trabalha-se de outra maneira. Este plano não vai mudar por causa disso, mas vale mesmo a pena falares nisso na consulta.",
  render: "Demorar muito e render pouco pode não ser falta de método. Vale a pena falares nisso na consulta.",
  perceber: "Custar a perceber o que lês pode não ser falta de método. Vale a pena falares nisso na consulta.",
  sozinho: "Precisar de alguém ao lado para estudar é comum e trabalha-se aos poucos. Vale a pena falares nisso na consulta.",
  apetece: "Isso é importante e não é coisa de método de estudo. Vale mesmo a pena falares nisso na consulta.",
  cansado: "Isso é importante e não é coisa de método de estudo. Vale mesmo a pena falares nisso na consulta.",
};

/* ------------------------------------------------------- tipos de matéria */

const TIPOS = [
  { id: "factos", rotulo: "Factos e vocabulário", sugere: ["cartoes", "escrever", "perguntas"] },
  { id: "procedimentos", rotulo: "Procedimentos e exercícios", sugere: ["exercicios", "misturar", "perguntas"] },
  { id: "conceitos", rotulo: "Conceitos para explicar", sugere: ["explicar", "porque", "esquema"] },
  { id: "lingua", rotulo: "Língua estrangeira", sugere: ["cartoes", "exercicios", "explicar"] },
];

/* ------------------------------------------------------------------ datas */

const NOMES_DIAS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
const CURTO_DIAS = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function daISO(iso) { const [a, m, d] = iso.split("-").map(Number); return new Date(a, m - 1, d); }
function paraISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function somaDias(iso, n) { const d = daISO(iso); d.setDate(d.getDate() + n); return paraISO(d); }
function difDias(a, b) { return Math.round((daISO(b) - daISO(a)) / 86400000); }
/* 0 = segunda … 6 = domingo */
function indiceDia(iso) { return (daISO(iso).getDay() + 6) % 7; }
function dataLonga(iso) {
  const d = daISO(iso);
  return `${NOMES_DIAS[indiceDia(iso)]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
}
function dataCurta(iso) { const d = daISO(iso); return `${d.getDate()} de ${MESES[d.getMonth()]}`; }
function minutos(hhmm) { const [h, m] = (hhmm || "0:0").split(":").map(Number); return h * 60 + (m || 0); }
function comoHoras(min) {
  if (min <= 0) return "sem tempo";
  const h = Math.floor(min / 60), m = min % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return h === 1 ? "1 hora" : `${h} horas`;
  return `${h}h${String(m).padStart(2, "0")}`;
}
const plural = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;
const id = () => Math.random().toString(36).slice(2, 9);

/* ---------------------------------------------------------- estado inicial */

const DIA_VAZIO = { chegada: "17:30", deitar: "22:00", ocupacoes: [] };

const INICIAL = {
  versao: 1,
  perfil: null,
  dias: NOMES_DIAS.map(() => ({ ...DIA_VAZIO, ocupacoes: [] })),
  reserva: 90,
  duracaoBloco: 25,
  maxDia: 60,
  diaLivre: 5,
  tecnicas: ["perguntas", "exercicios", "cartoes"],
  combinadas: ["perguntas", "exercicios", "cartoes"],
  testes: [],
  diasConfirmados: false,
};

/* ================================================== horário e distribuição */

function minutosLivres(dia, reserva) {
  const janela = minutos(dia.deitar) - minutos(dia.chegada);
  const ocupado = (dia.ocupacoes || []).reduce(
    (s, o) => s + Math.max(0, minutos(o.fim) - minutos(o.inicio)), 0);
  return Math.max(0, janela - ocupado - reserva);
}

/* Capacidade de um dia da semana, em blocos. A app nunca enche o tempo livre:
   o limite diário escolhido pelo jovem manda sempre, e o dia de folga não se
   negoceia. Num dia curto cabe um bloco pequeno — nunca meio bloco a correr. */
function capacidadeDia(e, indice) {
  if (indice === e.diaLivre) return { blocos: 0, duracao: e.duracaoBloco };
  const livre = Math.min(minutosLivres(e.dias[indice], e.reserva), e.maxDia);
  const inteiros = Math.floor(livre / e.duracaoBloco);
  if (inteiros >= 1) return { blocos: inteiros, duracao: e.duracaoBloco };
  if (livre >= 15) return { blocos: 1, duracao: Math.max(15, livre) };
  return { blocos: 0, duracao: e.duracaoBloco };
}

function temObstaculo(e, o) { return !!(e.perfil && e.perfil.obstaculos.includes(o)); }

/* Escolhe a técnica de um bloco: cruza o tipo de matéria com as ativas.
   Nas revisões e para quem assinalou «lembrar-me do que estudei», só entram
   técnicas de recuperação — nunca de leitura. */
function escolherTecnica(e, tipo, revisao, n) {
  const ativas = (e.tecnicas || []).filter((t) => porId(t));
  const t = TIPOS.find((x) => x.id === tipo);
  let pool = ativas.filter((a) => t && t.sugere.includes(a));
  if (!pool.length) pool = ativas.slice();
  if (revisao || temObstaculo(e, "lembrar")) {
    const rec = pool.filter((a) => porId(a).recuperacao);
    if (rec.length) pool = rec;
  }
  if (!pool.length) pool = ["perguntas"];
  return pool[n % pool.length];
}

/* Distribui os pedaços pelos dias até à véspera. Cada pedaço leva uma primeira
   passagem e, pelo menos, uma revisão noutro dia — quem assinalou que estuda e
   esquece leva duas. A véspera é só de revisão, nunca de matéria nova. */
function gerarBlocos(e, teste) {
  const inicio = hojeISO();
  const fim = somaDias(teste.data, -1);
  const slots = [];
  if (difDias(inicio, fim) >= 0) {
    for (let d = inicio; difDias(d, fim) >= 0; d = somaDias(d, 1)) {
      const cap = capacidadeDia(e, indiceDia(d));
      for (let i = 0; i < cap.blocos; i++) slots.push({ dia: d, duracao: cap.duracao, livre: true });
    }
  }
  const ultimoDia = slots.length ? slots[slots.length - 1].dia : null;
  const blocos = [];
  const nRevisoes = temObstaculo(e, "guardar") ? 2 : 1;
  let n = 0;

  teste.pedacos.forEach((p) => {
    const s = slots.find((x) => x.livre && x.dia !== ultimoDia) ||
              slots.find((x) => x.livre && teste.pedacos.length === 1);
    const b = {
      id: id(), pedaco: p.id, tipo: "primeira", tecnica: escolherTecnica(e, teste.tipo, false, n++),
      dia: s ? s.dia : null, duracao: s ? s.duracao : e.duracaoBloco,
      estado: s ? "aberto" : "fora", adiado: 0, duvida: "", partilhar: false, confere: null,
    };
    if (s) s.livre = false;
    blocos.push(b);
  });

  teste.pedacos.forEach((p) => {
    const prim = blocos.find((b) => b.pedaco === p.id && b.tipo === "primeira");
    for (let r = 0; r < nRevisoes; r++) {
      const minimo = prim && prim.dia ? somaDias(prim.dia, 2 + r * 2) : inicio;
      const s = slots.find((x) => x.livre && difDias(minimo, x.dia) >= 0) ||
                slots.find((x) => x.livre && prim && prim.dia && difDias(prim.dia, x.dia) >= 1) ||
                slots.find((x) => x.livre);
      const b = {
        id: id(), pedaco: p.id, tipo: "revisao", tecnica: escolherTecnica(e, teste.tipo, true, n++),
        dia: s ? s.dia : null, duracao: s ? s.duracao : e.duracaoBloco,
        estado: s ? "aberto" : "fora", adiado: 0, duvida: "", partilhar: false, confere: null,
      };
      if (s) s.livre = false;
      blocos.push(b);
    }
  });

  blocos.sort((a, b) => (a.dia || "9").localeCompare(b.dia || "9"));
  return blocos;
}

/* Adiar não é falhar: o bloco procura o próximo dia com espaço. Quando já não
   há dia nenhum antes do teste, a app di-lo — e não conta dias falhados. */
function adiarBloco(e, teste, blocoId) {
  const b = teste.blocos.find((x) => x.id === blocoId);
  if (!b) return teste;
  const fim = somaDias(teste.data, -1);
  let alvo = null;
  for (let d = somaDias(b.dia || hojeISO(), 1); difDias(d, fim) >= 0; d = somaDias(d, 1)) {
    const cap = capacidadeDia(e, indiceDia(d));
    const ocupados = teste.blocos.filter((x) => x.dia === d && x.estado !== "fora" && x.id !== b.id).length;
    if (ocupados < cap.blocos) { alvo = d; break; }
  }
  const blocos = teste.blocos.map((x) => x.id !== b.id ? x
    : alvo ? { ...x, dia: alvo, adiado: x.adiado + 1 }
           : { ...x, estado: "fora", adiado: x.adiado + 1 });
  return { ...teste, blocos };
}

function contas(teste) {
  const bs = teste.blocos || [];
  const feitos = bs.filter((b) => b.estado === "feito" || b.estado === "sabido").length;
  const fora = bs.filter((b) => b.estado === "fora").length;
  const abertos = bs.filter((b) => b.estado === "aberto").length;
  return { total: bs.length, feitos, fora, abertos };
}

function blocosDoDia(teste, dia) {
  return (teste.blocos || []).filter((b) => b.dia === dia && b.estado === "aberto");
}

/* ------------------------------------------------------------- componentes */

function Logo({ tamanho = 34 }) {
  return <img src={LOGOTIPO} alt="" width={tamanho} height={Math.round(tamanho * 141 / 176)}
    style={{ objectFit: "contain" }} />;
}

function Cabecalho({ titulo, aoVoltar, acao }) {
  return (
    <div className="sticky top-0 z-20 bg-fundo/95 backdrop-blur border-b border-contorno">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
        {aoVoltar ? (
          <button onClick={aoVoltar} className="text-sec text-sm transicao hover:text-texto shrink-0"
            aria-label="Voltar">← Voltar</button>
        ) : <Logo tamanho={30} />}
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{titulo}</div>
        </div>
        {acao}
      </div>
    </div>
  );
}

function Rodape() {
  return (
    <div className="max-w-2xl mx-auto px-4 pt-10 pb-8 flex items-center gap-3 justify-center opacity-90">
      <Logo tamanho={30} />
      <div className="text-[11px] leading-tight" style={{ color: "#9FB6D0" }}>
        Ricardina Correia<br />Psicologia Pediátrica
      </div>
    </div>
  );
}

function Titulo({ children }) {
  return <div className="uppercase text-[11px] font-semibold mb-2 mt-6"
    style={{ letterSpacing: "0.18em", color: "#9FB6D0" }}>{children}</div>;
}

function Cartao({ children, className = "" }) {
  return <div className={`bg-sup rounded-2xl border border-contorno p-4 ${className}`}>{children}</div>;
}

function Botao({ children, onClick, tipo = "principal", disabled, className = "" }) {
  const base = "rounded-xl px-4 py-3 font-medium transicao text-center w-full disabled:opacity-40";
  const cores = {
    principal: "bg-roxo text-white active:scale-[0.99]",
    suave: "bg-sup border border-contorno text-texto active:scale-[0.99]",
    texto: "text-sec py-2",
  };
  return <button onClick={onClick} disabled={disabled} className={`${base} ${cores[tipo]} ${className}`}>{children}</button>;
}

function Escolha({ ativo, onClick, children, sub }) {
  return (
    <button onClick={onClick}
      className={`w-full text-left rounded-xl border p-3 mb-2 transicao ${
        ativo ? "border-roxo bg-roxo/5" : "border-contorno bg-sup"}`}>
      <div className="flex gap-3 items-start">
        <div className={`mt-0.5 w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center ${
          ativo ? "border-roxo bg-roxo" : "border-contorno"}`}>
          {ativo && <div className="w-2 h-2 bg-white rounded-sm" />}
        </div>
        <div className="min-w-0">
          <div className="text-[15px] leading-snug">{children}</div>
          {sub && <div className="text-[13px] text-sec mt-1 leading-snug">{sub}</div>}
        </div>
      </div>
    </button>
  );
}

function Campo({ etiqueta, valor, aoMudar, tipo = "text", placeholder, className = "" }) {
  return (
    <label className={`block ${className}`}>
      {etiqueta && <div className="text-[13px] text-sec mb-1">{etiqueta}</div>}
      <input type={tipo} value={valor} placeholder={placeholder}
        onChange={(ev) => aoMudar(ev.target.value)}
        className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] outline-none focus:border-roxo transicao" />
    </label>
  );
}

/* ------------------------------------------------------------- partilhar */

async function partilhar(texto, titulo) {
  try {
    if (navigator.share) { await navigator.share({ title: titulo, text: texto }); return "partilhado"; }
  } catch (e) { return "cancelado"; }
  try {
    if (navigator.clipboard) { await navigator.clipboard.writeText(texto); return "copiado"; }
  } catch (e) { /* segue */ }
  return "nada";
}

function textoPerfil(e) {
  const p = e.perfil;
  if (!p) return "";
  const obs = p.obstaculos.map((o) => (OBSTACULOS.find((x) => x.id === o) || {}).rotulo).filter(Boolean);
  const fora = p.fora.filter((f) => f !== "nenhuma")
    .map((o) => (FORA.find((x) => x.id === o) || {}).rotulo).filter(Boolean);
  let t = `Plano de estudo — perfil de ${dataLonga(p.feitoEm)}\n\n`;
  t += obs.length ? `O que mais me custa quando estudo: ${obs.join("; ")}.\n`
                  : "Não assinalei nada do que mais me custa quando estudo.\n";
  if (fora.length) t += `Fora do estudo: ${fora.join("; ")}.\n`;
  t += `\nEste texto foi escrito pela aplicação Plano de estudo e partilhado por quem a usa.\nRicardina Correia — Psicologia Pediátrica`;
  return t;
}

/* ------------------------------------------------------------------- quiz */

function Quiz({ estado, guardar, aoTerminar }) {
  const [passo, setPasso] = useState(0);
  const [obs, setObs] = useState([]);
  const [fora, setFora] = useState([]);

  const alternar = (lista, set, v, max) => {
    if (lista.includes(v)) set(lista.filter((x) => x !== v));
    else if (lista.length < max) set([...lista, v]);
  };

  const grupos = ["Antes de começar", "Enquanto estudo", "No teste"];

  if (passo === 0) return (
    <div>
      <Cabecalho titulo="O teu plano de estudo" />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <div className="text-center py-4"><Logo tamanho={70} /></div>
        <h1 className="text-xl font-semibold mb-2">O que é que te custa mais quando estudas?</h1>
        <p className="text-sec text-[15px] mb-5">Escolhe até duas. Isto serve para a aplicação te propor
          um plano que faça sentido para ti — e podes mudar sempre que quiseres.</p>
        {grupos.map((g) => (
          <div key={g}>
            <Titulo>{g}</Titulo>
            {OBSTACULOS.filter((o) => o.grupo === g).map((o) => (
              <Escolha key={o.id} ativo={obs.includes(o.id)}
                onClick={() => alternar(obs, setObs, o.id, 2)}>{o.rotulo}</Escolha>
            ))}
          </div>
        ))}
        <div className="mt-6"><Botao onClick={() => setPasso(1)}>Continuar</Botao></div>
        <Rodape />
      </div>
    </div>
  );

  return (
    <div>
      <Cabecalho titulo="O teu plano de estudo" aoVoltar={() => setPasso(0)} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <h1 className="text-xl font-semibold mb-2">E, fora do estudo, alguma destas?</h1>
        <p className="text-sec text-[15px] mb-5">Não muda nada no teu plano. Fica aqui só para não se perder.</p>
        {FORA.map((f) => (
          <Escolha key={f.id} ativo={fora.includes(f.id)}
            onClick={() => {
              if (f.id === "nenhuma") setFora(fora.includes("nenhuma") ? [] : ["nenhuma"]);
              else alternar(fora.filter((x) => x !== "nenhuma"), setFora, f.id, 2);
            }}>{f.rotulo}</Escolha>
        ))}
        <div className="mt-6">
          <Botao onClick={() => {
            const perfil = { obstaculos: obs, fora, feitoEm: hojeISO(), partilhado: false, adiado: false };
            const novo = { ...estado, perfil };
            if (obs.includes("arrancar") || obs.includes("concentrar")) novo.duracaoBloco = 15;
            if (obs.includes("sabida")) novo.maxDia = 45;
            guardar(novo);
            aoTerminar();
          }}>Ver o meu perfil</Botao>
        </div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------ ecrã do perfil, antes do plano */

function EcraPerfil({ estado, guardar, aoAvancar, aoRefazer }) {
  const [aviso, setAviso] = useState("");
  const p = estado.perfil;
  const notas = [...p.obstaculos, ...p.fora].map((k) => NOTA_JOVEM[k]).filter(Boolean);
  const rot = (id) => (OBSTACULOS.find((x) => x.id === id) || FORA.find((x) => x.id === id) || {}).rotulo;

  return (
    <div>
      <Cabecalho titulo="O teu perfil de estudo" />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Cartao>
          <Titulo>O que te custa mais</Titulo>
          {p.obstaculos.length
            ? p.obstaculos.map((o) => <div key={o} className="text-[15px] mb-1">· {rot(o)}</div>)
            : <div className="text-sec text-[15px]">Não assinalaste nada.</div>}
          {p.fora.filter((f) => f !== "nenhuma").length > 0 && (
            <div className="mt-3">
              <Titulo>Fora do estudo</Titulo>
              {p.fora.filter((f) => f !== "nenhuma").map((o) => (
                <div key={o} className="text-[15px] mb-1">· {rot(o)}</div>))}
            </div>
          )}
        </Cartao>

        {notas.map((n, i) => (
          <div key={i} className="mt-3 rounded-2xl border border-contorno bg-sup2 p-4 text-[14px] leading-snug">{n}</div>
        ))}

        <div className="mt-5 rounded-2xl border border-contorno bg-sup p-4">
          <div className="text-[15px] leading-snug mb-3">
            Este perfil foi feito para ser falado na consulta. Partilha-o com a tua psicóloga antes
            de começares — é a partir daqui que se combina o resto.
          </div>
          <Botao onClick={async () => {
            const r = await partilhar(textoPerfil(estado), "Plano de estudo — perfil");
            guardar({ ...estado, perfil: { ...p, partilhado: true } });
            setAviso(r === "copiado" ? "Texto copiado. Cola-o onde quiseres enviar." : "");
            aoAvancar();
          }}>Partilhar o meu perfil</Botao>
          {aviso && <div className="text-[13px] text-sec mt-2">{aviso}</div>}
          <div className="mt-2">
            <Botao tipo="texto" onClick={() => {
              guardar({ ...estado, perfil: { ...p, adiado: true } });
              aoAvancar();
            }}>Agora não</Botao>
          </div>
          <div className="text-[12px] text-sec mt-1 text-center">
            A aplicação não envia nada sozinha. És tu que escolhes para onde vai.
          </div>
        </div>

        <div className="mt-4"><Botao tipo="suave" onClick={aoRefazer}>Responder outra vez</Botao></div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- os meus dias */

function EcraDias({ estado, guardar, aoVoltar, primeiraVez }) {
  const e = estado;
  const mudarDia = (i, campo, v) => {
    const dias = e.dias.map((d, k) => k === i ? { ...d, [campo]: v } : d);
    guardar({ ...e, dias });
  };
  const juntarOcupacao = (i) => {
    const dias = e.dias.map((d, k) => k === i
      ? { ...d, ocupacoes: [...d.ocupacoes, { id: id(), nome: "", inicio: "18:00", fim: "19:00" }] } : d);
    guardar({ ...e, dias });
  };
  const mudarOcupacao = (i, oid, campo, v) => {
    const dias = e.dias.map((d, k) => k === i
      ? { ...d, ocupacoes: d.ocupacoes.map((o) => o.id === oid ? { ...o, [campo]: v } : o) } : d);
    guardar({ ...e, dias });
  };
  const tirarOcupacao = (i, oid) => {
    const dias = e.dias.map((d, k) => k === i
      ? { ...d, ocupacoes: d.ocupacoes.filter((o) => o.id !== oid) } : d);
    guardar({ ...e, dias });
  };

  return (
    <div>
      <Cabecalho titulo="Os meus dias" aoVoltar={primeiraVez ? null : aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <p className="text-sec text-[15px] mb-4">
          Os dias não são todos iguais, e um plano que finge que são não se cumpre. Diz a que horas
          chegas a casa e o que já está ocupado — a aplicação faz as contas e nunca te propõe mais do
          que aquilo que cabe.
        </p>

        {e.dias.map((d, i) => {
          const livre = minutosLivres(d, e.reserva);
          const folga = i === e.diaLivre;
          return (
            <Cartao key={i} className="mb-3">
              <div className="flex items-baseline justify-between mb-3">
                <div className="font-semibold capitalize">{NOMES_DIAS[i]}</div>
                <div className={`text-[13px] ${folga ? "text-turquesa" : "text-sec"}`}>
                  {folga ? "dia de folga" : `sobra ${comoHoras(Math.min(livre, e.maxDia))}`}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Campo etiqueta="Chego a casa às" tipo="time" valor={d.chegada}
                  aoMudar={(v) => mudarDia(i, "chegada", v)} />
                <Campo etiqueta="Deito-me por volta das" tipo="time" valor={d.deitar}
                  aoMudar={(v) => mudarDia(i, "deitar", v)} />
              </div>
              {d.ocupacoes.map((o) => (
                <div key={o.id} className="mt-3 rounded-xl bg-sup2 p-3">
                  <Campo etiqueta="Já está ocupado com" valor={o.nome} placeholder="explicação, treino, música…"
                    aoMudar={(v) => mudarOcupacao(i, o.id, "nome", v)} />
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <Campo etiqueta="Das" tipo="time" valor={o.inicio}
                      aoMudar={(v) => mudarOcupacao(i, o.id, "inicio", v)} />
                    <Campo etiqueta="Às" tipo="time" valor={o.fim}
                      aoMudar={(v) => mudarOcupacao(i, o.id, "fim", v)} />
                  </div>
                  <button className="text-[13px] text-sec mt-2"
                    onClick={() => tirarOcupacao(i, o.id)}>Tirar</button>
                </div>
              ))}
              <button className="text-[14px] text-roxo mt-3"
                onClick={() => juntarOcupacao(i)}>+ Juntar atividade</button>
            </Cartao>
          );
        })}

        <Titulo>As minhas regras</Titulo>
        <Cartao>
          <div className="text-[13px] text-sec mb-1">Dia de folga — nunca há estudo neste dia</div>
          <div className="flex flex-wrap gap-2 mb-4">
            {CURTO_DIAS.map((c, i) => (
              <button key={i} onClick={() => guardar({ ...e, diaLivre: i })}
                className={`px-3 py-2 rounded-xl border text-[14px] transicao ${
                  e.diaLivre === i ? "border-roxo bg-roxo/5 text-roxo" : "border-contorno bg-sup"}`}>{c}</button>
            ))}
          </div>

          <div className="text-[13px] text-sec mb-1">Blocos de</div>
          <div className="flex gap-2 mb-4">
            {[15, 25, 40].map((m) => (
              <button key={m} onClick={() => guardar({ ...e, duracaoBloco: m })}
                className={`px-3 py-2 rounded-xl border text-[14px] transicao ${
                  e.duracaoBloco === m ? "border-roxo bg-roxo/5 text-roxo" : "border-contorno bg-sup"}`}>{m} min</button>
            ))}
          </div>

          <div className="text-[13px] text-sec mb-1">No máximo, por dia</div>
          <div className="flex flex-wrap gap-2 mb-4">
            {[30, 45, 60, 90].map((m) => (
              <button key={m} onClick={() => guardar({ ...e, maxDia: m })}
                className={`px-3 py-2 rounded-xl border text-[14px] transicao ${
                  e.maxDia === m ? "border-roxo bg-roxo/5 text-roxo" : "border-contorno bg-sup"}`}>{comoHoras(m)}</button>
            ))}
          </div>

          <div className="text-[13px] text-sec mb-1">Guardar todos os dias para jantar, banho e descansar</div>
          <div className="flex flex-wrap gap-2">
            {[60, 90, 120].map((m) => (
              <button key={m} onClick={() => guardar({ ...e, reserva: m })}
                className={`px-3 py-2 rounded-xl border text-[14px] transicao ${
                  e.reserva === m ? "border-roxo bg-roxo/5 text-roxo" : "border-contorno bg-sup"}`}>{comoHoras(m)}</button>
            ))}
          </div>
        </Cartao>

        <div className="mt-5">
          <Botao onClick={() => { guardar({ ...e, diasConfirmados: true }); aoVoltar(); }}>
            {primeiraVez ? "Está assim" : "Guardar"}
          </Botao>
        </div>
        <p className="text-[12px] text-sec mt-3 text-center">
          Mudar o horário só muda os dias que ainda não chegaram. O que já passou fica como estava.
        </p>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ marcar teste */

function NovoTeste({ estado, aoGuardar, aoVoltar }) {
  const [disciplina, setDisciplina] = useState("");
  const [data, setData] = useState(somaDias(hojeISO(), 7));
  const [tipo, setTipo] = useState("factos");
  const [pedacos, setPedacos] = useState([{ id: id(), nome: "" }]);
  const validos = pedacos.filter((p) => p.nome.trim());
  const dias = difDias(hojeISO(), data);

  return (
    <div>
      <Cabecalho titulo="Marcar um teste" aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Campo etiqueta="Disciplina" valor={disciplina} aoMudar={setDisciplina}
          placeholder="Ciências Naturais" className="mb-4" />
        <Campo etiqueta="Data do teste" tipo="date" valor={data} aoMudar={setData} className="mb-1" />
        <div className="text-[13px] text-sec mb-4">
          {dias < 0 ? "Essa data já passou." : dias === 0 ? "É hoje." : `Faltam ${plural(dias, "dia", "dias")}.`}
        </div>

        <Titulo>Que tipo de matéria é esta?</Titulo>
        {TIPOS.map((t) => (
          <Escolha key={t.id} ativo={tipo === t.id} onClick={() => setTipo(t.id)}>{t.rotulo}</Escolha>
        ))}

        <Titulo>A matéria, aos pedaços</Titulo>
        <p className="text-sec text-[14px] mb-3">
          Parte a matéria em bocados pequenos, como os terias de estudar num bocadinho de cada vez.
          Um capítulo, uns verbos, um tipo de exercício.
        </p>
        {pedacos.map((p, i) => (
          <div key={p.id} className="flex gap-2 mb-2 items-center">
            <div className="w-6 text-sec text-[14px] shrink-0">{i + 1}.</div>
            <input value={p.nome} placeholder="capítulo 3, verbos irregulares…"
              onChange={(ev) => setPedacos(pedacos.map((x) => x.id === p.id ? { ...x, nome: ev.target.value } : x))}
              className="flex-1 rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] outline-none focus:border-roxo transicao" />
            {pedacos.length > 1 && (
              <button className="text-sec px-2" aria-label="Tirar"
                onClick={() => setPedacos(pedacos.filter((x) => x.id !== p.id))}>×</button>
            )}
          </div>
        ))}
        <button className="text-[14px] text-roxo mt-1"
          onClick={() => setPedacos([...pedacos, { id: id(), nome: "" }])}>+ Juntar pedaço</button>

        <div className="mt-6">
          <Botao disabled={!disciplina.trim() || !validos.length || dias < 0}
            onClick={() => aoGuardar({
              id: id(), disciplina: disciplina.trim(), data, tipo,
              pedacos: validos.map((p) => ({ id: p.id, nome: p.nome.trim(), sabido: false })),
              criadoEm: hojeISO(), aceite: false, blocos: [],
            })}>Ver o plano</Botao>
        </div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ o plano */

function EcraPlano({ estado, teste, aoAceitar, aoVoltar }) {
  const [t, setT] = useState(() => ({ ...teste, blocos: gerarBlocos(estado, teste) }));
  const nome = (pid) => (t.pedacos.find((p) => p.id === pid) || {}).nome;
  const dias = [...new Set(t.blocos.filter((b) => b.dia).map((b) => b.dia))].sort();
  const fora = t.blocos.filter((b) => b.estado === "fora");
  const antecedencia = difDias(hojeISO(), t.data);

  return (
    <div>
      <Cabecalho titulo={`${t.disciplina}`} aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Cartao className="mb-4">
          <div className="text-[15px] leading-snug">
            Teste a {dataCurta(t.data)}, daqui a {plural(antecedencia, "dia", "dias")}.
            Cada pedaço da matéria aparece duas vezes: uma para estudar e outra, noutro dia, para
            rever. A véspera é só de revisão.
          </div>
        </Cartao>

        {fora.length > 0 && (
          <div className="mb-4 rounded-2xl border border-laranja/40 bg-laranja/5 p-4 text-[14px] leading-snug">
            Com os dias que tens até ao teste, {plural(fora.length, "bloco não cabe", "blocos não cabem")}.
            Não é nada de grave — quer dizer que a matéria é muita para o tempo que sobra. Podes tirar
            pedaços, dar mais tempo por dia nos «Meus dias», ou ficar assim e estudar o que couber.
          </div>
        )}

        {dias.map((d) => (
          <div key={d}>
            <Titulo>{dataLonga(d)}</Titulo>
            {t.blocos.filter((b) => b.dia === d).map((b) => (
              <Cartao key={b.id} className="mb-2">
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <div className="text-[15px] font-medium truncate">{nome(b.pedaco)}</div>
                    <div className="text-[13px] text-sec mt-0.5">
                      {b.tipo === "revisao" ? "Rever" : "Estudar"} · {porId(b.tecnica).nome} · {b.duracao} min
                    </div>
                  </div>
                  <button className="text-[13px] text-sec shrink-0"
                    onClick={() => setT(adiarBloco(estado, t, b.id))}>mais tarde</button>
                </div>
              </Cartao>
            ))}
          </div>
        ))}

        {!dias.length && (
          <div className="rounded-2xl border border-contorno bg-sup2 p-4 text-[14px] leading-snug">
            Não sobra tempo nenhum antes deste teste, com os dias que estão nos «Meus dias». Vê se o
            horário está certo, ou marca o teste com mais antecedência da próxima vez.
          </div>
        )}

        <div className="mt-6"><Botao onClick={() => aoAceitar({ ...t, aceite: true })}>Começar assim</Botao></div>
        <div className="mt-2"><Botao tipo="texto" onClick={aoVoltar}>Mudar alguma coisa</Botao></div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------- detalhe do teste */

function EcraTeste({ estado, teste, guardarTeste, aoVoltar, aoAbrirBloco }) {
  const t = teste;
  const c = contas(t);
  const hoje = hojeISO();
  const nome = (pid) => (t.pedacos.find((p) => p.id === pid) || {}).nome;
  const dias = [...new Set(t.blocos.filter((b) => b.dia && b.estado !== "fora").map((b) => b.dia))].sort();
  const faltam = difDias(hoje, t.data);

  return (
    <div>
      <Cabecalho titulo={t.disciplina} aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Cartao className="mb-4">
          <div className="text-[15px]">
            {faltam > 0 ? `Faltam ${plural(faltam, "dia", "dias")}` : faltam === 0 ? "O teste é hoje" : "Já foi"}
            {" · "}{dataCurta(t.data)}
          </div>
          <div className="text-[13px] text-sec mt-1">
            {c.feitos} de {plural(c.total, "bloco feito", "blocos feitos")}
            {c.fora > 0 && ` · ${plural(c.fora, "bloco não coube", "blocos não couberam")}`}
          </div>
        </Cartao>

        {dias.map((d) => {
          const eHoje = d === hoje;
          const passado = difDias(d, hoje) > 0;
          return (
            <div key={d}>
              <Titulo>{eHoje ? "hoje" : dataLonga(d)}</Titulo>
              {t.blocos.filter((b) => b.dia === d && b.estado !== "fora").map((b) => {
                const fechado = b.estado !== "aberto";
                return (
                  <button key={b.id} disabled={fechado || !eHoje && !passado}
                    onClick={() => aoAbrirBloco(b.id)}
                    className={`w-full text-left mb-2 rounded-2xl border p-4 transicao ${
                      fechado ? "border-contorno bg-sup2 opacity-70"
                        : eHoje ? "border-roxo bg-sup" : "border-contorno bg-sup"}`}>
                    <div className="flex justify-between items-start gap-3">
                      <div className="min-w-0">
                        <div className="text-[15px] font-medium truncate">{nome(b.pedaco)}</div>
                        <div className="text-[13px] text-sec mt-0.5">
                          {b.tipo === "revisao" ? "Rever" : "Estudar"} · {porId(b.tecnica).nome} · {b.duracao} min
                        </div>
                      </div>
                      <div className="text-[13px] shrink-0" style={{ color: fechado ? "#12A594" : "#9FB6D0" }}>
                        {b.estado === "feito" ? "feito" : b.estado === "sabido" ? "já sabia" : eHoje ? "abrir" : ""}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })}

        <div className="mt-6">
          <Botao tipo="suave" onClick={() => guardarTeste({ ...t, pausado: !t.pausado })}>
            {t.pausado ? "Voltar a pôr na lista" : "Pôr este teste de lado"}
          </Botao>
          <div className="text-[12px] text-sec mt-2 text-center">
            Pôr de lado não apaga nada: continua tudo guardado e aparece no Resumo.
          </div>
        </div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ bloco */

function EcraBloco({ estado, teste, blocoId, guardarTeste, aoVoltar }) {
  const b = teste.blocos.find((x) => x.id === blocoId);
  const pedaco = teste.pedacos.find((p) => p.id === b.pedaco);
  const tec = porId(b.tecnica);
  const [fase, setFase] = useState("preparar");
  const [duvida, setDuvida] = useState("");
  const [partilhar, setPartilhar] = useState(false);
  const [confere, setConfere] = useState(null);
  const [resta, setResta] = useState(b.duracao * 60);
  const [aCorrer, setACorrer] = useState(false);
  const tick = useRef(null);

  useEffect(() => {
    if (!aCorrer) return;
    tick.current = setInterval(() => setResta((r) => (r > 0 ? r - 1 : 0)), 1000);
    return () => clearInterval(tick.current);
  }, [aCorrer]);

  const fecharCom = (novoEstado) => {
    const blocos = teste.blocos.map((x) => x.id === b.id
      ? { ...x, estado: novoEstado, duvida: duvida.trim(), partilhar, confere, fechadoEm: hojeISO() } : x);
    let pedacos = teste.pedacos;
    if (novoEstado === "sabido") {
      pedacos = teste.pedacos.map((p) => p.id === b.pedaco ? { ...p, sabido: true } : p);
    }
    guardarTeste({ ...teste, blocos, pedacos });
    aoVoltar();
  };

  const mm = String(Math.floor(resta / 60)).padStart(2, "0");
  const ss = String(resta % 60).padStart(2, "0");
  const arrancar = temObstaculo(estado, "arrancar");
  const revisaoDeSabido = b.tipo === "revisao" && pedaco.sabido;

  return (
    <div>
      <Cabecalho titulo={teste.disciplina} aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <div className="text-[13px] text-sec">{b.tipo === "revisao" ? "Revisão" : "Primeira vez"}</div>
        <h1 className="text-xl font-semibold mb-1">{pedaco.nome}</h1>
        <div className="text-[15px] text-roxo mb-5">{tec.nome}</div>

        {fase === "preparar" && (
          <div className="subir">
            <Titulo>Preparar</Titulo>
            <Cartao>
              <div className="text-[15px] leading-snug">
                Tira só o que precisas. Telemóvel fora da mesa — ou aqui nesta aplicação, e mais nada.
              </div>
              {arrancar && (
                <div className="text-[14px] leading-snug mt-3 text-sec">
                  Faz só o primeiro passo. No fim decides se continuas.
                </div>
              )}
            </Cartao>
            <div className="mt-5"><Botao onClick={() => setFase("fazer")}>Começar</Botao></div>
            <div className="mt-2"><Botao tipo="texto" onClick={() => {
              guardarTeste(adiarBloco(estado, teste, b.id)); aoVoltar();
            }}>Fica para outro dia</Botao></div>
          </div>
        )}

        {fase === "fazer" && (
          <div className="subir">
            <Titulo>Fazer</Titulo>
            {tec.passos.map((p, i) => (
              <div key={i} className="flex gap-3 mb-3">
                <div className="w-6 h-6 rounded-full bg-roxo/10 text-roxo text-[13px] flex items-center justify-center shrink-0">{i + 1}</div>
                <div className="text-[15px] leading-snug">{p}</div>
              </div>
            ))}
            <Cartao className="mt-4 text-center">
              <div className="text-3xl tabular-nums font-semibold" aria-live="off">{mm}:{ss}</div>
              <button className="text-[14px] text-roxo mt-2"
                onClick={() => setACorrer(!aCorrer)}>{aCorrer ? "Parar" : "Pôr a contar"}</button>
              <div className="text-[12px] text-sec mt-1">O tempo é só para te orientares. Ninguém te avalia por ele.</div>
            </Cartao>
            <div className="mt-5"><Botao onClick={() => { setACorrer(false); setFase("fechar"); }}>Terminei</Botao></div>
            <div className="mt-2"><Botao tipo="texto" onClick={() => {
              guardarTeste(adiarBloco(estado, teste, b.id)); aoVoltar();
            }}>Fica para outro dia</Botao></div>
          </div>
        )}

        {fase === "fechar" && (
          <div className="subir">
            <Titulo>Fechar</Titulo>
            {revisaoDeSabido && (
              <Cartao className="mb-3">
                <div className="text-[15px] mb-3">Tinhas dado este pedaço por sabido. E agora?</div>
                <Escolha ativo={confere === "sabia"} onClick={() => setConfere("sabia")}>Sabia mesmo</Escolha>
                <Escolha ativo={confere === "voltou"} onClick={() => setConfere("voltou")}>Precisei de voltar à matéria</Escolha>
              </Cartao>
            )}
            <Cartao>
              <div className="text-[15px] mb-2">O que é que ficou por saber?</div>
              <textarea value={duvida} onChange={(ev) => setDuvida(ev.target.value)} rows={2}
                placeholder="uma linha chega — vai direita para a revisão deste pedaço"
                className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] outline-none focus:border-roxo transicao" />
              {duvida.trim() && (
                <button onClick={() => setPartilhar(!partilhar)}
                  className="flex gap-2 items-center mt-3 text-[14px] text-sec">
                  <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                    partilhar ? "border-roxo bg-roxo" : "border-contorno"}`}>
                    {partilhar && <span className="w-2 h-2 bg-white rounded-sm" />}</span>
                  Pôr isto no Resumo
                </button>
              )}
              {duvida.trim() && !partilhar && (
                <div className="text-[12px] text-sec mt-2">
                  O que escreves é teu. Só vai para o Resumo se marcares aqui.
                </div>
              )}
            </Cartao>

            <div className="mt-5"><Botao onClick={() => fecharCom("feito")}>Feito</Botao></div>
            <div className="mt-2"><Botao tipo="suave" onClick={() => {
              guardarTeste(adiarBloco(estado, teste, b.id)); aoVoltar();
            }}>Fica para outro dia</Botao></div>
            {b.tipo === "primeira" && (
              <div className="mt-2">
                <Botao tipo="texto" onClick={() => fecharCom("sabido")}>Isto já sei</Botao>
                <div className="text-[12px] text-sec text-center">
                  A revisão fica na mesma — é rápida e serve para confirmares.
                </div>
              </div>
            )}
          </div>
        )}
        <Rodape />
      </div>
    </div>
  );
}

/* -------------------------------------------------------- as minhas técnicas */

function EcraTecnicas({ estado, guardar, aoVoltar, aoAbrirFicha }) {
  const ativas = estado.tecnicas || [];
  const [aviso, setAviso] = useState("");
  const alternar = (tid) => {
    setAviso("");
    if (ativas.includes(tid)) {
      if (ativas.length === 1) { setAviso("Tem de ficar pelo menos uma."); return; }
      guardar({ ...estado, tecnicas: ativas.filter((x) => x !== tid) });
    } else if (ativas.length < 3) {
      guardar({ ...estado, tecnicas: [...ativas, tid] });
    } else {
      setAviso("Já tens três. Tira uma para poderes juntar esta.");
    }
  };
  const igualAoCombinado = JSON.stringify([...ativas].sort()) === JSON.stringify([...(estado.combinadas || [])].sort());

  return (
    <div>
      <Cabecalho titulo="As minhas técnicas" aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <p className="text-sec text-[15px] mb-4">
          Escolhe até três. São estas que vão aparecer nos teus blocos de estudo. Três chegam: com
          seis à escolha, acaba-se sempre a escolher a mais confortável.
        </p>
        {aviso && (
          <div className="mb-3 rounded-xl border border-contorno bg-sup2 p-3 text-[14px]">{aviso}</div>
        )}
        {ATIVAVEIS.map((t) => (
          <div key={t.id} className="mb-2">
            <Escolha ativo={ativas.includes(t.id)} onClick={() => alternar(t.id)} sub={t.boa}>
              {t.nome}
            </Escolha>
            <button className="text-[13px] text-roxo ml-9 -mt-1 mb-2"
              onClick={() => aoAbrirFicha(t.id)}>como se faz</button>
          </div>
        ))}
        {!igualAoCombinado && (
          <div className="mt-4">
            <Botao tipo="suave" onClick={() => guardar({ ...estado, tecnicas: [...(estado.combinadas || [])] })}>
              Voltar ao que combinámos
            </Botao>
          </div>
        )}
        <div className="mt-2">
          <Botao tipo="texto" onClick={() => guardar({ ...estado, combinadas: [...ativas] })}>
            Guardar estas como as combinadas
          </Botao>
        </div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ como se estuda */

function EcraComoSeEstuda({ aoVoltar, focoInicial }) {
  const [aberta, setAberta] = useState(focoInicial || null);
  const uteis = TECNICAS.filter((t) => t.apoio !== "explicacao");
  const outras = TECNICAS.filter((t) => t.apoio === "explicacao");

  return (
    <div>
      <Cabecalho titulo="Como se estuda" aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Titulo>As técnicas</Titulo>
        {uteis.map((t) => (
          <div key={t.id} className="mb-2">
            <button onClick={() => setAberta(aberta === t.id ? null : t.id)}
              className="w-full text-left rounded-2xl border border-contorno bg-sup p-4 transicao">
              <div className="flex justify-between items-center gap-3">
                <div className="font-medium text-[15px]">{t.nome}</div>
                <div className="text-sec text-[13px] shrink-0">{aberta === t.id ? "fechar" : "ver"}</div>
              </div>
              {aberta === t.id && (
                <div className="mt-3 text-[15px] leading-snug space-y-3 subir">
                  <p>{t.oque}</p>
                  <div>
                    <div className="text-[13px] text-sec">Como se faz</div>
                    <p>{t.como}</p>
                  </div>
                  <div>
                    <div className="text-[13px] text-sec">Boa para</div>
                    <p>{t.boa}</p>
                  </div>
                  <div>
                    <div className="text-[13px] text-sec">Não vale a pena quando</div>
                    <p>{t.naoVale}</p>
                  </div>
                </div>
              )}
            </button>
          </div>
        ))}

        <Titulo>O que parece que resulta e não resulta</Titulo>
        <p className="text-sec text-[14px] mb-3">
          Isto é o que quase toda a gente faz. Não é preguiça nem má vontade: são maneiras de estudar
          que dão a sensação de estar a resultar, e essa sensação engana.
        </p>
        {outras.map((t) => (
          <Cartao key={t.id} className="mb-2">
            <div className="font-medium text-[15px] mb-2">{t.nome}</div>
            <div className="text-[13px] text-sec">Porque parece resultar</div>
            <p className="text-[15px] leading-snug mb-2">{t.parece}</p>
            <div className="text-[13px] text-sec">O que rende mais</div>
            <p className="text-[15px] leading-snug">{t.rende}</p>
          </Cartao>
        ))}
        <Rodape />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- resumo */

function textoResumo(e) {
  const p = e.perfil || { obstaculos: [], fora: [], feitoEm: hojeISO() };
  const testes = e.testes || [];
  const rot = (i) => (OBSTACULOS.find((x) => x.id === i) || FORA.find((x) => x.id === i) || {}).rotulo;
  const linhas = [];

  const primeiras = testes.map((t) => t.criadoEm).sort();
  const desde = primeiras.length ? primeiras[0] : p.feitoEm;
  linhas.push(`Plano de estudo — resumo de ${dataCurta(desde)} a ${dataCurta(hojeISO())}`);
  linhas.push("");

  /* perfil */
  let s = `O perfil foi feito a ${dataCurta(p.feitoEm)}. `;
  s += p.obstaculos.length
    ? `O que mais lhe custa quando estuda: ${p.obstaculos.map(rot).join("; ")}. `
    : "Não assinalou nada do que mais lhe custa quando estuda. ";
  const fora = (p.fora || []).filter((f) => f !== "nenhuma");
  if (fora.length) s += `Assinalou também: ${fora.map(rot).join("; ")}. `;
  s += p.partilhado ? "O perfil foi partilhado." : "O perfil ainda não foi partilhado.";
  linhas.push(s, "");

  /* horário */
  const disp = e.dias.map((d, i) => ({ i, min: i === e.diaLivre ? 0 : Math.min(minutosLivres(d, e.reserva), e.maxDia) }));
  const comTempo = disp.filter((x) => x.min > 0);
  let h = comTempo.length
    ? `Tempo de estudo que sobra em cada dia: ${comTempo.map((x) => `${NOMES_DIAS[x.i]} ${comoHoras(x.min)}`).join(", ")}. `
    : "Não sobra tempo de estudo em nenhum dia da semana, com o horário que está registado. ";
  const ocupados = e.dias.map((d, i) => ({ i, o: d.ocupacoes.filter((x) => x.nome.trim()) })).filter((x) => x.o.length);
  if (ocupados.length) {
    h += `Fora do estudo, as tardes estão ocupadas com: ${ocupados
      .map((x) => `${NOMES_DIAS[x.i]}, ${x.o.map((o) => o.nome.trim()).join(" e ")}`).join("; ")}. `;
  }
  h += `${NOMES_DIAS[e.diaLivre].charAt(0).toUpperCase() + NOMES_DIAS[e.diaLivre].slice(1)} é o dia que ficou de fora. `;
  h += `Os blocos são de ${e.duracaoBloco} minutos, no máximo ${comoHoras(e.maxDia)} por dia.`;
  linhas.push(h, "");

  /* testes */
  if (!testes.length) {
    linhas.push("Ainda não foi marcado nenhum teste na aplicação.", "");
  } else {
    let t1 = `${testes.length === 1 ? "Foi planeado 1 teste" : `Foram planeados ${testes.length} testes`}. `;
    const antec = testes.map((t) => {
      const feitos = t.blocos.filter((b) => b.fechadoEm).map((b) => b.fechadoEm).sort();
      return { d: t.disciplina, dias: feitos.length ? difDias(feitos[0], t.data) : null };
    }).filter((x) => x.dias !== null);
    if (antec.length) {
      t1 += `Antecedência com que começou a estudar: ${antec
        .map((x) => `${x.d}, ${plural(x.dias, "dia", "dias")} antes`).join("; ")}. `;
    }
    const tot = testes.reduce((a, t) => {
      const c = contas(t);
      return { total: a.total + c.total, feitos: a.feitos + c.feitos, fora: a.fora + c.fora, abertos: a.abertos + c.abertos };
    }, { total: 0, feitos: 0, fora: 0, abertos: 0 });
    t1 += `Dos ${plural(tot.total, "bloco planeado", "blocos planeados")}, fez ${tot.feitos}`;
    if (tot.abertos) t1 += `, ${tot.abertos} ${tot.abertos === 1 ? "ficou" : "ficaram"} por fazer`;
    if (tot.fora) t1 += ` e ${tot.fora} já não ${tot.fora === 1 ? "coube" : "couberam"} antes da data`;
    t1 += ". ";
    const adiados = testes.map((t) => ({ d: t.disciplina, n: t.blocos.filter((b) => b.adiado > 0).length }))
      .filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
    if (adiados.length) {
      t1 += `Blocos que ficaram para outro dia pelo menos uma vez: ${adiados
        .map((x) => `${x.d}, ${x.n}`).join("; ")}. `;
    }
    linhas.push(t1, "");
  }

  /* técnicas e calibração */
  let tc = `As técnicas ativas são ${(e.tecnicas || []).map((x) => porId(x).nome.toLowerCase()).join(", ")}. `;
  const usos = {};
  testes.forEach((t) => t.blocos.forEach((b) => {
    if (b.estado === "feito" || b.estado === "sabido") usos[b.tecnica] = (usos[b.tecnica] || 0) + 1;
  }));
  const ordenadas = Object.keys(usos).sort((a, b) => usos[b] - usos[a]);
  if (ordenadas.length) {
    tc += `Nos blocos que fez, usou sobretudo ${porId(ordenadas[0]).nome.toLowerCase()}`;
    tc += ordenadas.length > 1 ? `, e também ${ordenadas.slice(1).map((x) => porId(x).nome.toLowerCase()).join(", ")}. ` : ". ";
  }
  const sabidos = testes.reduce((a, t) => a + t.pedacos.filter((p) => p.sabido).length, 0);
  const voltou = testes.reduce((a, t) => a + t.blocos.filter((b) => b.confere === "voltou").length, 0);
  const confirmou = testes.reduce((a, t) => a + t.blocos.filter((b) => b.confere === "sabia").length, 0);
  if (sabidos) {
    tc += `Deu ${plural(sabidos, "pedaço de matéria por sabido", "pedaços de matéria por sabidos")}; `;
    tc += (voltou + confirmou)
      ? `nas revisões desses pedaços, ${voltou === 0 ? "não precisou de voltar à matéria em nenhuma" :
          `precisou de voltar à matéria em ${voltou} de ${voltou + confirmou}`}. `
      : "as revisões desses pedaços ainda não chegaram. ";
  }
  linhas.push(tc, "");

  /* o que ele marcou como partilhável */
  const notas = [];
  testes.forEach((t) => t.blocos.forEach((b) => {
    if (b.partilhar && b.duvida) {
      const ped = (t.pedacos.find((p) => p.id === b.pedaco) || {}).nome;
      notas.push(`${t.disciplina}, ${ped}: ${b.duvida}`);
    }
  }));
  if (notas.length) {
    linhas.push("Ficou por saber, escrito por quem usa a aplicação e marcado para partilhar:");
    notas.forEach((n) => linhas.push(`· ${n}`));
    linhas.push("");
  }

  linhas.push("As contagens dizem respeito ao que foi marcado na aplicação e ao plano que ela própria propôs. Não medem quanto tempo estudou nem o que aprendeu.");
  linhas.push("");
  linhas.push("Ricardina Correia — Psicologia Pediátrica");
  return linhas.join("\n");
}

function EcraResumo({ estado, aoVoltar }) {
  const texto = useMemo(() => textoResumo(estado), [estado]);
  const [aviso, setAviso] = useState("");
  return (
    <div>
      <Cabecalho titulo="Resumo" aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <p className="text-sec text-[15px] mb-4">
          Lê antes de enviar. Só sai daqui se fores tu a mandá-lo — a aplicação não conhece o
          contacto de ninguém e não envia nada sozinha.
        </p>
        <Cartao className="whitespace-pre-wrap text-[15px] leading-relaxed">{texto}</Cartao>
        <div className="mt-5">
          <Botao onClick={async () => {
            const r = await partilhar(texto, "Plano de estudo — resumo");
            setAviso(r === "copiado" ? "Texto copiado. Cola-o onde quiseres enviar." : "");
          }}>Partilhar este resumo</Botao>
          {aviso && <div className="text-[13px] text-sec mt-2 text-center">{aviso}</div>}
        </div>
        <div className="mt-6 flex justify-center"><Logo tamanho={40} /></div>
        <Rodape />
      </div>
    </div>
  );
}

/* ------------------------------------------------------- cópia de segurança */

function EcraCopia({ estado, guardar, aoVoltar }) {
  const [aviso, setAviso] = useState("");
  const entrada = useRef(null);

  const exportar = () => {
    const blob = new Blob([JSON.stringify(estado)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `plano-de-estudo-${hojeISO()}.json`;
    a.click();
    setAviso("Guardado. Podes voltar a carregar este ficheiro noutro telemóvel.");
  };

  const restaurar = (ficheiro) => {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result);
        if (!d || typeof d !== "object" || !("testes" in d)) throw new Error("formato");
        guardar({ ...INICIAL, ...d });
        setAviso("Cópia carregada.");
      } catch (err) { setAviso("Esse ficheiro não é uma cópia desta aplicação."); }
    };
    fr.readAsText(ficheiro);
  };

  return (
    <div>
      <Cabecalho titulo="Cópia de segurança" aoVoltar={aoVoltar} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        <p className="text-sec text-[15px] mb-4">
          Tudo o que escreves fica guardado só neste aparelho. Se mudares de telemóvel, ou se
          limpares os dados do navegador, perde-se. Uma cópia de vez em quando resolve.
        </p>
        <Botao onClick={exportar}>Guardar uma cópia</Botao>
        <div className="mt-3">
          <Botao tipo="suave" onClick={() => entrada.current && entrada.current.click()}>Carregar uma cópia</Botao>
        </div>
        <input ref={entrada} type="file" accept="application/json,.json" className="hidden"
          onChange={(ev) => ev.target.files && ev.target.files[0] && restaurar(ev.target.files[0])} />
        {aviso && <div className="text-[14px] text-sec mt-3">{aviso}</div>}
        <Rodape />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- início */

function Inicio({ estado, ir }) {
  const hoje = hojeISO();
  const ativos = (estado.testes || []).filter((t) => !t.pausado && t.aceite && difDias(hoje, t.data) >= 0);
  const deHoje = [];
  ativos.forEach((t) => blocosDoDia(t, hoje).forEach((b) => deHoje.push({ t, b })));
  const nome = (t, pid) => (t.pedacos.find((p) => p.id === pid) || {}).nome;
  const arquivo = (estado.testes || []).filter((t) => t.pausado || difDias(hoje, t.data) < 0);

  return (
    <div>
      <Cabecalho titulo="Plano de estudo"
        acao={<button onClick={() => ir({ nome: "resumo" })} className="text-[13px] text-sec shrink-0">Resumo</button>} />
      <div className="max-w-2xl mx-auto px-4 py-5">
        {deHoje.length > 0 && (
          <>
            <Titulo>hoje</Titulo>
            {deHoje.map(({ t, b }) => (
              <button key={b.id} onClick={() => ir({ nome: "bloco", testeId: t.id, blocoId: b.id })}
                className="w-full text-left mb-2 rounded-2xl border border-roxo bg-sup p-4 transicao active:scale-[0.99]">
                <div className="text-[13px] text-sec">{t.disciplina}</div>
                <div className="text-[16px] font-medium">{nome(t, b.pedaco)}</div>
                <div className="text-[13px] text-sec mt-0.5">
                  {b.tipo === "revisao" ? "Rever" : "Estudar"} · {porId(b.tecnica).nome} · {b.duracao} min
                </div>
              </button>
            ))}
          </>
        )}

        <Titulo>os meus testes</Titulo>
        {ativos.length === 0 && (
          <Cartao className="mb-2 text-[15px] text-sec">
            Ainda não tens nenhum teste marcado. Marca um assim que souberes a data — quanto mais
            cedo, mais dias há para espalhar a matéria.
          </Cartao>
        )}
        {ativos.map((t) => {
          const c = contas(t);
          const faltam = difDias(hoje, t.data);
          return (
            <button key={t.id} onClick={() => ir({ nome: "teste", testeId: t.id })}
              className="w-full text-left mb-2 rounded-2xl border border-contorno bg-sup p-4 transicao">
              <div className="flex justify-between items-baseline gap-3">
                <div className="font-medium text-[16px] truncate">{t.disciplina}</div>
                <div className="text-[13px] text-sec shrink-0">
                  {faltam === 0 ? "hoje" : `faltam ${plural(faltam, "dia", "dias")}`}
                </div>
              </div>
              <div className="text-[13px] text-sec mt-1">
                {c.feitos} de {plural(c.total, "bloco feito", "blocos feitos")}
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-sup2 overflow-hidden">
                <div className="h-full bg-roxo transicao"
                  style={{ width: `${c.total ? (c.feitos / c.total) * 100 : 0}%` }} />
              </div>
            </button>
          );
        })}

        <div className="mt-4"><Botao onClick={() => ir({ nome: "novo" })}>Marcar um teste</Botao></div>

        {arquivo.length > 0 && (
          <>
            <Titulo>testes que já passaram</Titulo>
            {arquivo.map((t) => (
              <button key={t.id} onClick={() => ir({ nome: "teste", testeId: t.id })}
                className="w-full text-left mb-2 rounded-xl border border-contorno bg-sup2 p-3 text-[14px] transicao">
                <span className="font-medium">{t.disciplina}</span>
                <span className="text-sec"> · {dataCurta(t.data)} · {contas(t).feitos} de {contas(t).total}</span>
              </button>
            ))}
          </>
        )}

        <Titulo>a aplicação</Titulo>
        <div className="grid grid-cols-2 gap-2">
          <Botao tipo="suave" onClick={() => ir({ nome: "tecnicas" })}>As minhas técnicas</Botao>
          <Botao tipo="suave" onClick={() => ir({ nome: "como" })}>Como se estuda</Botao>
          <Botao tipo="suave" onClick={() => ir({ nome: "dias" })}>Os meus dias</Botao>
          <Botao tipo="suave" onClick={() => ir({ nome: "copia" })}>Cópia de segurança</Botao>
        </div>
        <Rodape />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- app */

function App() {
  const [estado, setEstado] = useState(null);
  const [ecra, setEcra] = useState({ nome: "inicio" });
  const [perfilVisto, setPerfilVisto] = useState(false);
  const [rascunho, setRascunho] = useState(null);

  useEffect(() => {
    let vivo = true;
    window.storage.get(CHAVE).then((r) => {
      if (!vivo) return;
      let d = INICIAL;
      if (r && r.value) { try { d = { ...INICIAL, ...JSON.parse(r.value) }; } catch (err) { d = INICIAL; } }
      setEstado(d);
    }).catch(() => setEstado(INICIAL));
    return () => { vivo = false; };
  }, []);

  const guardar = useCallback((novo) => {
    setEstado(novo);
    try { window.storage.set(CHAVE, JSON.stringify(novo)); } catch (err) { /* aparelho sem espaço */ }
  }, []);

  const guardarTeste = useCallback((t) => {
    setEstado((e) => {
      const novo = { ...e, testes: e.testes.map((x) => x.id === t.id ? t : x) };
      try { window.storage.set(CHAVE, JSON.stringify(novo)); } catch (err) { /* segue */ }
      return novo;
    });
  }, []);

  const ir = (destino) => { setEcra(destino); window.scrollTo(0, 0); };
  const inicio = () => ir({ nome: "inicio" });

  if (!estado) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3">
      <Logo tamanho={90} />
      <div className="text-[13px]" style={{ color: "#9FB6D0" }}>Plano de estudo</div>
    </div>
  );

  if (!estado.perfil) return <Quiz estado={estado} guardar={guardar} aoTerminar={() => setPerfilVisto(false)} />;

  if (!estado.perfil.partilhado && !perfilVisto) return (
    <EcraPerfil estado={estado} guardar={guardar}
      aoAvancar={() => setPerfilVisto(true)}
      aoRefazer={() => guardar({ ...estado, perfil: null })} />
  );

  if (!estado.diasConfirmados) return (
    <EcraDias estado={estado} guardar={guardar} aoVoltar={inicio} primeiraVez />
  );

  const teste = (estado.testes || []).find((t) => t.id === ecra.testeId);

  if (ecra.nome === "novo") return (
    <NovoTeste estado={estado} aoVoltar={inicio}
      aoGuardar={(t) => { setRascunho(t); ir({ nome: "plano" }); }} />
  );

  if (ecra.nome === "plano" && rascunho) return (
    <EcraPlano estado={estado} teste={rascunho} aoVoltar={() => ir({ nome: "novo" })}
      aoAceitar={(t) => {
        guardar({ ...estado, testes: [...estado.testes, t] });
        setRascunho(null);
        ir({ nome: "teste", testeId: t.id });
      }} />
  );

  if (ecra.nome === "teste" && teste) return (
    <EcraTeste estado={estado} teste={teste} guardarTeste={guardarTeste} aoVoltar={inicio}
      aoAbrirBloco={(blocoId) => ir({ nome: "bloco", testeId: teste.id, blocoId })} />
  );

  if (ecra.nome === "bloco" && teste && teste.blocos.some((b) => b.id === ecra.blocoId)) return (
    <EcraBloco estado={estado} teste={teste} blocoId={ecra.blocoId} guardarTeste={guardarTeste}
      aoVoltar={() => ir({ nome: "teste", testeId: teste.id })} />
  );

  if (ecra.nome === "tecnicas") return (
    <EcraTecnicas estado={estado} guardar={guardar} aoVoltar={inicio}
      aoAbrirFicha={(t) => ir({ nome: "como", ficha: t })} />
  );

  if (ecra.nome === "como") return <EcraComoSeEstuda aoVoltar={inicio} focoInicial={ecra.ficha} />;
  if (ecra.nome === "dias") return <EcraDias estado={estado} guardar={guardar} aoVoltar={inicio} />;
  if (ecra.nome === "copia") return <EcraCopia estado={estado} guardar={guardar} aoVoltar={inicio} />;
  if (ecra.nome === "resumo") return <EcraResumo estado={estado} aoVoltar={inicio} />;

  return <Inicio estado={estado} ir={ir} />;
}
