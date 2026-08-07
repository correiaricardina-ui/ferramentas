/* ===========================================================================
   OS TRABALHOS DE CASA SEM GUERRA — versão 1.0
   Ricardina Correia · Psicologia Pediátrica

   Dos 6 aos 12 anos. Vive no telemóvel do adulto; quem toca é a criança.

   O alvo não é o desempenho: é ARRANCAR e é TER FIM. O conflito dos trabalhos
   de casa tem quase sempre a mesma estrutura — a criança adia começar, o adulto
   insiste e escala, e depois a tarefa expande-se até ocupar a noite toda. Ao fim
   de meses a mesa ficou associada a zanga e a criança evita-a antes de abrir o
   caderno.

   A app não faz os trabalhos todos: faz só a parte difícil, a que se adia.
   =========================================================================== */

const { useState, useEffect, useRef, useMemo } = React;

const VERSAO = "1.0";
const CHAVE = "trabalhos-de-casa:v1";

/* --------------------------------------------------------------------------
   ASSINATURA — o logótipo é um marcador de posição
   -------------------------------------------------------------------------- */
const LOGOTIPO = (
  <svg viewBox="0 0 40 40" className="h-5 w-5 shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M20 11 v9 h7" fill="none" stroke="currentColor" strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const AUTORIA = "Ricardina Correia · Psicologia Pediátrica";
function Assinatura({ className = "" }) {
  return (
    <div className={"flex items-center justify-center gap-2 text-rot " + className}>
      {LOGOTIPO}<span className="text-[11px] leading-tight">{AUTORIA}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   OS BARALHOS
   O prémio é sempre TEMPO COM O ADULTO, nunca uma coisa. A mesa dos trabalhos
   é onde a relação com o adulto se estraga — ele é quem insiste, quem corrige,
   quem está por cima. Se o que se ganha por trabalhar bem for tempo bom com
   essa mesma pessoa, o prémio não é só reforço: é reparação.

   A carta é SURPRESA. Reforço imprevisível sustenta durante meses onde uma
   lista fixa se gasta em duas semanas.

   O pequeno é de 5 a 10 minutos, para caber numa terça-feira às 19h40. O grande
   é para o fim de semana. Um prémio prometido e não dado faz mais estrago do
   que não ter havido prémio nenhum — por isso o pequeno é pequeno de propósito.
   -------------------------------------------------------------------------- */
const FAMILIAS = {
  dois: "Tempo a dois",
  escolha: "Escolha",
  disparate: "Movimento e disparate",
  jogo: "Jogo",
};

const BARALHO_PEQUENO = [
  { id: "p1", f: "dois", t: "Deitares-te ao lado de alguém e ficarem cinco minutos a falar do dia" },
  { id: "p2", f: "dois", t: "Uma conversa no escuro, à hora de deitar" },
  { id: "p3", f: "dois", t: "Alguém te lê um bocadinho a mais do livro" },
  { id: "p4", f: "dois", t: "Contarem os dois a parte mais engraçada do vosso dia" },
  { id: "p5", f: "dois", t: "Alguém te faz festas na cabeça enquanto adormeces" },
  { id: "p6", f: "dois", t: "Sentarem-se os dois à janela a ver o que se passa lá fora" },
  { id: "p7", f: "dois", t: "Alguém te conta uma história de quando era pequeno" },
  { id: "p8", f: "dois", t: "Ficam os dois quietos cinco minutos, sem fazer nada" },
  { id: "p9", f: "escolha", t: "Escolhes a música que toca ao jantar" },
  { id: "p10", f: "escolha", t: "Escolhes o livro da história de hoje" },
  { id: "p11", f: "escolha", t: "Escolhes o que se come ao pequeno-almoço amanhã" },
  { id: "p12", f: "escolha", t: "Escolhes a roupa que vais vestir amanhã" },
  { id: "p13", f: "escolha", t: "Escolhes onde se senta cada um ao jantar" },
  { id: "p15", f: "escolha", t: "Escolhes o que se faz nos cinco minutos antes de deitar" },
  { id: "p16", f: "escolha", t: "Escolhes a próxima história para amanhã" },
  { id: "p17", f: "disparate", t: "Trinta segundos de dança na cozinha, todos" },
  { id: "p18", f: "disparate", t: "Uma guerra de almofadas de dois minutos" },
  { id: "p19", f: "disparate", t: "Fazerem os dois as caretas mais feias que conseguirem" },
  { id: "p20", f: "disparate", t: "Corrida de gatas até ao fim do corredor" },
  { id: "p21", f: "disparate", t: "Cinco minutos lá fora, mesmo que esteja frio" },
  { id: "p22", f: "disparate", t: "Uma luta de cócegas" },
  { id: "p23", f: "disparate", t: "Andarem pela casa a falar só a cantar" },
  { id: "p24", f: "disparate", t: "Cinco saltos à corda, ou cinco polichinelos, com companhia" },
  { id: "p25", f: "jogo", t: "Uma partida rápida de cartas" },
  { id: "p26", f: "jogo", t: "Um desenho feito a dois, cada um faz metade" },
  { id: "p27", f: "jogo", t: "Adivinhas, cinco minutos" },
  { id: "p28", f: "jogo", t: "Fazerem juntos o puzzle mais rápido que houver em casa" },
  { id: "p29", f: "jogo", t: "Uma partida de jogo do galo, à melhor de três" },
  { id: "p30", f: "jogo", t: "Alguém desenha e tu adivinhas o que é" },
  { id: "p31", f: "jogo", t: "Escondem um objeto e o outro procura" },
  { id: "p32", f: "jogo", t: "Inventarem juntos o princípio de uma história — e ficam por aí" },
];

const BARALHO_GRANDE = [
  { id: "g33", f: "dois", t: "Um pequeno-almoço só vosso, fora de casa" },
  { id: "g34", f: "dois", t: "Uma tarde a fazer uma coisa que tu escolhes" },
  { id: "g35", f: "dois", t: "Um passeio a pé, só vocês os dois, sem pressa" },
  { id: "g36", f: "dois", t: "Alguém te ensina uma coisa que sabe fazer bem" },
  { id: "g37", f: "dois", t: "Verem juntos as fotografias de quando eras bebé" },
  { id: "g38", f: "dois", t: "Uma noite a dormir num sítio diferente da casa — no sofá, numa tenda" },
  { id: "g39", f: "escolha", t: "Escolhes o que se janta no sábado, e ajudas a fazer" },
  { id: "g40", f: "escolha", t: "Escolhes o plano do domingo de manhã" },
  { id: "g41", f: "escolha", t: "Escolhes o filme que se vê em família" },
  { id: "g43", f: "escolha", t: "Escolhes uma coisa para mudar no teu quarto" },
  { id: "g44", f: "disparate", t: "Uma tarde no parque, com quem tu quiseres" },
  { id: "g45", f: "disparate", t: "Um passeio de bicicleta ou de trotinete" },
  { id: "g46", f: "disparate", t: "Uma manhã na piscina, no rio ou na praia" },
  { id: "g47", f: "disparate", t: "Um piquenique, mesmo que seja no chão da sala" },
  { id: "g48", f: "disparate", t: "Um jogo de bola no jardim, com um adulto a jogar a sério" },
  { id: "g49", f: "jogo", t: "Uma tarde de jogos de tabuleiro" },
  { id: "g50", f: "jogo", t: "Fazerem juntos um bolo, do princípio ao fim" },
  { id: "g51", f: "jogo", t: "Construírem uma coisa juntos — uma cabana, um puzzle grande" },
  { id: "g52", f: "jogo", t: "Uma tarde a fazer uma coisa com as mãos: pintar, coser, montar" },
];

/* Desligadas por omissão. Os ecrãs porque estragam a hora de deitar e são o que
   a Rotina está a tentar arrumar; a comida porque usar doces como reforço tem
   custos que se decidem caso a caso. */
const CARTAS_EXTRA = {
  ecras: [
    { id: "e1", f: "escolha", grande: true, t: "Um episódio a mais, ao sábado" },
    { id: "e2", f: "jogo", grande: true, t: "Meia hora de jogo com um adulto a jogar também" },
    { id: "e3", f: "escolha", grande: true, t: "Escolhes o filme e veem com pipocas" },
  ],
  doces: [
    { id: "d1", f: "jogo", grande: true, t: "Ajudares a fazer uma sobremesa, e escolheres qual" },
    { id: "d2", f: "escolha", grande: false, t: "Escolhes o gelado" },
    { id: "d3", f: "escolha", grande: true, t: "Escolhes uma coisa pequena numa ida às compras" },
  ],
};

function baralhoDe(dados, grande) {
  const base = grande ? BARALHO_GRANDE : BARALHO_PEQUENO;
  const extra = [];
  ["ecras", "doces"].forEach((k) => {
    if (dados.cartasExtra && dados.cartasExtra[k]) {
      CARTAS_EXTRA[k].filter((c) => !!c.grande === !!grande).forEach((c) => extra.push(c));
    }
  });
  const fora = (dados.cartasDesligadas || {})[grande ? "grande" : "pequeno"] || [];
  return [...base, ...extra].filter((c) => !fora.includes(c.id));
}

/* Não repete uma carta enquanto não tiver passado por todas as outras. */
function tirarCarta(dados, grande, evitar) {
  const baralho = baralhoDe(dados, grande);
  if (!baralho.length) return null;
  const usadas = (dados.baralho || {})[grande ? "grandeUsadas" : "pequenoUsadas"] || [];
  let livres = baralho.filter((c) => !usadas.includes(c.id) && c.id !== evitar);
  if (!livres.length) livres = baralho.filter((c) => c.id !== evitar);
  if (!livres.length) livres = baralho;
  return livres[Math.floor(Math.random() * livres.length)];
}

/* --------------------------------------------------------------------------
   BLOCOS POR IDADE
   Ponto de partida, não medida. A regra dos «dez minutos por ano de idade» é
   largamente difundida e NÃO tem base empírica sólida: o tempo de trabalho
   depende muito mais da dificuldade da tarefa e do estado da criança do que da
   idade. O que se sustenta melhor é o FORMATO — blocos curtos com pausas
   produzem melhor trabalho e menos desistência do que blocos longos.

   Por isso: a app propõe, o adulto decide, e o número afina-se com o que
   acontece nesta criança.
   -------------------------------------------------------------------------- */
function blocoSugerido(idade) {
  if (idade <= 7) return 10;
  if (idade <= 9) return 15;
  if (idade <= 11) return 20;
  return 25;
}

/* --------------------------------------------------------------------------
   A PAUSA
   Um ecrã não descansa a atenção: captura-a. Depois de cinco minutos de vídeos,
   voltar custa muito mais do que depois de cinco minutos a andar pela cozinha.
   -------------------------------------------------------------------------- */
const PAUSA_PODE = [
  "Beber água", "Comer qualquer coisa", "Ir à casa de banho",
  "Levantar-te e mexer o corpo", "Espreguiçar-te", "Ir à janela",
  "Fazer festas ao cão", "Deitar-te no chão a olhar para o teto",
];
const PAUSA_NAO_PODE = [
  "Telemóvel, tablet, televisão ou consola", "Começar um jogo",
  "Começar outra tarefa", "Sair de casa",
];

/* --------------------------------------------------------------------------
   DATAS
   -------------------------------------------------------------------------- */
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
               "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const NOME_DIA = { dom: "domingo", seg: "segunda", ter: "terça", qua: "quarta",
                   qui: "quinta", sex: "sexta", sab: "sábado" };

function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function daIso(s) { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); }
function hojeLogico() { const d = new Date(); if (d.getHours() < 4) d.setDate(d.getDate() - 1); return iso(d); }
function diaSemana(s) { return DIAS[daIso(s).getDay()]; }
function distanciaDias(a, b) { return Math.round((daIso(b) - daIso(a)) / 86400000); }
function dataPorExtenso(s) {
  const d = daIso(s);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}
function agoraMinutos() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function emMinutos(h) { const [a, b] = (h || "17:30").split(":").map(Number); return a * 60 + b; }
function paraHora(m) {
  const t = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function mmss(seg) {
  const s = Math.max(0, Math.round(seg));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* --------------------------------------------------------------------------
   ESTADO
   -------------------------------------------------------------------------- */
const CORES = ["#E24B78", "#12A594", "#D97008", "#7B5BD6", "#2E6FB7", "#4D8B31", "#A4553A", "#5B6BD6"];
const novoId = () => Math.random().toString(36).slice(2, 10);

function estadoInicial() {
  return {
    versao: 1,
    criadoEm: hojeLogico(),
    config: {
      nome: "", idade: 8, codigo: "", horaCombinada: "17:30",
      bloco: 15, pausa: 5, mostrarBarra: true,
      carimbosPorCartao: 8, arranqueVisto: false,
    },
    disciplinas: [],
    cartasDesligadas: { pequeno: [], grande: [] },
    cartasExtra: { ecras: false, doces: false },
    baralho: { pequenoUsadas: [], grandeUsadas: [] },
    cartao: [],            // [{ data, disciplinaId, aHoras }]
    cartoesCompletos: [],  // [{ data, premio }]
    sessoes: {},           // "data": ver sessaoVazia
    aberturas: {},
  };
}

function sessaoVazia() {
  return { tpcs: [], comApp: [], abertaEm: null, inicioEm: null, previsao: null,
           blocoAtual: 0, blocos: 0, terminou: false, acabouTudo: null,
           porque: null, carta: null, trocas: 0 };
}

async function lerArquivo() {
  try {
    const r = await window.storage.get(CHAVE);
    if (!r || !r.value) return estadoInicial();
    const d = JSON.parse(r.value), base = estadoInicial();
    return { ...base, ...d,
      config: { ...base.config, ...(d.config || {}) },
      cartasDesligadas: { ...base.cartasDesligadas, ...(d.cartasDesligadas || {}) },
      cartasExtra: { ...base.cartasExtra, ...(d.cartasExtra || {}) },
      baralho: { ...base.baralho, ...(d.baralho || {}) } };
  } catch (e) { return estadoInicial(); }
}
async function escreverArquivo(d) {
  try { await window.storage.set(CHAVE, JSON.stringify(d)); return true; }
  catch (e) { return false; }
}

function sessaoDe(dados, data) { return dados.sessoes[data] || sessaoVazia(); }
function disciplinaPorId(dados, id) { return dados.disciplinas.find((d) => d.id === id) || null; }

/* Começou dentro de quinze minutos da hora combinada. Não tira nada a ninguém:
   só acrescenta uma estrela ao carimbo. Chegar tarde nunca custa o carimbo —
   penalizar uma tarde má é a forma mais rápida de perder a criança. */
function comecouAHoras(dados, sessao) {
  if (!sessao.inicioEm) return false;
  const d = new Date(sessao.inicioEm);
  return (d.getHours() * 60 + d.getMinutes()) <= emMinutos(dados.config.horaCombinada) + 15;
}

/* --------------------------------------------------------------------------
   PEÇAS DE INTERFACE
   -------------------------------------------------------------------------- */
const TIJOLO = "#B33A3A";

function Rotulo({ children, className = "" }) {
  return <div className={"text-[11px] uppercase tracking-[0.18em] text-rot " + className}>{children}</div>;
}
function Cartao({ children, className = "", ...r }) {
  return <div className={"rounded-2xl border border-contorno bg-sup " + className} {...r}>{children}</div>;
}
function Botao({ children, tom = "neutro", className = "", ...r }) {
  const tons = {
    neutro: "bg-sup2 text-texto border border-contorno active:bg-contorno",
    forte: "text-white border active:opacity-90",
    linha: "bg-transparent text-sec border border-contorno active:bg-sup2",
    perigo: "bg-transparent text-magenta border border-magenta/40 active:bg-magenta/5",
  };
  const estilo = tom === "forte" ? { background: TIJOLO, borderColor: TIJOLO } : {};
  return <button style={estilo}
    className={`rounded-xl px-3.5 py-2.5 text-[14px] font-medium transicao ${tons[tom]} ${className}`} {...r}>{children}</button>;
}
function Campo({ etiqueta, className = "", ...r }) {
  return (
    <label className={"block " + className}>
      {etiqueta && <div className="mb-1 text-[12px] text-sec">{etiqueta}</div>}
      <input className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto placeholder:text-rot outline-none focus:border-magenta" {...r} />
    </label>
  );
}
function Ponto({ cor, className = "" }) {
  return <span className={"inline-block h-2.5 w-2.5 shrink-0 rounded-full " + className} style={{ background: cor }} />;
}
function Vazio({ children }) {
  return <div className="py-6 text-center text-[14px] text-rot">{children}</div>;
}
function Seccao({ titulo, resumo, aberta, aoAlternar, children }) {
  return (
    <Cartao className="overflow-hidden">
      <button className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              onClick={aoAlternar} aria-expanded={aberta}>
        <div>
          <div className="text-[15px] font-semibold text-texto">{titulo}</div>
          {resumo && <div className="mt-0.5 text-[12px] text-sec">{resumo}</div>}
        </div>
        <span className={"text-rot transicao " + (aberta ? "rotate-90" : "")}>›</span>
      </button>
      {aberta && <div className="border-t border-contorno px-4 py-4">{children}</div>}
    </Cartao>
  );
}

/* --------------------------------------------------------------------------
   O CARTÃO DE CARIMBOS
   Um carimbo por sessão cumprida — começar e parar, NUNCA por acabar. Uma
   criança que não acabou porque o exercício era difícil ganha o carimbo na
   mesma; o que se está a instalar é começar e ter fim, não terminar.
   Nunca recua.
   -------------------------------------------------------------------------- */
function CartaoCarimbos({ carimbos, total, dados, className = "" }) {
  const colunas = total <= 8 ? 4 : total <= 12 ? 4 : 5;
  return (
    <div className={"grid gap-2 " + className} style={{ gridTemplateColumns: `repeat(${colunas}, minmax(0,1fr))` }}>
      {Array.from({ length: total }, (_, i) => {
        const c = carimbos[i];
        if (!c) {
          return <div key={i} className="aspect-square rounded-full border-2 border-dashed border-contorno" />;
        }
        const d = disciplinaPorId(dados, c.disciplinaId);
        return (
          <div key={i} className="relative flex aspect-square items-center justify-center rounded-full"
               style={{ background: (d ? d.cor : TIJOLO) + "22", border: `2px solid ${d ? d.cor : TIJOLO}` }}>
            <span className="text-[15px] font-bold" style={{ color: d ? d.cor : TIJOLO }}>✓</span>
            {c.aHoras && (
              <span className="absolute -right-0.5 -top-0.5 text-[11px]" style={{ color: "#D9A008" }}>★</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   BARRA QUE ENCOLHE
   Sem números. Um cronómetro em dígitos é ansiogénico em quem já está ansioso,
   e a app pode ser usada por crianças que ainda não leem horas.
   Desligável nas definições: fica só o bloco.
   -------------------------------------------------------------------------- */
function Barra({ fracao, cor }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-sup2">
      <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(1, fracao)) * 100}%`, background: cor, transition: "width 1s linear" }} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   A SESSÃO
   preparar → mesa → previsão → blocos e pausas → fim → carta
   -------------------------------------------------------------------------- */
const MESA = [
  "O material que precisas está em cima da mesa",
  "Uma garrafa de água por perto",
  "Telemóveis e tablets noutra divisão",
  "Foste à casa de banho",
];

function Sessao({ dados, data, atualizar, aoSair }) {
  const s = sessaoDe(dados, data);
  const [passo, setPasso] = useState(s.terminou ? "fim" : "tpc");
  const [tpcs, setTpcs] = useState(s.tpcs.length ? s.tpcs : []);
  const [novo, setNovo] = useState({ disciplinaId: "", texto: "" });
  const [mesa, setMesa] = useState([]);
  const [restam, setRestam] = useState(0);
  const [bloco, setBloco] = useState(0);
  const fim = useRef(0);

  const ativas = dados.disciplinas;
  const escolhidos = tpcs.filter((t) => t.comApp);

  function gravar(campos) {
    atualizar((d) => {
      d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), ...campos } };
    });
  }

  /* relógio dos blocos e das pausas */
  useEffect(() => {
    if (passo !== "bloco" && passo !== "pausa") return;
    const t = setInterval(() => {
      const r = Math.max(0, (fim.current - Date.now()) / 1000);
      setRestam(r);
      if (r <= 0) {
        clearInterval(t);
        if (passo === "bloco") {
          const ultimo = bloco + 1 >= escolhidos.length;
          if (ultimo) { terminar(); }
          else { setPasso("pausa"); arrancarRelogio(dados.config.pausa); }
        } else {
          setBloco((b) => b + 1);
          setPasso("bloco"); arrancarRelogio(dados.config.bloco);
        }
      }
    }, 1000);
    return () => clearInterval(t);
  }, [passo, bloco, escolhidos.length]);

  function arrancarRelogio(minutos) {
    fim.current = Date.now() + minutos * 60000;
    setRestam(minutos * 60);
  }

  function juntarTpc() {
    if (!novo.disciplinaId) return;
    setTpcs((l) => [...l, { id: novoId(), ...novo, texto: novo.texto.trim(), comApp: false }]);
    setNovo({ disciplinaId: "", texto: "" });
  }
  function alternarApp(id) {
    setTpcs((l) => l.map((t) => t.id === id ? { ...t, comApp: !t.comApp } : t));
  }

  function comecar() {
    const agora = Date.now();
    gravar({ tpcs, comApp: escolhidos.map((t) => t.id), inicioEm: agora,
             blocos: escolhidos.length, blocoAtual: 0 });
    setBloco(0); setPasso("bloco"); arrancarRelogio(dados.config.bloco);
  }

  function terminar() {
    setPasso("fim");
    atualizar((d) => {
      const ses = { ...sessaoDe(d, data), terminou: true };
      d.sessoes = { ...d.sessoes, [data]: ses };
      /* o carimbo é atribuído aqui: cumpriu-se o combinado com o tempo */
      if (!(d.cartao || []).some((c) => c.data === data)) {
        const disciplinaId = (ses.tpcs.find((t) => t.comApp) || {}).disciplinaId || null;
        d.cartao = [...(d.cartao || []), { data, disciplinaId, aHoras: comecouAHoras(d, ses) }];
      }
    });
  }

  /* ---------- ecrãs ---------- */
  if (passo === "tpc") {
    if (!ativas.length) {
      return (
        <Envelope aoSair={aoSair} titulo="Trabalhos de hoje">
          <Vazio>Ainda não há disciplinas escritas. Escrevem-se na área dos adultos.</Vazio>
        </Envelope>
      );
    }
    return (
      <Envelope aoSair={aoSair} titulo="Trabalhos de hoje">
        <div className="text-[14px] leading-relaxed text-sec">
          Escreve tudo o que há para hoje. Depois escolhe <span className="font-semibold text-texto">um ou dois</span> para
          fazer com a app — os difíceis, os que costumas deixar para o fim.
        </div>

        <div className="mt-4 space-y-1.5">
          {tpcs.map((t) => {
            const d = disciplinaPorId(dados, t.disciplinaId);
            return (
              <button key={t.id} onClick={() => alternarApp(t.id)}
                className={"flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transicao " +
                  (t.comApp ? "border-transparent" : "border-contorno bg-sup")}
                style={t.comApp ? { background: (d ? d.cor : TIJOLO) + "18", borderColor: d ? d.cor : TIJOLO } : {}}>
                <Ponto cor={d ? d.cor : "#9FB6D0"} />
                <span className="min-w-0 flex-1">
                  <span className="text-[14px] font-medium text-texto">{d ? d.nome : "—"}</span>
                  {t.texto && <span className="block truncate text-[13px] text-sec">{t.texto}</span>}
                </span>
                {t.comApp && <span className="shrink-0 text-[11px] font-semibold" style={{ color: d ? d.cor : TIJOLO }}>com a app</span>}
              </button>
            );
          })}
          {!tpcs.length && <Vazio>Nada escrito ainda.</Vazio>}
        </div>

        <div className="mt-4 rounded-xl border border-contorno p-3">
          <div className="flex flex-wrap gap-1.5">
            {ativas.map((d) => (
              <button key={d.id} onClick={() => setNovo((n) => ({ ...n, disciplinaId: d.id }))}
                className={"flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[13px] " +
                  (novo.disciplinaId === d.id ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                style={novo.disciplinaId === d.id ? { background: d.cor } : {}}>
                <Ponto cor={novo.disciplinaId === d.id ? "#fff" : d.cor} /> {d.nome}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
              placeholder="o que é (opcional)" value={novo.texto}
              onChange={(e) => setNovo((n) => ({ ...n, texto: e.target.value }))}
              onKeyDown={(e) => { if (e.key === "Enter") juntarTpc(); }} />
            <Botao onClick={juntarTpc}>Juntar</Botao>
          </div>
        </div>

        {escolhidos.length > 2 && (
          <div className="mt-3 rounded-xl bg-laranja/10 px-3 py-2.5 text-[12px] leading-relaxed text-laranja">
            Escolheste {escolhidos.length}. A app é para a parte difícil, não para a tarde toda —
            com mais de dois, a sessão fica longa e deixa de se cumprir.
          </div>
        )}

        <Botao tom="forte" className={"mt-5 w-full " + (escolhidos.length ? "" : "opacity-40")}
               disabled={!escolhidos.length} onClick={() => setPasso("mesa")}>
          Continuar
        </Botao>
      </Envelope>
    );
  }

  if (passo === "mesa") {
    const pronto = mesa.length >= MESA.length;
    return (
      <Envelope aoSair={aoSair} titulo="Preparar a mesa">
        <div className="text-[14px] leading-relaxed text-sec">
          Isto leva um minuto e poupa vinte. Toca em cada coisa quando estiver feita.
        </div>
        <div className="mt-4 space-y-1.5">
          {MESA.map((m, i) => {
            const feito = mesa.includes(i);
            return (
              <button key={i} onClick={() => setMesa((l) => feito ? l.filter((x) => x !== i) : [...l, i])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
        <Botao tom="forte" className={"mt-6 w-full " + (pronto ? "" : "opacity-40")}
               disabled={!pronto} onClick={() => setPasso("previsao")}>Está tudo pronto</Botao>
      </Envelope>
    );
  }

  if (passo === "previsao") {
    const total = escolhidos.length * dados.config.bloco + (escolhidos.length - 1) * dados.config.pausa;
    return (
      <Envelope aoSair={aoSair} titulo="Antes de começar">
        <div className="text-center text-[19px] font-semibold text-texto">
          Achas que acabas dentro do tempo?
        </div>
        <div className="mt-1 text-center text-[13px] text-sec">
          {escolhidos.length === 1 ? "Um bloco" : `${escolhidos.length} blocos`} de {dados.config.bloco} minutos.
          Acaba por volta das {paraHora(agoraMinutos() + total)}.
        </div>
        <div className="mt-6 flex gap-3">
          {[["acaba", "👍", "Acho que sim"], ["nao", "🤔", "Não sei"]].map(([v, e, t]) => (
            <button key={v} onClick={() => { gravar({ previsao: v }); comecar(); }}
              className="flex flex-1 flex-col items-center gap-2 rounded-2xl border border-contorno bg-sup py-6 transicao active:bg-sup2">
              <span className="text-[38px] leading-none">{e}</span>
              <span className="text-[14px] text-texto">{t}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 text-center text-[12px] leading-relaxed text-rot">
          Não há resposta certa e isto não conta para nada. É só para depois veres o que achavas.
        </div>
      </Envelope>
    );
  }

  if (passo === "bloco") {
    const t = escolhidos[bloco];
    const d = t ? disciplinaPorId(dados, t.disciplinaId) : null;
    const cor = d ? d.cor : TIJOLO;
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-fundo">
        <div className="flex items-center justify-between px-4 pt-4">
          <button className="px-2 py-1 text-[13px] text-rot" onClick={aoSair}>Sair</button>
          <div className="text-[12px] text-sec">
            {escolhidos.length > 1 ? `Bloco ${bloco + 1} de ${escolhidos.length}` : "A trabalhar"}
          </div>
          <span className="w-10" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8">
          <Ponto cor={cor} className="h-4 w-4" />
          <div className="text-center">
            <div className="text-[26px] font-semibold text-texto">{d ? d.nome : "Trabalho"}</div>
            {t && t.texto && <div className="mt-1 text-[15px] text-sec">{t.texto}</div>}
          </div>
          {dados.config.mostrarBarra && (
            <div className="w-full max-w-[320px]"><Barra fracao={restam / (dados.config.bloco * 60)} cor={cor} /></div>
          )}
        </div>

        <div className="px-6 pb-8">
          <Botao tom="forte" className="w-full" onClick={() => { fim.current = Date.now(); setRestam(0); }}>
            Já acabei este
          </Botao>
          <div className="mt-3 text-center text-[12px] text-rot">
            Quando o tempo acabar, este bloco acaba — mesmo por acabar.
          </div>
        </div>
      </div>
    );
  }

  if (passo === "pausa") {
    return (
      <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-fundo">
        <div className="px-6 pt-8 text-center">
          <Rotulo>Pausa</Rotulo>
          <div className="mt-2 text-[34px] font-semibold text-texto">{mmss(restam)}</div>
        </div>
        <div className="mx-auto w-full max-w-[420px] px-6 py-6">
          <div className="rounded-2xl border border-contorno bg-sup p-4">
            <div className="text-[13px] font-semibold text-turquesa">Podes</div>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
              {PAUSA_PODE.map((x) => <div key={x} className="text-[13px] text-texto">· {x}</div>)}
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-contorno bg-sup p-4">
            <div className="text-[13px] font-semibold text-magenta">Não podes</div>
            <div className="mt-2 space-y-1">
              {PAUSA_NAO_PODE.map((x) => <div key={x} className="text-[13px] text-texto">· {x}</div>)}
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
            Um ecrã não descansa a atenção: captura-a. Depois de cinco minutos de vídeos, voltar
            custa muito mais do que depois de cinco minutos a andar pela cozinha.
          </div>
          <Botao className="mt-4 w-full" onClick={() => { fim.current = Date.now(); setRestam(0); }}>
            Voltar já ao trabalho
          </Botao>
        </div>
      </div>
    );
  }

  return <Fim dados={dados} data={data} atualizar={atualizar} aoSair={aoSair} />;
}

function Envelope({ titulo, aoSair, children }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-fundo">
      <div className="sticky top-0 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
        <div className="text-[15px] font-semibold text-texto">{titulo}</div>
        <button className="px-2 py-1 text-[14px] text-sec" onClick={aoSair}>Sair</button>
      </div>
      <div className="mx-auto w-full max-w-[460px] px-4 py-5">{children}</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   O FIM
   A pergunta do porquê é À CRIANÇA e NÃO TEM CONSEQUÊNCIA NENHUMA. Se tivesse,
   tornava-se um formulário de desculpas e deixava de valer nada. E o carimbo
   já foi ganho antes de ela responder: não há veredicto de esforço, nem do
   adulto nem da app.
   -------------------------------------------------------------------------- */
const PORQUES = [
  { id: "dificil", t: "Era difícil" },
  { id: "muito", t: "Era muito" },
  { id: "comecar", t: "Custou-me começar" },
];

function Carta({ carta, grande, podeTrocar, aoTrocar, cor }) {
  return (
    <div className="mt-6 w-full">
      <Rotulo className="text-center">{grande ? "O super prémio é" : "O prémio de hoje é"}</Rotulo>
      <div className="mt-3 rounded-3xl border-2 px-5 py-7 text-center subir"
           style={{ borderColor: cor, background: cor + "12" }}>
        <div className="text-[19px] font-semibold leading-snug text-texto">{carta.t}</div>
        <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-rot">{FAMILIAS[carta.f]}</div>
      </div>
      {podeTrocar ? (
        <button onClick={aoTrocar} className="mt-3 block w-full py-2 text-center text-[13px] text-sec">
          Adulto: tirar outra carta
        </button>
      ) : (
        <div className="mt-3 text-center text-[12px] text-rot">É esta.</div>
      )}
    </div>
  );
}

function Fim({ dados, data, atualizar, aoSair }) {
  const s = sessaoDe(dados, data);
  const cartao = dados.cartao || [];
  const cheio = cartao.length >= dados.config.carimbosPorCartao;
  const [cartaGrande, setCartaGrande] = useState(null);
  const [trocasGrande, setTrocasGrande] = useState(0);
  const tirou = useRef(false);

  /* tira a carta do dia uma vez */
  useEffect(() => {
    if (s.carta || tirou.current) return;
    tirou.current = true;
    atualizar((d) => {
      const c = tirarCarta(d, false);
      if (!c) return;
      const usadas = [...(d.baralho.pequenoUsadas || []), c.id];
      const baralho = baralhoDe(d, false);
      d.baralho = { ...d.baralho, pequenoUsadas: usadas.length >= baralho.length ? [] : usadas };
      d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), carta: c } };
    });
  }, []);

  /* se o cartão ficou cheio, tira a carta grande e recomeça o cartão */
  /* A carta é escolhida FORA do mutador: o mutador de `atualizar` corre dentro
     do setState e só é executado no render seguinte, por isso um valor
     atribuído lá dentro chega vazio a quem o lê logo a seguir. */
  useEffect(() => {
    if (!cheio || cartaGrande) return;
    const c = tirarCarta(dados, true);
    if (!c) return;
    setCartaGrande(c);
    atualizar((d) => {
      const usadas = [...(d.baralho.grandeUsadas || []), c.id];
      const baralho = baralhoDe(d, true);
      d.baralho = { ...d.baralho, grandeUsadas: usadas.length >= baralho.length ? [] : usadas };
      d.cartoesCompletos = [...(d.cartoesCompletos || []), { data, premio: c.t }];
      d.cartao = [];
    });
  }, [cheio]);

  function trocarPequena() {
    atualizar((d) => {
      const atual = sessaoDe(d, data);
      const c = tirarCarta(d, false, atual.carta && atual.carta.id);
      if (!c) return;
      d.baralho = { ...d.baralho, pequenoUsadas: [...(d.baralho.pequenoUsadas || []), c.id] };
      d.sessoes = { ...d.sessoes, [data]: { ...atual, carta: c, trocas: (atual.trocas || 0) + 1 } };
    });
  }
  function trocarGrande() {
    const c = tirarCarta(dados, true, cartaGrande && cartaGrande.id);
    if (!c) return;
    setCartaGrande(c); setTrocasGrande((n) => n + 1);
    atualizar((d) => {
      d.baralho = { ...d.baralho, grandeUsadas: [...(d.baralho.grandeUsadas || []), c.id] };
      d.cartoesCompletos = d.cartoesCompletos.map((x, i) =>
        i === d.cartoesCompletos.length - 1 ? { ...x, premio: c.t } : x);
    });
  }
  function responder(campos) {
    atualizar((d) => { d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), ...campos } }; });
  }

  const carimbosMostrar = cartaGrande ? Array.from({ length: dados.config.carimbosPorCartao },
    (_, i) => ({ disciplinaId: null, aHoras: false })) : cartao;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-fundo">
      <div className="mx-auto w-full max-w-[460px] px-5 py-8">
        <div className="text-center">
          <div className="text-[26px] font-semibold text-texto">Acabou o tempo.</div>
          <div className="mt-1.5 text-[15px] text-sec">
            Cumpriste o combinado: começaste e paraste. Isso é que conta.
          </div>
        </div>

        <div className="mt-7">
          <Rotulo className="text-center">O teu cartão</Rotulo>
          <div className="mx-auto mt-3 max-w-[280px]">
            <CartaoCarimbos carimbos={carimbosMostrar} total={dados.config.carimbosPorCartao} dados={dados} />
          </div>
          <div className="mt-2 text-center text-[13px] text-sec">
            {cartaGrande ? "O cartão ficou cheio." : `${cartao.length} de ${dados.config.carimbosPorCartao} carimbos`}
          </div>
        </div>

        {s.acabouTudo === null ? (
          <div className="mt-8">
            <div className="text-center text-[17px] font-semibold text-texto">Acabaste tudo?</div>
            <div className="mt-3 flex gap-3">
              <Botao tom="forte" className="flex-1" onClick={() => responder({ acabouTudo: true })}>Sim</Botao>
              <Botao className="flex-1" onClick={() => responder({ acabouTudo: false })}>Ainda não</Botao>
            </div>
          </div>
        ) : s.acabouTudo === false && !s.porque ? (
          <div className="mt-8">
            <div className="text-center text-[17px] font-semibold text-texto">Ficou por acabar porquê?</div>
            <div className="mt-3 space-y-2">
              {PORQUES.map((p) => (
                <Botao key={p.id} className="w-full" onClick={() => responder({ porque: p.id })}>{p.t}</Botao>
              ))}
            </div>
            <div className="mt-3 text-center text-[12px] leading-relaxed text-rot">
              Isto não muda nada no cartão — o carimbo já é teu. É só para se perceber o que ajuda.
            </div>
          </div>
        ) : (
          <>
            {s.carta && (
              <Carta carta={s.carta} cor={TIJOLO} podeTrocar={(s.trocas || 0) < 1}
                     aoTrocar={trocarPequena} />
            )}
            {cartaGrande && (
              <Carta carta={cartaGrande} grande cor="#D9A008" podeTrocar={trocasGrande < 1}
                     aoTrocar={trocarGrande} />
            )}
            <Botao tom="forte" className="mt-7 w-full" onClick={aoSair}>Fechar</Botao>
          </>
        )}

        <Assinatura className="mt-8" />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   VISTA DA CRIANÇA
   -------------------------------------------------------------------------- */
function VistaCrianca({ dados, data, aoComecar, aoAdultos }) {
  const s = sessaoDe(dados, data);
  const cartao = dados.cartao || [];
  const feito = s.terminou;

  return (
    <div className="px-5 py-6">
      {!dados.disciplinas.length ? (
        <Cartao className="px-5 py-6 text-center">
          <div className="text-[16px] text-texto">Ainda não há disciplinas escritas.</div>
          <div className="mt-1.5 text-[13px] text-sec">Escrevem-se na área dos adultos, na consulta.</div>
          <Botao tom="forte" className="mt-4 w-full" onClick={aoAdultos}>Área dos adultos</Botao>
        </Cartao>
      ) : (
        <button onClick={aoComecar}
          className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 px-6 py-9 transicao active:scale-[0.98]"
          style={{ borderColor: TIJOLO, background: TIJOLO + "0F" }}>
          <svg viewBox="0 0 100 100" width="56" height="56" aria-hidden="true">
            <g stroke={TIJOLO} strokeWidth="9" strokeLinecap="round"><path d="M30 20h40M30 80h40" /></g>
            <path d="M34 24h32L50 50z" fill={TIJOLO} />
            <path d="M34 76h32L50 50z" fill={TIJOLO} />
          </svg>
          <div className="text-[22px] font-semibold text-texto">
            {feito ? "Já está feito hoje" : "Começar"}
          </div>
          {!feito && (
            <div className="text-[13px] text-sec">Combinado para as {dados.config.horaCombinada}</div>
          )}
        </button>
      )}

      <div className="mt-6">
        <Rotulo>O teu cartão</Rotulo>
        <div className="mt-3"><CartaoCarimbos carimbos={cartao} total={dados.config.carimbosPorCartao} dados={dados} /></div>
        <div className="mt-2 text-[13px] text-sec">
          {cartao.length} de {dados.config.carimbosPorCartao} carimbos.
          {cartao.length < dados.config.carimbosPorCartao && " Cartão cheio, super prémio."}
        </div>
      </div>

      {(dados.cartoesCompletos || []).length > 0 && (
        <div className="mt-7">
          <Rotulo>Os cartões que já encheste</Rotulo>
          <div className="mt-2 space-y-1.5">
            {[...dados.cartoesCompletos].reverse().slice(0, 6).map((c, i) => (
              <div key={i} className="rounded-xl bg-sup2 px-3 py-2">
                <div className="text-[13px] text-texto">{c.premio}</div>
                <div className="text-[11px] text-rot">{dataPorExtenso(c.data)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={aoAdultos} className="mt-7 block w-full py-2 text-center text-[12px] text-rot">
        Área dos adultos
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------------
   RESUMO
   O melhor dado desta ferramenta é o TEMPO ATÉ COMEÇAR, e deriva-se sozinho:
   é a distância entre a hora combinada e a hora a que o primeiro bloco arrancou.
   Zero carga para a família.

   Um sinal que a app não pode dar e a psicóloga pode: uma criança que
   sistematicamente não acaba dentro do tempo pode estar com dificuldade de
   aprendizagem, não com falta de vontade. A app nunca o diz.
   -------------------------------------------------------------------------- */
function sessoesFeitas(dados, hoje) {
  return Object.keys(dados.sessoes || {})
    .filter((d) => d <= hoje && dados.sessoes[d].inicioEm)
    .sort();
}

function mediana(l) {
  if (!l.length) return null;
  const s = [...l].sort((a, b) => a - b), m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function gerarResumo(dados, hoje) {
  const L = [];
  const nome = (dados.config.nome || "").trim();
  L.push("OS TRABALHOS DE CASA — RESUMO");
  if (nome) L.push(`De ${nome}.`);
  L.push(`Gerado a ${dataPorExtenso(hoje)}. Registos desde ${dataPorExtenso(dados.criadoEm || hoje)}.`);
  L.push("");

  const dias = sessoesFeitas(dados, hoje);
  const abertas = Object.keys(dados.aberturas || {}).filter((d) => d < hoje);

  L.push("SESSÕES");
  if (!dias.length) {
    L.push("Ainda não há sessões registadas.");
  } else {
    const ateAoFim = dias.filter((d) => dados.sessoes[d].terminou).length;
    L.push(`Foram feitas ${dias.length} sessões em ${abertas.length || dias.length} dias em que a app foi aberta.`);
    L.push(`Chegaram ao fim ${ateAoFim} de ${dias.length}.`);
    L.push(`Blocos de ${dados.config.bloco} minutos, com pausas de ${dados.config.pausa}.`);
  }
  L.push("");

  if (dias.length) {
    const atrasos = dias.map((d) => {
      const s = dados.sessoes[d];
      const i = new Date(s.inicioEm);
      return (i.getHours() * 60 + i.getMinutes()) - emMinutos(dados.config.horaCombinada);
    });
    L.push("TEMPO ATÉ COMEÇAR");
    L.push(`Hora combinada: ${dados.config.horaCombinada}.`);
    const med = mediana(atrasos);
    L.push(med <= 0
      ? `Costuma começar à hora ou antes (mediana de ${Math.abs(med)} minutos antes).`
      : `Mediana de ${med} minutos depois da hora combinada.`);
    const aHoras = dias.filter((d) => comecouAHoras(dados, dados.sessoes[d])).length;
    L.push(`Começou dentro dos quinze minutos combinados em ${aHoras} de ${dias.length} sessões.`);
    L.push("");

    const naoAcabou = dias.filter((d) => dados.sessoes[d].acabouTudo === false);
    L.push("O QUE FICOU POR ACABAR");
    L.push(`Ficou trabalho por acabar em ${naoAcabou.length} de ${dias.length} sessões.`);
    if (naoAcabou.length) {
      const c = {};
      naoAcabou.forEach((d) => { const p = dados.sessoes[d].porque; if (p) c[p] = (c[p] || 0) + 1; });
      const ditos = PORQUES.filter((p) => c[p.id]).map((p) => `${p.t.toLowerCase()} ${c[p.id]}`);
      if (ditos.length) L.push("O que a criança disse: " + ditos.join(", ") + ".");
      const porDisc = {};
      naoAcabou.forEach((d) => {
        (dados.sessoes[d].tpcs || []).filter((t) => t.comApp).forEach((t) => {
          const x = disciplinaPorId(dados, t.disciplinaId);
          if (x) porDisc[x.nome] = (porDisc[x.nome] || 0) + 1;
        });
      });
      const ord = Object.entries(porDisc).sort((a, b) => b[1] - a[1]).slice(0, 3);
      if (ord.length) L.push("Em que disciplinas: " + ord.map(([n, k]) => `${n} ${k}x`).join(", ") + ".");
    }
    L.push("");

    const comPrev = dias.filter((d) => dados.sessoes[d].previsao && dados.sessoes[d].acabouTudo !== null);
    if (comPrev.length) {
      const acertou = comPrev.filter((d) => {
        const s = dados.sessoes[d];
        return (s.previsao === "acaba") === (s.acabouTudo === true);
      }).length;
      L.push("O QUE ELA ACHAVA ANTES DE COMEÇAR");
      L.push(`Em ${comPrev.length} sessões com resposta, o que achava bateu certo com o que aconteceu em ${acertou}.`);
      L.push("");
    }
  }

  L.push("O CARTÃO");
  L.push(`Cartões cheios: ${(dados.cartoesCompletos || []).length}. No cartão atual: ${(dados.cartao || []).length} de ${dados.config.carimbosPorCartao} carimbos.`);
  L.push("(O carimbo ganha-se por começar e parar no tempo combinado, nunca por acabar o trabalho.)");
  L.push("");
  L.push("(As contagens acima medem utilização da app nos dias em que ela foi aberta, não a capacidade da criança.)");
  L.push("");
  L.push("—");
  L.push("Os trabalhos de casa sem guerra · " + AUTORIA);
  return L.filter((x, i) => !(x === "" && L[i - 1] === "")).join("\n");
}

/* --------------------------------------------------------------------------
   ÁREA DOS ADULTOS
   -------------------------------------------------------------------------- */
function EditorBaralho({ dados, atualizar, grande }) {
  const chave = grande ? "grande" : "pequeno";
  const base = grande ? BARALHO_GRANDE : BARALHO_PEQUENO;
  const fora = (dados.cartasDesligadas || {})[chave] || [];
  const extra = [];
  ["ecras", "doces"].forEach((k) => CARTAS_EXTRA[k]
    .filter((c) => !!c.grande === !!grande).forEach((c) => extra.push({ ...c, grupo: k })));

  function alternar(id) {
    atualizar((d) => {
      const l = d.cartasDesligadas[chave] || [];
      d.cartasDesligadas = { ...d.cartasDesligadas,
        [chave]: l.includes(id) ? l.filter((x) => x !== id) : [...l, id] };
    });
  }

  const ativas = baralhoDe(dados, grande).length;

  return (
    <div>
      <div className="text-[13px] leading-relaxed text-sec">
        {ativas} cartas no baralho. Desligar uma carta tira-a do baralho para sempre — é o que evita
        andar a trocar de carta à frente da criança.
      </div>
      {Object.keys(FAMILIAS).map((f) => {
        const cartas = base.filter((c) => c.f === f);
        if (!cartas.length) return null;
        return (
          <div key={f} className="mt-4">
            <Rotulo>{FAMILIAS[f]}</Rotulo>
            <div className="mt-1.5 space-y-1">
              {cartas.map((c) => {
                const desligada = fora.includes(c.id);
                return (
                  <button key={c.id} onClick={() => alternar(c.id)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transicao active:bg-sup2">
                    <span className={"mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white " +
                      (desligada ? "border-contorno" : "border-transparent")}
                      style={desligada ? {} : { background: TIJOLO }}>{desligada ? "" : "✓"}</span>
                    <span className={"text-[13px] leading-snug " + (desligada ? "text-rot line-through" : "text-texto")}>{c.t}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="mt-5 rounded-xl border border-contorno p-3">
        <Rotulo>Desligadas por omissão</Rotulo>
        <div className="mt-2 space-y-3">
          {["ecras", "doces"].map((k) => (
            <div key={k}>
              <button onClick={() => atualizar((d) => {
                d.cartasExtra = { ...d.cartasExtra, [k]: !d.cartasExtra[k] }; })}
                className="flex w-full items-start gap-2.5 text-left">
                <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                  (dados.cartasExtra[k] ? "border-transparent" : "border-contorno")}
                  style={dados.cartasExtra[k] ? { background: TIJOLO } : {}}>{dados.cartasExtra[k] ? "✓" : ""}</span>
                <span className="text-[13px] text-texto">
                  {k === "ecras" ? "Cartas com ecrãs" : "Cartas com doces ou compras"}
                  <span className="block text-[12px] text-rot">
                    {k === "ecras"
                      ? "Ficam de fora por omissão: os ecrãs estragam a hora de deitar, que é o que a Rotina está a tentar arrumar."
                      : "Ficam de fora por omissão: usar comida como reforço tem custos que se decidem caso a caso."}
                  </span>
                </span>
              </button>
              {dados.cartasExtra[k] && (
                <div className="mt-1.5 space-y-0.5 pl-7">
                  {extra.filter((c) => c.grupo === k).map((c) => (
                    <div key={c.id} className="text-[12px] text-sec">· {c.t}</div>
                  ))}
                  {!extra.filter((c) => c.grupo === k).length && (
                    <div className="text-[12px] text-rot">(nenhuma neste baralho)</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeccaoDisciplinas({ dados, atualizar }) {
  const [nova, setNova] = useState("");
  function juntar() {
    if (!nova.trim()) return;
    atualizar((d) => {
      d.disciplinas = [...d.disciplinas, { id: novoId(), nome: nova.trim(),
        cor: CORES[d.disciplinas.length % CORES.length] }];
    });
    setNova("");
  }
  function remover(id) {
    atualizar((d) => { d.disciplinas = d.disciplinas.filter((x) => x.id !== id); });
  }
  return (
    <div>
      <div className="space-y-1">
        {dados.disciplinas.map((d) => (
          <div key={d.id} className="flex items-center gap-2.5 rounded-xl bg-sup2 px-3 py-2.5">
            <Ponto cor={d.cor} />
            <span className="flex-1 text-[14px] text-texto">{d.nome}</span>
            <button className="px-1 text-[13px] text-magenta" onClick={() => remover(d.id)}>×</button>
          </div>
        ))}
        {!dados.disciplinas.length && <Vazio>Ainda não há disciplinas.</Vazio>}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
          placeholder="Matemática, Português…" value={nova}
          onChange={(e) => setNova(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") juntar(); }} />
        <Botao tom="forte" onClick={juntar}>Juntar</Botao>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SUGESTÃO DE AJUSTE DO BLOCO
   O número inicial é convenção declarada; o número que fica é empírico para
   esta criança. A app sugere, o adulto decide — a app nunca muda nada sozinha.
   -------------------------------------------------------------------------- */
function sugestaoBloco(dados, hoje) {
  const dias = sessoesFeitas(dados, hoje).slice(-6);
  if (dias.length < 4) return null;
  const acabou = dias.filter((d) => dados.sessoes[d].acabouTudo === true).length;
  const dificil = dias.filter((d) => dados.sessoes[d].porque === "dificil"
    || dados.sessoes[d].porque === "muito").length;
  if (acabou >= dias.length - 1) {
    return { sentido: "subir", texto: `Nas últimas ${dias.length} sessões acabou quase sempre dentro do tempo. Talvez o bloco possa subir cinco minutos.` };
  }
  if (dificil >= Math.ceil(dias.length * 0.7)) {
    return { sentido: "descer", texto: `Nas últimas ${dias.length} sessões ficou quase sempre trabalho por acabar. Talvez o bloco esteja longo — ou o trabalho a mais para o tempo que há.` };
  }
  return null;
}

function SeccaoCopia({ dados, recarregar }) {
  const [colado, setColado] = useState("");
  const [aviso, setAviso] = useState("");
  function exportar() {
    const b = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `trabalhos-de-casa-${hojeLogico()}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setAviso("Ficheiro guardado.");
  }
  async function restaurar(t) {
    try {
      const d = JSON.parse(t);
      if (!d || typeof d !== "object" || !("disciplinas" in d)) throw new Error();
      await escreverArquivo(d); recarregar(); setAviso("Restaurado."); setColado("");
    } catch (e) { setAviso("Esse texto não é uma cópia desta app."); }
  }
  function ficheiro(ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader(); r.onload = () => restaurar(String(r.result)); r.readAsText(f);
  }
  return (
    <div className="space-y-4">
      <div className="text-[13px] leading-relaxed text-sec">
        Tudo fica só neste telemóvel. Se o aparelho se perder ou for trocado, os carimbos perdem-se.
      </div>
      <Botao className="w-full" onClick={exportar}>Guardar uma cópia</Botao>
      <div>
        <Rotulo>Restaurar</Rotulo>
        <input type="file" accept="application/json,.json" onChange={ficheiro}
          className="mt-2 w-full text-[13px] text-sec file:mr-3 file:rounded-lg file:border file:border-contorno file:bg-sup2 file:px-3 file:py-2 file:text-[13px] file:text-texto" />
        <textarea rows="3" value={colado} onChange={(e) => setColado(e.target.value)}
          placeholder="ou cola aqui o conteúdo da cópia"
          className="mt-2 w-full rounded-xl border border-contorno bg-sup px-3 py-2 text-[13px] text-texto placeholder:text-rot outline-none focus:border-magenta" />
        {colado.trim() && (
          <Botao tom="perigo" className="mt-2 w-full" onClick={() => restaurar(colado)}>
            Substituir tudo pelo que está aqui
          </Botao>
        )}
      </div>
      {aviso && <div className="text-[13px] text-turquesa">{aviso}</div>}
    </div>
  );
}

function FolhaResumo({ dados, hoje, aoFechar }) {
  const [copiado, setCopiado] = useState(false);
  const texto = useMemo(() => gerarResumo(dados, hoje), [dados, hoje]);
  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); } catch (e) {}
  }
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-texto/30" onClick={aoFechar} />
      <div className="relative max-h-[88vh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-fundo sm:rounded-3xl subir">
        <div className="sticky top-0 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
          <div className="text-[15px] font-semibold text-texto">Resumo</div>
          <button className="px-2 py-1 text-[14px] text-sec" onClick={aoFechar}>Fechar</button>
        </div>
        <div className="px-4 py-4">
          <div className="text-[13px] leading-relaxed text-sec">
            Leia primeiro e decida depois. A app não conhece o contacto da psicóloga e nunca envia
            nada sozinha.
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-contorno bg-sup p-3 text-[12.5px] leading-relaxed text-texto">
{texto}
          </pre>
          <Botao tom="forte" className="mt-3 w-full" onClick={copiar}>
            {copiado ? "Copiado" : "Copiar o texto"}
          </Botao>
          <Assinatura className="mt-4" />
        </div>
      </div>
    </div>
  );
}

function VistaAdultos({ dados, hoje, atualizar, recarregar, aoSair }) {
  const [aberta, setAberta] = useState("disciplinas");
  const [resumo, setResumo] = useState(false);
  const alternar = (k) => setAberta((a) => (a === k ? null : k));
  const cfg = dados.config;
  const mudar = (c) => atualizar((d) => { d.config = { ...d.config, ...c }; });
  const sugestao = sugestaoBloco(dados, hoje);

  return (
    <div className="px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <Rotulo>Área dos adultos</Rotulo>
        <button className="text-[13px] font-medium" style={{ color: TIJOLO }} onClick={aoSair}>
          Voltar à criança
        </button>
      </div>

      <div className="space-y-2.5">
        <Seccao titulo="Disciplinas" resumo={`${dados.disciplinas.length} escritas`}
                aberta={aberta === "disciplinas"} aoAlternar={() => alternar("disciplinas")}>
          <SeccaoDisciplinas dados={dados} atualizar={atualizar} />
        </Seccao>

        <Seccao titulo="O tempo" resumo={`blocos de ${cfg.bloco} min · começa às ${cfg.horaCombinada}`}
                aberta={aberta === "tempo"} aoAlternar={() => alternar("tempo")}>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <Campo etiqueta="Nome (opcional)" value={cfg.nome}
                     onChange={(e) => mudar({ nome: e.target.value })} />
              <div>
                <div className="mb-1 text-[12px] text-sec">Idade</div>
                <input type="number" min="5" max="14" value={cfg.idade}
                  onChange={(e) => {
                    const i = Math.max(5, Math.min(14, Number(e.target.value) || 8));
                    mudar({ idade: i, bloco: blocoSugerido(i) });
                  }}
                  className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto outline-none focus:border-magenta" />
              </div>
            </div>

            <div>
              <div className="mb-1 text-[12px] text-sec">Hora combinada para começar</div>
              <input type="time" value={cfg.horaCombinada}
                onChange={(e) => mudar({ horaCombinada: e.target.value })}
                className="rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto outline-none focus:border-magenta" />
            </div>

            <div>
              <Rotulo>Bloco de trabalho</Rotulo>
              <div className="mt-2 flex gap-2">
                {[10, 15, 20, 25].map((m) => (
                  <button key={m} onClick={() => mudar({ bloco: m })}
                    className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                      (cfg.bloco === m ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                    style={cfg.bloco === m ? { background: TIJOLO } : {}}>{m}</button>
                ))}
              </div>
              <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
                Para {cfg.idade} anos, o ponto de partida é {blocoSugerido(cfg.idade)} minutos.
                É uma orientação, não uma medida: o tempo depende muito mais da dificuldade da
                tarefa e do estado da criança do que da idade. Afina-se com o que acontece nesta.
              </div>
            </div>

            {sugestao && (
              <div className="rounded-xl px-3 py-3 text-[12px] leading-relaxed"
                   style={{ background: "#D9700815", color: "#D97008" }}>
                {sugestao.texto}
                <div className="mt-2 flex gap-2">
                  <Botao className="flex-1" onClick={() => mudar({
                    bloco: Math.max(5, Math.min(40, cfg.bloco + (sugestao.sentido === "subir" ? 5 : -5))) })}>
                    {sugestao.sentido === "subir" ? "Subir 5 min" : "Descer 5 min"}
                  </Botao>
                  <Botao tom="linha" className="flex-1" onClick={() => {}}>Deixar como está</Botao>
                </div>
              </div>
            )}

            <div>
              <Rotulo>Pausa entre blocos</Rotulo>
              <div className="mt-2 flex gap-2">
                {[3, 5, 10].map((m) => (
                  <button key={m} onClick={() => mudar({ pausa: m })}
                    className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                      (cfg.pausa === m ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                    style={cfg.pausa === m ? { background: TIJOLO } : {}}>{m} min</button>
                ))}
              </div>
            </div>

            <button onClick={() => mudar({ mostrarBarra: !cfg.mostrarBarra })}
              className="flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
              <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                (cfg.mostrarBarra ? "border-transparent" : "border-contorno")}
                style={cfg.mostrarBarra ? { background: TIJOLO } : {}}>{cfg.mostrarBarra ? "✓" : ""}</span>
              <span className="text-[13px] text-texto">
                Mostrar a barra que encolhe
                <span className="block text-[12px] text-rot">
                  Sem números, porque um cronómetro em dígitos é ansiogénico em quem já está ansioso.
                  Se mesmo assim a barra puser pressão, desligue-se: ficam só os blocos.
                </span>
              </span>
            </button>
          </div>
        </Seccao>

        <Seccao titulo="O cartão e os prémios"
                resumo={`${(dados.cartao || []).length} de ${cfg.carimbosPorCartao} carimbos`}
                aberta={aberta === "cartao"} aoAlternar={() => alternar("cartao")}>
          <div className="space-y-5">
            <div>
              <div className="mb-1 text-[12px] text-sec">Carimbos até ao super prémio</div>
              <input type="number" min="4" max="20" value={cfg.carimbosPorCartao}
                onChange={(e) => mudar({ carimbosPorCartao: Math.max(4, Math.min(20, Number(e.target.value) || 8)) })}
                className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-magenta" />
            </div>
            <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
              O carimbo ganha-se por <span className="font-semibold">começar e parar no tempo combinado</span>,
              nunca por acabar o trabalho. Uma criança que não acabou porque o exercício era difícil
              ganha o carimbo na mesma — não há veredicto de esforço, nem do adulto nem da app.
              <br /><br />
              A estrela dourada aparece quando começou dentro dos quinze minutos da hora combinada.
              Não tira nada a ninguém: só acrescenta.
              <br /><br />
              Se a família também usa o Pontos em Família: os trabalhos pagam-se aqui, ou entram como
              meta lá, nunca as duas coisas.
            </div>
            <div>
              <Rotulo>O cartão de agora</Rotulo>
              <div className="mt-2 max-w-[260px]">
                <CartaoCarimbos carimbos={dados.cartao || []} total={cfg.carimbosPorCartao} dados={dados} />
              </div>
            </div>
          </div>
        </Seccao>

        <Seccao titulo="Baralho do prémio do dia" resumo={`${baralhoDe(dados, false).length} cartas`}
                aberta={aberta === "bp"} aoAlternar={() => alternar("bp")}>
          <EditorBaralho dados={dados} atualizar={atualizar} grande={false} />
        </Seccao>

        <Seccao titulo="Baralho do super prémio" resumo={`${baralhoDe(dados, true).length} cartas`}
                aberta={aberta === "bg"} aoAlternar={() => alternar("bg")}>
          <EditorBaralho dados={dados} atualizar={atualizar} grande={true} />
        </Seccao>

        <Seccao titulo="Cópia de segurança" resumo="guardar e restaurar"
                aberta={aberta === "copia"} aoAlternar={() => alternar("copia")}>
          <SeccaoCopia dados={dados} recarregar={recarregar} />
        </Seccao>

        <Cartao className="px-4 py-4">
          <Rotulo>Para a consulta</Rotulo>
          <div className="mt-1.5 text-[13px] text-sec">
            Um texto com o tempo que costuma levar até começar e onde o trabalho costuma parar.
          </div>
          <Botao tom="forte" className="mt-3 w-full" onClick={() => setResumo(true)}>Fazer o resumo</Botao>
        </Cartao>
      </div>

      {resumo && <FolhaResumo dados={dados} hoje={hoje} aoFechar={() => setResumo(false)} />}
    </div>
  );
}

/* --------------------------------------------------------------------------
   PORTA, ARRANQUE E APLICAÇÃO
   -------------------------------------------------------------------------- */
function Porta({ codigo, aoEntrar, aoSair }) {
  const [t, setT] = useState(""), [erro, setErro] = useState(false);
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6">
      <Rotulo>Área dos adultos</Rotulo>
      <input inputMode="numeric" autoFocus value={t} maxLength="4"
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "").slice(0, 4);
          setT(v); setErro(false);
          if (v.length === 4) { if (v === codigo) aoEntrar(); else { setErro(true); setT(""); } }
        }}
        className="mt-4 w-40 rounded-xl border border-contorno bg-sup px-4 py-3 text-center text-[28px] tracking-[0.4em] text-texto outline-none focus:border-magenta"
        placeholder="••••" />
      {erro && <div className="mt-2 text-[13px] text-magenta">Não é esse.</div>}
      <button className="mt-6 text-[13px] text-sec" onClick={aoSair}>Voltar</button>
    </div>
  );
}

function Arranque({ aoComecar }) {
  const [codigo, setCodigo] = useState("");
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-[420px] flex-col justify-center px-5 py-10">
      <svg viewBox="0 0 100 100" width="60" height="60" aria-hidden="true">
        <g stroke={TIJOLO} strokeWidth="9" strokeLinecap="round"><path d="M30 20h40M30 80h40" /></g>
        <path d="M34 24h32L50 50z" fill={TIJOLO} /><path d="M34 76h32L50 50z" fill={TIJOLO} />
      </svg>
      <div className="mt-4 text-[22px] font-semibold leading-tight text-texto">
        Os trabalhos de casa<br />sem guerra
      </div>
      <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-texto">
        <p>
          Isto não serve para fazer os trabalhos todos. Serve para a{" "}
          <span className="font-semibold">parte difícil</span> — a que se adia — ter uma hora para
          começar e um fim marcado.
        </p>
        <p>
          O que se ganha é por <span className="font-semibold">começar e parar</span>, nunca por
          acabar. Uma criança que não acabou porque o exercício era difícil ganha o carimbo na mesma.
        </p>
        <p>
          Fica no telemóvel de um adulto, mas <span className="font-semibold">quem toca é a criança</span>.
          Nada é enviado a ninguém e não há notificações.
        </p>
        <p className="text-sec">
          Juntem a app ao ecrã principal do telemóvel — é assim que os dados ficam seguros.
        </p>
      </div>
      <div className="mt-7">
        <Campo etiqueta="Um código de quatro algarismos para a área dos adultos"
          inputMode="numeric" maxLength="4" placeholder="1234" value={codigo}
          onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 4))} />
      </div>
      <Botao tom="forte" className={"mt-6 w-full " + (codigo.length < 4 ? "opacity-40" : "")}
             disabled={codigo.length < 4} onClick={() => aoComecar(codigo)}>Começar</Botao>
      <Assinatura className="mt-8" />
    </div>
  );
}

function App() {
  const [dados, setDados] = useState(null);
  const [vista, setVista] = useState("crianca");
  const [aSessao, setASessao] = useState(false);
  const hoje = hojeLogico();

  useEffect(() => {
    (async () => {
      const d = await lerArquivo();
      d.aberturas = { ...(d.aberturas || {}), [hoje]: true };
      setDados(d);
      await escreverArquivo(d);
    })();
  }, []);

  function atualizar(mutador) {
    setDados((anterior) => { const d = { ...anterior }; mutador(d); escreverArquivo(d); return d; });
  }
  async function recarregar() { setDados(await lerArquivo()); }

  if (!dados) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-[14px] text-rot">A abrir…</div>;
  }
  if (!dados.config.arranqueVisto) {
    return <Arranque aoComecar={(codigo) => {
      atualizar((d) => { d.config = { ...d.config, arranqueVisto: true, codigo }; });
      setVista("adultos");
    }} />;
  }
  if (aSessao) {
    return <Sessao dados={dados} data={hoje} atualizar={atualizar} aoSair={() => setASessao(false)} />;
  }

  return (
    <div className="min-h-[100dvh] bg-fundo">
      <header className="border-b border-contorno bg-sup">
        <div className="mx-auto flex max-w-[520px] items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-texto">Os trabalhos de casa sem guerra</div>
            <Assinatura className="justify-start" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[520px]">
        {vista === "crianca" && (
          <VistaCrianca dados={dados} data={hoje} aoComecar={() => setASessao(true)}
                        aoAdultos={() => setVista("porta")} />
        )}
        {vista === "porta" && (
          <Porta codigo={dados.config.codigo} aoEntrar={() => setVista("adultos")}
                 aoSair={() => setVista("crianca")} />
        )}
        {vista === "adultos" && (
          <VistaAdultos dados={dados} hoje={hoje} atualizar={atualizar}
                        recarregar={recarregar} aoSair={() => setVista("crianca")} />
        )}
      </main>

      <footer className="mx-auto max-w-[520px] px-4 pb-8 pt-4">
        <Assinatura />
        <div className="mt-1 text-center text-[11px] text-rot">versão {VERSAO}</div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);
