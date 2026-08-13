/* ===========================================================================
   ROTINA DA MANHÃ E DA NOITE — versão 1.0
   Ricardina Correia · Psicologia Pediátrica

   Ferramenta clínica. Dos 3 aos 10 anos. Vive no telemóvel do adulto, mas
   quem toca é a criança. Duas vistas: a da criança abre por omissão, a dos
   adultos abre-se com um código.

   O alvo não é a criança: é o número de ordens que o adulto dá por manhã.
   A rotina passa a ser a autoridade, em vez da voz do adulto.
   =========================================================================== */

const { useState, useEffect, useRef, useMemo } = React;

const VERSAO = "1.2";
const CHAVE = "rotina:v1";

/* --------------------------------------------------------------------------
   ASSINATURA
   O logótipo é um marcador de posição. Trocar apenas o conteúdo de LOGOTIPO.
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
      {LOGOTIPO}
      <span className="text-[11px] leading-tight">{AUTORIA}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SÍMBOLOS
   Desenhados à mão, um a um. Cada passo tem símbolo grande e palavra por
   baixo, sempre: aos 3 anos o símbolo é que conta e a palavra é para o adulto
   ler em voz alta; aos 10 já é a palavra que conta. A mesma interface serve as
   duas idades, sem modos paralelos e sem promoção a gerir.

   A cor é parte do símbolo: é o que uma criança que ainda não lê usa para
   distinguir os passos uns dos outros.
   -------------------------------------------------------------------------- */
const T = { strokeLinecap: "round", strokeLinejoin: "round", fill: "none", strokeWidth: 3 };

const SIMBOLOS = {
  acordar: { palavra: "Acordar", cor: "#D97008", d: (c) => (<>
    <circle cx="24" cy="27" r="7" fill={c} />
    <path d="M6 38h36M24 13v-4M12 21l-3-3M36 21l3-3" stroke={c} {...T} />
  </>)},
  chichi: { palavra: "Fazer chichi", cor: "#2E9BD6", d: (c) => (<>
    <rect x="13" y="9" width="7" height="10" rx="2" fill={c} />
    <path d="M11 22h23a11 11 0 0 1-11 11h-3l-2 6" stroke={c} {...T} />
  </>)},
  maos: { palavra: "Lavar as mãos", cor: "#12A594", d: (c) => (<>
    <path d="M12 11v9h12v5" stroke={c} {...T} />
    <path d="M12 31h24a12 12 0 0 1-24 0z" fill={c} />
  </>)},
  cara: { palavra: "Lavar a cara", cor: "#12A594", d: (c) => (<>
    <circle cx="24" cy="25" r="11" stroke={c} {...T} />
    <circle cx="20" cy="22" r="1.8" fill={c} /><circle cx="28" cy="22" r="1.8" fill={c} />
    <path d="M19 30a6 6 0 0 0 10 0" stroke={c} {...T} />
    <path d="M9 11l2 4-2 2-2-2zM39 11l2 4-2 2-2-2z" fill={c} />
  </>)},
  dentes: { palavra: "Lavar os dentes", cor: "#7B5BD6", d: (c) => (<>
    <rect x="18" y="7" width="12" height="13" rx="4" fill={c} />
    <path d="M24 20v21" stroke={c} {...T} />
    <path d="M20 12h8" stroke="#fff" {...T} strokeWidth="2.4" />
  </>)},
  pentear: { palavra: "Pentear o cabelo", cor: "#E24B78", d: (c) => (<>
    <rect x="9" y="13" width="30" height="8" rx="3" fill={c} />
    <path d="M14 21v11M20 21v11M26 21v11M32 21v11" stroke={c} {...T} />
  </>)},
  banho: { palavra: "Tomar banho", cor: "#2E9BD6", d: (c) => (<>
    <path d="M7 25h34v5a9 9 0 0 1-9 9H16a9 9 0 0 1-9-9z" fill={c} />
    <path d="M14 25V14a4 4 0 0 1 8 0" stroke={c} {...T} />
  </>)},
  tirarPijama: { palavra: "Tirar o pijama", cor: "#9B6BC9", d: (c) => (<>
    <path d="M18 14l-8 5 3 6 4-2v16h14V23l4 2 3-6-8-5-3 3h-6z" stroke={c} {...T} />
    <path d="M24 10V4M20 7l4-3 4 3" stroke={c} {...T} />
  </>)},
  roupa: { palavra: "Vestir a roupa", cor: "#E24B78", d: (c) => (<>
    <path d="M18 11l-8 5 3 6 4-2v18h14V20l4 2 3-6-8-5-3 3h-6z" fill={c} />
  </>)},
  farda: { palavra: "Vestir a farda", cor: "#2E6FB7", d: (c) => (<>
    <path d="M18 11l-8 5 3 6 4-2v18h14V20l4 2 3-6-8-5-3 3h-6z" fill={c} />
    <path d="M24 24l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff" />
  </>)},
  sapatos: { palavra: "Calçar os sapatos", cor: "#A4553A", d: (c) => (<>
    <path d="M7 29h11l6 4h13a5 5 0 0 1 5 5H7z" fill={c} />
    <path d="M7 29v-6h7v6" stroke={c} {...T} />
  </>)},
  casaco: { palavra: "Vestir o casaco", cor: "#4D8B31", d: (c) => (<>
    <path d="M18 11l-8 5 3 6 4-2v18h14V20l4 2 3-6-8-5-3 3h-6z" fill={c} />
    <path d="M24 15v23" stroke="#fff" {...T} strokeWidth="2.6" />
  </>)},
  almoco: { palavra: "Pequeno-almoço", cor: "#D97008", d: (c) => (<>
    <path d="M7 26h34a17 17 0 0 1-34 0z" fill={c} />
    <path d="M18 20c0-4 3-4 3-8M28 20c0-4 3-4 3-8" stroke={c} {...T} />
  </>)},
  medicamento: { palavra: "Tomar o medicamento", cor: "#E24B78", d: (c) => (<>
    <rect x="9" y="18" width="30" height="13" rx="6.5" stroke={c} {...T} />
    <path d="M24 18v13" stroke={c} {...T} />
    <path d="M9 24.5h15" stroke={c} strokeWidth="13" strokeLinecap="butt" opacity=".22" />
  </>)},
  lanche: { palavra: "Pôr o lanche na mochila", cor: "#C63C3C", d: (c) => (<>
    <path d="M24 18c-5-4-14 0-14 8s6 15 9 13 2-1 5-1 2 3 5 1 9-5 9-13-9-12-14-8z" fill={c} />
    <path d="M24 18v-7M24 12c3 0 5-2 5-4" stroke="#4D8B31" {...T} />
  </>)},
  mochila: { palavra: "Pegar na mochila", cor: "#7B5BD6", d: (c) => (<>
    <path d="M18 16a6 6 0 0 1 12 0" stroke={c} {...T} />
    <rect x="11" y="16" width="26" height="23" rx="7" fill={c} />
    <rect x="16" y="27" width="16" height="8" rx="3" fill="#fff" />
  </>)},
  garrafa: { palavra: "Levar a garrafa de água", cor: "#2E9BD6", d: (c) => (<>
    <rect x="20" y="5" width="8" height="6" rx="2" fill={c} />
    <path d="M18 13h12v23a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" fill={c} />
    <path d="M18 24h12" stroke="#fff" {...T} strokeWidth="2.4" />
  </>)},
  hoje: { palavra: "Levar o que é de hoje", cor: "#D9A008", d: (c) => (<>
    <path d="M24 7l5 10.2 11.3 1.6-8.2 8 1.9 11.2L24 32.7 14 38l1.9-11.2-8.2-8L19 17.2z" fill={c} />
  </>)},
  sair: { palavra: "Sair de casa", cor: "#4D8B31", d: (c) => (<>
    <path d="M11 9h15v30H11z" stroke={c} {...T} />
    <path d="M30 24h11M36 19l5 5-5 5" stroke={c} {...T} />
  </>)},

  roupaCasa: { palavra: "Vestir a roupa de casa", cor: "#7B5BD6", d: (c) => (<>
    <path d="M18 13l-8 5 3 6 4-2v18h14V22l4 2 3-6-8-5z" fill={c} />
    <path d="M18 13a6 6 0 0 0 12 0" stroke={c} {...T} />
  </>)},
  jantar: { palavra: "Jantar", cor: "#D97008", d: (c) => (<>
    <circle cx="24" cy="24" r="11" stroke={c} {...T} />
    <circle cx="24" cy="24" r="5" fill={c} />
    <path d="M7 10v9M11 10v9M9 19v19M39 10v28" stroke={c} {...T} />
  </>)},
  prepararRoupa: { palavra: "Preparar a roupa", cor: "#E24B78", d: (c) => (<>
    <rect x="9" y="13" width="30" height="8" rx="3" fill={c} />
    <rect x="9" y="24" width="30" height="8" rx="3" fill={c} opacity=".65" />
    <rect x="9" y="35" width="30" height="7" rx="3" fill={c} opacity=".38" />
  </>)},
  prepararMochila: { palavra: "Preparar a mochila", cor: "#7B5BD6", d: (c) => (<>
    <path d="M18 18a6 6 0 0 1 12 0" stroke={c} {...T} />
    <rect x="11" y="18" width="26" height="21" rx="7" stroke={c} {...T} />
    <path d="M24 4v9M20 10l4 4 4-4" stroke={c} {...T} />
  </>)},
  pijama: { palavra: "Vestir o pijama", cor: "#5B6BD6", d: (c) => (<>
    <path d="M18 11l-8 5 3 6 4-2v18h14V20l4 2 3-6-8-5-3 3h-6z" fill={c} />
    <path d="M27 25a5 5 0 1 1-4-5 4 4 0 0 0 4 5z" fill="#fff" />
  </>)},
  ecras: { palavra: "Guardar os ecrãs", cor: "#6E86A6", d: (c) => (<>
    <rect x="18" y="4" width="12" height="18" rx="3" fill={c} />
    <path d="M24 24v6M20 27l4 3 4-3" stroke={c} {...T} />
    <path d="M9 32h30v9H9z" stroke={c} {...T} />
  </>)},
  livro: { palavra: "Escolher o livro", cor: "#12A594", d: (c) => (<>
    <path d="M24 15c-4-3-10-3-15-2v23c5-1 11-1 15 2 4-3 10-3 15-2V13c-5-1-11-1-15 2z" fill={c} />
    <path d="M24 15v23" stroke="#fff" {...T} strokeWidth="2.4" />
  </>)},
  historia: { palavra: "História", cor: "#D9A008", d: (c) => (<>
    <path d="M24 22c-4-3-9-3-14-2v18c5-1 10-1 14 2 4-3 9-3 14-2V20c-5-1-10-1-14 2z" stroke={c} {...T} />
    <path d="M24 14l2.2 4.5 5 .7-3.6 3.5.8 4.9-4.4-2.3-4.4 2.3.8-4.9-3.6-3.5 5-.7z" fill={c} />
  </>)},
  boasNoites: { palavra: "Dar as boas-noites", cor: "#E24B78", d: (c) => (<>
    <path d="M24 40S7 29 7 18a8.5 8.5 0 0 1 17-3 8.5 8.5 0 0 1 17 3c0 11-17 22-17 22z" fill={c} />
  </>)},
  cama: { palavra: "Entrar na cama", cor: "#5B6BD6", d: (c) => (<>
    <path d="M5 33h38v7H5z" fill={c} />
    <path d="M5 33v-8a4 4 0 0 1 4-4h13v12" stroke={c} {...T} />
    <path d="M40 9a6.5 6.5 0 1 0 5 5 5.5 5.5 0 0 1-5-5z" fill={c} />
  </>)},
};

/* Ordem em que aparecem no seletor, agrupada como se prescreve. */
const GRUPOS = [
  { titulo: "Manhã · sair da cama", ids: ["acordar"] },
  { titulo: "Casa de banho", ids: ["chichi", "maos", "cara", "dentes", "pentear", "banho"] },
  { titulo: "Vestir", ids: ["tirarPijama", "roupa", "farda", "sapatos", "casaco", "roupaCasa", "pijama"] },
  { titulo: "Comer", ids: ["almoco", "jantar", "medicamento"] },
  { titulo: "Antes de sair", ids: ["lanche", "mochila", "garrafa", "hoje", "sair"] },
  { titulo: "Preparar o dia seguinte", ids: ["prepararRoupa", "prepararMochila"] },
  { titulo: "Descer", ids: ["ecras", "livro", "historia", "boasNoites", "cama"] },
];

function Simbolo({ id, tamanho = 48, className = "" }) {
  const s = SIMBOLOS[id];
  if (!s) return null;
  return (
    <svg viewBox="0 0 48 48" width={tamanho} height={tamanho} className={className} aria-hidden="true">
      {s.d(s.cor)}
    </svg>
  );
}

/* --------------------------------------------------------------------------
   QUADROS
   Cada rotina cumprida revela uma peça de uma imagem escondida. Seis imagens
   em rotação. O quadro NUNCA recua: uma semana má faz o caminho andar devagar,
   nunca o apaga. É a diferença entre isto e uma sequência de dias seguidos,
   que uma criança que adoece à quarta-feira perde por adoecer.
   -------------------------------------------------------------------------- */
const QUADROS = [
  { nome: "A baleia", fundo: "#DCEFFA", d: (<>
    <path d="M6 62c8-5 14-5 22 0s14 5 22 0 14-5 22 0 14 5 22 0 14-5 22 0v28H6z" fill="#2E9BD6" />
    <ellipse cx="66" cy="45" rx="38" ry="19" fill="#2E6FB7" />
    <path d="M30 45L8 30v30z" fill="#2E6FB7" />
    <path d="M28 52c14 6 44 6 60 0-10 9-24 12-30 12s-20-3-30-12z" fill="#9FC8E8" />
    <circle cx="90" cy="38" r="4" fill="#fff" /><circle cx="91" cy="38" r="2" fill="#33465C" />
    <path d="M78 24c0-8 4-12 8-14M86 24c0-8-4-12-8-14" stroke="#9FC8E8" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>)},
  { nome: "O foguetão", fundo: "#FFF1E0", d: (<>
    <circle cx="20" cy="18" r="3" fill="#D9A008" /><circle cx="102" cy="26" r="4" fill="#D9A008" />
    <circle cx="30" cy="70" r="2.5" fill="#D9A008" /><circle cx="96" cy="66" r="3" fill="#D9A008" />
    <path d="M60 6c11 10 16 26 16 40H44c0-14 5-30 16-40z" fill="#E24B78" />
    <path d="M44 40L30 56v10l14-10zM76 40l14 16v10L76 56z" fill="#D97008" />
    <circle cx="60" cy="30" r="9" fill="#DCEFFA" /><circle cx="60" cy="30" r="5" fill="#2E6FB7" />
    <path d="M50 46h20l-10 26z" fill="#D9A008" />
    <path d="M55 46h10l-5 14z" fill="#E24B78" />
  </>)},
  { nome: "A árvore", fundo: "#EAF7E6", d: (<>
    <path d="M0 74h120v16H0z" fill="#4D8B31" />
    <rect x="54" y="46" width="13" height="30" rx="3" fill="#A4553A" />
    <circle cx="60" cy="34" r="24" fill="#4D8B31" />
    <circle cx="38" cy="44" r="16" fill="#5FA83E" /><circle cx="82" cy="44" r="16" fill="#5FA83E" />
    <circle cx="46" cy="30" r="4" fill="#E24B78" /><circle cx="72" cy="26" r="4" fill="#E24B78" />
    <circle cx="60" cy="46" r="4" fill="#E24B78" /><circle cx="84" cy="42" r="4" fill="#E24B78" />
  </>)},
  { nome: "O gato", fundo: "#FDECF2", d: (<>
    <path d="M30 34L26 10l22 12zM90 34l4-24-22 12z" fill="#D97008" />
    <circle cx="60" cy="48" r="30" fill="#D97008" />
    <path d="M34 24l-2-12 11 6zM86 24l2-12-11 6z" fill="#E88CA8" />
    <circle cx="48" cy="42" r="5" fill="#33465C" /><circle cx="72" cy="42" r="5" fill="#33465C" />
    <path d="M60 54l-6 4h12z" fill="#E24B78" />
    <path d="M54 62a6 6 0 0 0 12 0" stroke="#33465C" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M28 50h-14M28 58l-13 5M92 50h14M92 58l13 5" stroke="#33465C" strokeWidth="2.5" strokeLinecap="round" />
  </>)},
  { nome: "O barco", fundo: "#E6F4FA", d: (<>
    <circle cx="98" cy="18" r="10" fill="#D9A008" />
    <path d="M0 66c10-5 18-5 28 0s18 5 28 0 18-5 28 0 18 5 28 0v24H0z" fill="#2E9BD6" />
    <path d="M58 8v52M56 14l30 34H56z" fill="#E24B78" stroke="#E24B78" strokeWidth="2" />
    <path d="M52 20L28 48h24z" fill="#12A594" />
    <path d="M22 58h76l-12 14H34z" fill="#A4553A" />
  </>)},
  { nome: "O balão", fundo: "#FFF7E0", d: (<>
    <ellipse cx="60" cy="34" rx="26" ry="30" fill="#E24B78" />
    <path d="M60 4c8 8 8 52 0 60-8-8-8-52 0-60z" fill="#D9A008" />
    <path d="M34 34a26 30 0 0 0 52 0z" fill="#7B5BD6" opacity=".28" />
    <path d="M48 62l6 12M72 62l-6 12" stroke="#A4553A" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="50" y="72" width="20" height="14" rx="4" fill="#A4553A" />
    <circle cx="16" cy="20" r="6" fill="#DCEFFA" /><circle cx="104" cy="60" r="7" fill="#DCEFFA" />
  </>)},
];

/* Ordem de revelação das peças: baralhada, mas sempre a mesma para o mesmo
   quadro, para que reabrir a app não mude o que já estava à vista. */
function ordemPecas(indice, total) {
  const o = Array.from({ length: total }, (_, i) => i);
  let s = (indice + 1) * 9301 + total * 49297;
  for (let i = o.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [o[i], o[j]] = [o[j], o[i]];
  }
  return o;
}

function grelhaDe(total) {
  const colunas = Math.max(2, Math.round(Math.sqrt(total * 4 / 3)));
  return { colunas, linhas: Math.ceil(total / colunas) };
}

function Quadro({ indice, reveladas, total, className = "" }) {
  const q = QUADROS[indice % QUADROS.length];
  const { colunas, linhas } = grelhaDe(total);
  const ordem = useMemo(() => ordemPecas(indice, total), [indice, total]);
  const abertas = new Set(ordem.slice(0, reveladas));
  const lc = 120 / colunas, ll = 90 / linhas;

  return (
    <svg viewBox="0 0 120 90" className={"w-full rounded-2xl " + className} role="img"
         aria-label={`Quadro com ${reveladas} de ${total} peças`}>
      <rect width="120" height="90" fill={q.fundo} />
      {q.d}
      {Array.from({ length: total }, (_, i) => {
        if (abertas.has(i)) return null;
        const cx = (i % colunas) * lc, cy = Math.floor(i / colunas) * ll;
        return <rect key={i} x={cx} y={cy} width={lc} height={ll}
                     fill="#E2E7EF" stroke="#F6F7FA" strokeWidth="0.6" />;
      })}
    </svg>
  );
}

/* --------------------------------------------------------------------------
   DATAS
   O dia lógico vira às 04:00: quem acaba a rotina da noite à 00:20 continua
   no mesmo dia.
   -------------------------------------------------------------------------- */
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const DIAS_UTEIS = ["seg", "ter", "qua", "qui", "sex"];
const NOME_DIA = { dom: "domingo", seg: "segunda", ter: "terça", qua: "quarta",
                   qui: "quinta", sex: "sexta", sab: "sábado" };
const DIA_CURTO = { seg: "Seg", ter: "Ter", qua: "Qua", qui: "Qui", sex: "Sex" };
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
               "agosto", "setembro", "outubro", "novembro", "dezembro"];

function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function daIso(s) { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); }
function hojeLogico() {
  const d = new Date();
  if (d.getHours() < 4) d.setDate(d.getDate() - 1);
  return iso(d);
}
function somaDias(s, n) { const d = daIso(s); d.setDate(d.getDate() + n); return iso(d); }
function diaSemana(s) { return DIAS[daIso(s).getDay()]; }
function distanciaDias(a, b) { return Math.round((daIso(b) - daIso(a)) / 86400000); }
function dataPorExtenso(s) {
  const d = daIso(s);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}
function agoraMinutos() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function paraHora(m) {
  const t = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function emMinutos(h) { const [a, b] = (h || "08:15").split(":").map(Number); return a * 60 + b; }

/* --------------------------------------------------------------------------
   ESTADO
   -------------------------------------------------------------------------- */
function estadoInicial() {
  return {
    versao: 1,
    criadoEm: hojeLogico(),
    config: {
      nome: "", codigo: "", horaSaida: "08:15", mostrarHoraSaida: false,
      registoAjuda: false, pecasPorQuadro: 12, arranqueVisto: false,
      /* O plano de deitar. Em agosto deita-se às 23h e em setembro tem de ser
         às 21h: a rotina conduz a sequência, mas não trata do desfasamento.
         Uma criança que faz a rotina toda impecavelmente às 22h30 continua a
         dormir pouco. */
      deitar: {
        ativo: false, horaAtual: "22:00", horaAlvo: "21:00",
        passoMin: 15, diasPorDegrau: 2, proximaDescida: null,
      },
    },
    rotinas: { manha: [], noite: [] },
    semManhaFimDeSemana: true,
    diasSemEscola: {},
    progresso: {},
    quadro: { indice: 0, pecas: 0 },
    premio: "",
    completos: [],
    aberturas: {},
  };
}
const novoId = () => Math.random().toString(36).slice(2, 10);

async function lerArquivo() {
  try {
    const r = await window.storage.get(CHAVE);
    if (!r || !r.value) return estadoInicial();
    const d = JSON.parse(r.value), base = estadoInicial();
    return { ...base, ...d,
      config: { ...base.config, ...(d.config || {}) },
      rotinas: { ...base.rotinas, ...(d.rotinas || {}) },
      quadro: { ...base.quadro, ...(d.quadro || {}) } };
  } catch (e) { return estadoInicial(); }
}
async function escreverArquivo(d) {
  try { await window.storage.set(CHAVE, JSON.stringify(d)); return true; }
  catch (e) { return false; }
}

/* --------------------------------------------------------------------------
   CÁLCULOS
   -------------------------------------------------------------------------- */
function temEscola(dados, data) {
  if (dados.diasSemEscola[data]) return false;
  const d = diaSemana(data);
  if (dados.semManhaFimDeSemana && (d === "sab" || d === "dom")) return false;
  return true;
}

/* Passos de uma rotina num dia concreto. O passo «levar o que é de hoje» tem
   texto próprio por dia da semana e desaparece nos dias em branco. */
function passosDe(dados, qual, data) {
  const d = diaSemana(data);
  return (dados.rotinas[qual] || []).map((p) => {
    if (!p.porDia) return p;
    const t = (p.porDia[d] || "").trim();
    return t ? { ...p, palavra: t } : null;
  }).filter(Boolean);
}

function registoDe(dados, data, qual) {
  return ((dados.progresso[data] || {})[qual]) || { passo: 0, feita: false, ajuda: null };
}

/* Faz o plano descer um degrau, quando é devido. Corre ao abrir a app.

   Desce NO MÁXIMO UM DEGRAU DE CADA VEZ, mesmo que a família tenha estado duas
   semanas sem abrir. Recuperar sete degraus de uma vez seria pedir à criança
   uma hora e meia a menos numa noite — e quem esteve duas semanas sem abrir a
   app quase de certeza não esteve a seguir o plano. Retoma-se de onde se
   estava, não de onde o calendário diz que se devia estar.

   A data da próxima descida é sempre recolocada a partir de hoje, para não
   ficar no passado — se ficasse, mudar a hora-alvo mais tarde faria cair vários
   degraus de uma só vez. */
function avancarPlanoDeitar(d, hoje) {
  const p = d.config.deitar;
  if (!p || !p.ativo) return false;

  const hora = emMinutos(p.horaAtual), alvo = emMinutos(p.horaAlvo);
  const proximaValida = p.proximaDescida && p.proximaDescida > hoje;

  if (hora <= alvo) {                       // chegou: só arruma a data
    if (proximaValida) return false;
    d.config = { ...d.config, deitar: { ...p, proximaDescida: somaDias(hoje, p.diasPorDegrau) } };
    return true;
  }
  if (proximaValida) return false;          // ainda não é devido

  const desce = p.proximaDescida !== null && p.proximaDescida !== undefined;
  d.config = { ...d.config, deitar: { ...p,
    horaAtual: desce ? paraHora(Math.max(alvo, hora - p.passoMin)) : p.horaAtual,
    proximaDescida: somaDias(hoje, p.diasPorDegrau) } };
  return true;
}

/* Quanto falta para chegar ao alvo, em degraus e em dias. */
function estadoDoPlano(dados, hoje) {
  const p = dados.config.deitar;
  if (!p || !p.ativo) return null;
  const hora = emMinutos(p.horaAtual), alvo = emMinutos(p.horaAlvo);
  const faltamDegraus = Math.max(0, Math.ceil((hora - alvo) / p.passoMin));
  const chegou = faltamDegraus === 0;
  const diasAteProxima = p.proximaDescida ? Math.max(0, distanciaDias(hoje, p.proximaDescida)) : null;
  return { hora: p.horaAtual, alvo: p.horaAlvo, chegou, faltamDegraus, diasAteProxima,
           faltamDias: faltamDegraus * p.diasPorDegrau };
}

function rotinasDisponiveis(dados, data) {
  const out = [];
  if (temEscola(dados, data) && passosDe(dados, "manha", data).length) out.push("manha");
  if (passosDe(dados, "noite", data).length) out.push("noite");
  return out;
}

/* --------------------------------------------------------------------------
   PEÇAS DE INTERFACE
   -------------------------------------------------------------------------- */
function Rotulo({ children, className = "" }) {
  return <div className={"text-[11px] uppercase tracking-[0.18em] text-rot " + className}>{children}</div>;
}
function Cartao({ children, className = "", ...r }) {
  return <div className={"rounded-2xl border border-contorno bg-sup " + className} {...r}>{children}</div>;
}
function Botao({ children, tom = "neutro", className = "", ...r }) {
  const tons = {
    neutro: "bg-sup2 text-texto border border-contorno active:bg-contorno",
    forte: "bg-laranja text-white border border-laranja active:opacity-90",
    linha: "bg-transparent text-sec border border-contorno active:bg-sup2",
    perigo: "bg-transparent text-magenta border border-magenta/40 active:bg-magenta/5",
  };
  return <button className={`rounded-xl px-3.5 py-2.5 text-[14px] font-medium transicao ${tons[tom]} ${className}`} {...r}>{children}</button>;
}
function Campo({ etiqueta, className = "", ...r }) {
  return (
    <label className={"block " + className}>
      {etiqueta && <div className="mb-1 text-[12px] text-sec">{etiqueta}</div>}
      <input className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto placeholder:text-rot outline-none focus:border-laranja" {...r} />
    </label>
  );
}
function Vazio({ children }) {
  return <div className="py-6 text-center text-[14px] text-rot">{children}</div>;
}

/* O desenho à mão da autora: a lua e o sol, cada um com o seu coração.
   É o ícone da app, e aparece no arranque. Os símbolos SOL e LUA abaixo
   continuam a existir porque a app precisa deles SEPARADOS — nos botões da
   Manhã e da Noite, e no fecho de cada rotina — e no desenho eles sobrepõem-se
   num traço só, que não se pode dividir sem cortar a linha a meio. */
const DESENHO = (
  <svg viewBox="0 0 100 100" width="112" height="112" aria-hidden="true">
    <g transform="translate(7.00 16.92) scale(0.26462)" fill="#D97008" fillRule="evenodd">
      <path d="M225.3 242.8C222.8 240.4 218.1 235.0 214.8 230.8C211.6 226.5 208.5 223.0 207.9 223.0C207.1 223.0 201.9 233.2 199.1 240.3C197.5 244.3 192.1 246.7 188.4 244.9C186.0 243.7 185.0 242.0 182.3 233.7C178.9 223.2 176.7 219.0 174.7 219.0C173.1 219.0 158.1 228.9 152.0 234.0C138.8 244.9 127.4 239.9 136.0 227.0C140.9 219.7 139.8 218.0 133.5 223.0C121.1 232.8 82.4 238.0 61.1 232.6C26.6 223.9 5.6 197.1 3.4 159.0C1.5 128.0 17.4 89.3 42.9 62.8C71.6 32.8 115.8 22.2 142.0 39.0C147.3 42.4 155.5 50.9 157.3 54.8C159.0 58.5 160.5 56.7 161.1 49.9C163.5 25.3 165.2 21.0 172.3 21.0C176.5 21.0 182.1 25.7 189.3 35.3C193.0 40.2 192.5 40.5 202.1 27.8C206.7 21.7 212.6 13.8 215.3 10.3C227.2 -5.5 232.2 2.4 234.3 41.0L234.5 45.5L239.4 45.8C243.8 46.1 266.6 41.0 274.6 38.0C279.6 36.1 287.4 36.8 289.8 39.3C293.7 43.5 292.4 46.9 281.7 60.4C277.9 65.2 275.0 69.8 275.2 70.7C275.4 71.8 279.8 73.8 288.5 77.0C305.5 83.1 309.9 85.1 314.2 88.9C324.6 98.0 319.1 104.9 301.3 105.0C286.1 105.0 286.5 107.0 306.0 126.1C322.2 141.9 323.4 143.7 320.6 147.6C319.3 149.3 317.5 149.6 304.8 150.0L290.5 150.5L290.6 154.5C290.6 156.7 292.1 166.8 293.8 176.9C297.8 199.4 297.1 202.2 288.4 200.5C284.4 199.8 284.1 200.9 286.5 206.7C290.2 215.5 287.2 221.0 278.6 221.0C275.3 221.0 275.0 221.2 275.0 224.0C275.0 232.4 267.3 232.9 252.9 225.6C241.1 219.5 241.0 219.5 241.0 232.0C241.0 247.6 235.0 251.7 225.3 242.8ZM229.5 226.0C230.3 224.6 223.3 209.6 220.8 207.3C219.3 206.0 218.5 205.8 217.2 206.7C214.6 208.3 215.3 210.4 221.2 219.1C226.3 226.6 228.2 228.2 229.5 226.0ZM107.5 221.3C116.0 219.4 123.9 215.4 130.0 210.0C135.9 204.8 134.7 203.8 125.0 205.6C101.5 210.1 69.0 195.8 60.8 177.3C56.8 168.2 54.8 150.6 57.0 143.0C58.6 137.4 56.7 137.2 51.0 142.3C43.7 148.9 37.8 151.0 34.2 148.3C30.9 145.9 23.3 131.9 22.5 126.8C21.3 120.2 19.5 122.4 16.9 133.2C7.1 175.6 28.3 214.8 65.5 223.0C71.2 224.3 99.2 223.2 107.5 221.3ZM196.4 216.6C198.5 209.9 198.0 208.2 193.6 206.7C189.9 205.5 187.9 207.2 188.6 211.3C190.8 224.6 193.3 226.3 196.4 216.6ZM162.3 213.6C170.2 208.5 172.0 206.2 169.5 204.4C165.5 201.5 161.8 203.0 158.3 209.0C152.9 217.9 154.0 219.0 162.3 213.6ZM245.0 207.1C245.0 205.2 239.8 200.0 237.8 200.0C234.8 200.0 235.9 203.0 239.9 205.7C243.5 208.2 245.0 208.6 245.0 207.1ZM270.2 199.9C269.8 196.5 262.7 182.8 260.7 181.6C259.3 180.7 258.1 181.4 254.3 185.3L249.5 190.0L251.7 192.1C254.5 194.9 268.2 203.0 269.5 202.6C270.1 202.4 270.4 201.2 270.2 199.9ZM227.9 193.0C246.3 184.1 263.8 160.0 268.0 137.9C273.0 111.8 259.1 78.1 239.2 68.1C220.8 58.8 212.5 57.6 200.1 62.4C195.1 64.4 190.8 66.0 190.4 66.0C188.7 66.0 177.5 72.4 172.2 76.5C151.7 92.0 139.4 126.5 142.9 158.6C146.0 187.4 161.3 196.3 208.6 196.9C219.5 197.0 219.7 197.0 227.9 193.0ZM123.8 194.5C132.5 193.1 139.0 190.8 139.0 189.3C139.0 189.0 137.7 185.3 136.1 181.1C126.0 155.0 129.3 121.2 145.2 88.6C148.1 82.6 147.2 81.1 138.9 78.3C122.1 72.6 109.3 77.4 94.4 94.7C54.6 141.2 61.1 188.1 108.4 195.0C111.2 195.4 113.7 195.8 114.0 195.9C114.3 195.9 118.7 195.3 123.8 194.5ZM280.7 170.3C276.9 152.8 276.1 151.9 271.8 160.3C268.2 167.1 268.1 166.8 274.7 173.8C281.9 181.3 282.9 180.7 280.7 170.3ZM195.0 154.7C175.7 138.2 169.7 114.4 183.1 107.5C190.4 103.7 201.4 104.6 206.0 109.5C208.8 112.5 209.6 112.6 215.1 110.0C226.7 104.8 239.0 110.4 239.0 121.0C239.0 126.5 231.0 139.1 221.8 148.3C217.5 152.6 214.0 156.5 214.0 157.1C214.0 158.5 207.9 162.0 205.5 161.9C204.4 161.9 199.7 158.6 195.0 154.7ZM212.2 141.7C218.1 136.4 225.0 126.1 225.0 122.8C225.0 119.9 222.1 119.5 219.2 121.9C210.9 128.5 204.0 128.4 197.8 121.8C193.9 117.6 190.6 117.0 188.7 120.2C185.6 125.0 198.9 147.0 204.8 147.0C205.7 147.0 209.1 144.6 212.2 141.7ZM299.9 139.1C301.8 137.9 301.5 137.5 291.7 128.1C286.5 123.0 282.6 120.0 282.1 120.6C280.6 122.2 280.1 135.8 281.5 137.0C284.2 139.2 297.3 140.7 299.9 139.1ZM45.8 132.7C49.2 129.6 48.6 128.0 44.1 128.0C41.9 128.0 39.5 127.7 38.7 127.4C36.1 126.4 36.0 129.9 38.6 133.0C41.3 136.1 42.0 136.1 45.8 132.7ZM68.5 109.8C74.0 99.1 82.7 87.4 91.4 78.5C98.6 71.3 116.5 61.5 121.0 62.3C122.4 62.6 127.2 63.5 131.7 64.3C136.2 65.2 141.3 66.6 143.0 67.5C149.9 71.1 150.2 62.7 143.5 54.4C135.4 44.5 126.7 41.4 108.9 42.3C82.5 43.5 57.7 59.1 38.2 86.8C24.0 106.9 20.0 117.1 28.0 112.5C33.0 109.6 42.4 111.2 46.0 115.5C46.9 116.6 48.2 116.9 50.5 116.4C52.4 116.1 55.0 116.4 57.1 117.3C62.9 119.9 63.3 119.6 68.5 109.8ZM294.8 94.4C296.0 94.0 297.0 93.2 297.0 92.6C297.0 91.0 274.1 83.5 272.9 84.7C271.9 85.7 274.2 92.2 276.3 94.9C277.4 96.2 288.9 95.9 294.8 94.4ZM266.3 60.0C274.8 49.6 274.2 49.2 257.1 53.8C245.0 57.1 244.3 57.8 250.3 61.3C252.7 62.7 255.2 64.6 256.0 65.4C258.3 68.3 260.5 67.1 266.3 60.0ZM180.0 56.5C184.0 54.4 184.6 51.7 181.9 47.2C176.2 37.7 174.0 38.3 174.0 49.5C174.0 58.7 174.6 59.3 180.0 56.5ZM220.8 49.8C223.2 47.7 221.6 26.7 219.0 26.2C216.3 25.7 200.1 48.8 201.5 51.0C202.4 52.5 218.8 51.4 220.8 49.8Z" />
    </g>
  </svg>
);

const SOL = (
  <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">
    <circle cx="24" cy="24" r="10" fill="#D97008" />
    <path d="M24 5v5M24 38v5M5 24h5M38 24h5M11 11l3.5 3.5M33.5 33.5L37 37M37 11l-3.5 3.5M14.5 33.5L11 37"
          stroke="#D97008" strokeWidth="3.4" strokeLinecap="round" />
  </svg>
);
const LUA = (
  <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">
    <path d="M34 6a14 14 0 1 0 10 10 12 12 0 0 1-10-10z" fill="#5B6BD6" transform="translate(-4 6)" />
    <circle cx="12" cy="12" r="2" fill="#D9A008" /><circle cx="40" cy="38" r="2.4" fill="#D9A008" />
  </svg>
);

/* --------------------------------------------------------------------------
   A ROTINA A CORRER
   Um passo de cada vez, ecrã inteiro. O progresso é gravado a cada toque: se o
   ecrã bloquear enquanto a criança vai lavar os dentes, ao reabrir cai
   exatamente no passo onde estava, sem ecrã nenhum pelo meio.
   -------------------------------------------------------------------------- */
function LinhaQueEncolhe({ horaSaida }) {
  const [agora, setAgora] = useState(agoraMinutos());
  useEffect(() => {
    const t = setInterval(() => setAgora(agoraMinutos()), 20000);
    return () => clearInterval(t);
  }, []);
  const janela = 60;
  const resta = emMinutos(horaSaida) - agora;
  const fracao = Math.max(0, Math.min(1, resta / janela));
  const tarde = resta <= 0;
  return (
    <div className="px-5 pb-1 pt-3">
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-sup2">
        <div className="h-full rounded-full transicao"
             style={{ width: `${fracao * 100}%`, background: tarde ? "#E24B78" : "#D97008" }} />
      </div>
    </div>
  );
}

function Correr({ dados, qual, data, atualizar, aoSair }) {
  const passos = passosDe(dados, qual, data);
  const reg = registoDe(dados, data, qual);
  const [passo, setPasso] = useState(Math.min(reg.passo, passos.length));
  const [escuro, setEscuro] = useState(false);
  const contado = useRef(false);

  /* Manter o ecrã aceso enquanto a rotina corre. Onde não funcionar, o
     progresso gravado a cada toque cobre o caso. */
  useEffect(() => {
    let bloqueio = null, vivo = true;
    (async () => {
      try {
        if (navigator.wakeLock) {
          bloqueio = await navigator.wakeLock.request("screen");
          if (!vivo && bloqueio) bloqueio.release();
        }
      } catch (e) { /* sem wake lock, segue na mesma */ }
    })();
    return () => { vivo = false; try { if (bloqueio) bloqueio.release(); } catch (e) {} };
  }, []);

  function gravar(novo, extra) {
    atualizar((d) => {
      const dia = { ...(d.progresso[data] || {}) };
      dia[qual] = { ...registoDe(d, data, qual), passo: novo, ...(extra || {}) };
      d.progresso = { ...d.progresso, [data]: dia };
    });
  }

  function avancar() {
    const novo = passo + 1;
    setPasso(novo);
    if (novo < passos.length) { gravar(novo); return; }
    /* fim da rotina */
    if (!reg.feita && !contado.current) {
      contado.current = true;
      atualizar((d) => {
        const dia = { ...(d.progresso[data] || {}) };
        dia[qual] = { ...registoDe(d, data, qual), passo: novo, feita: true };
        d.progresso = { ...d.progresso, [data]: dia };
        const total = d.config.pecasPorQuadro;
        const p = d.quadro.pecas + 1;
        if (p >= total) {
          d.completos = [...d.completos, { indice: d.quadro.indice, premio: d.premio, data }];
          d.quadro = { indice: (d.quadro.indice + 1) % QUADROS.length, pecas: 0 };
          d.premio = "";
        } else {
          d.quadro = { ...d.quadro, pecas: p };
        }
      });
    } else { gravar(novo); }
    if (qual === "noite") setTimeout(() => setEscuro(true), 900);
  }

  const acabou = passo >= passos.length;

  if (acabou) return <Fecho dados={dados} qual={qual} data={data} atualizar={atualizar}
                            aoSair={aoSair} escuro={escuro} novaPeca={contado.current} />;

  const p = passos[passo];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-fundo">
      {/* fita de pontos: o fim está sempre à vista, sem encher o ecrã */}
      <div className="flex items-center gap-3 px-4 pt-4">
        <button className="shrink-0 px-2 py-1 text-[13px] text-rot" onClick={aoSair}>Sair</button>
        <div className="flex flex-1 flex-wrap items-center justify-center gap-1.5">
          {passos.map((_, i) => (
            <button key={i} onClick={() => { setPasso(i); gravar(i); }}
              aria-label={`passo ${i + 1}`}
              className={"h-2.5 rounded-full transicao " + (i === passo ? "w-6" : "w-2.5")}
              style={{ background: i < passo ? "#12A594" : i === passo ? SIMBOLOS[p.simbolo].cor : "#E2E7EF" }} />
          ))}
        </div>
        <span className="w-8 shrink-0" />
      </div>

      {qual === "manha" && dados.config.mostrarHoraSaida && (
        <LinhaQueEncolhe horaSaida={dados.config.horaSaida} />
      )}

      <button onClick={avancar}
        className="flex flex-1 select-none flex-col items-center justify-center gap-6 px-6 active:bg-sup2">
        <Simbolo id={p.simbolo} tamanho={168} />
        <div className="text-center text-[30px] font-semibold leading-tight text-texto">{p.palavra}</div>
      </button>

      <div className="pb-8 text-center text-[13px] text-rot">Toca para passar ao seguinte</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   FECHO
   De manhã, uma linha curta e a rotina fecha. À noite o ecrã escurece e não há
   mais nada para tocar: uma ferramenta de rotina noturna que acaba com uma
   criança a olhar para um telemóvel trabalha contra si própria.

   A pergunta sobre a ajuda é do adulto, não da criança: fica pequena, cinzenta
   e fora do caminho do toque.
   -------------------------------------------------------------------------- */
const RESPOSTAS = [
  { id: "sozinho", texto: "Sozinho" },
  { id: "lembrete", texto: "Com um lembrete" },
  { id: "ajuda", texto: "Com ajuda em quase tudo" },
];

function Fecho({ dados, qual, data, atualizar, aoSair, escuro, novaPeca }) {
  const noite = qual === "noite";
  const reg = registoDe(dados, data, qual);
  const [aPerguntar, setAPerguntar] = useState(false);

  function responder(id) {
    atualizar((d) => {
      const dia = { ...(d.progresso[data] || {}) };
      dia[qual] = { ...registoDe(d, data, qual), ajuda: id };
      d.progresso = { ...d.progresso, [data]: dia };
    });
    setAPerguntar(false);
  }

  const fundo = noite && escuro ? "#1B2432" : "#F6F7FA";
  const corTexto = noite && escuro ? "#DCE4F0" : "#33465C";
  const corFraca = noite && escuro ? "#6E86A6" : "#9FB6D0";

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
         style={{ background: fundo, transition: "background 1.6s ease" }}>
      {noite ? (
        <>
          <div style={{ opacity: escuro ? 0.5 : 1, transition: "opacity 1.6s ease" }}>{LUA}</div>
          <div className="mt-5 text-center text-[24px] font-semibold" style={{ color: corTexto }}>
            Está tudo feito.
          </div>
          <div className="mt-2 text-center text-[15px]" style={{ color: corFraca }}>
            Boa noite.
          </div>
        </>
      ) : (
        <>
          {SOL}
          <div className="mt-5 text-center text-[24px] font-semibold text-texto">Pronto.</div>
          <div className="mt-2 text-center text-[15px] text-sec">Está tudo feito.</div>
        </>
      )}

      {novaPeca && (
        <div className="mt-7 w-full max-w-[260px]">
          <Quadro indice={dados.quadro.pecas === 0 && dados.completos.length
                    ? (dados.quadro.indice + QUADROS.length - 1) % QUADROS.length
                    : dados.quadro.indice}
                  reveladas={dados.quadro.pecas === 0 ? dados.config.pecasPorQuadro : dados.quadro.pecas}
                  total={dados.config.pecasPorQuadro} />
          <div className="mt-2 text-center text-[13px]" style={{ color: corFraca }}>
            {dados.quadro.pecas === 0
              ? "O quadro ficou completo."
              : `Mais uma peça — ${dados.quadro.pecas} de ${dados.config.pecasPorQuadro}.`}
          </div>
        </div>
      )}

      <button onClick={aoSair} className="mt-8 rounded-xl px-6 py-3 text-[15px] font-medium transicao"
              style={{ background: noite && escuro ? "#33465C" : "#F3F5F9", color: corTexto }}>
        Fechar
      </button>

      {dados.config.registoAjuda && !reg.ajuda && (
        <div className="absolute inset-x-0 bottom-6 px-6">
          {aPerguntar ? (
            <div className="mx-auto max-w-[340px] rounded-2xl border border-contorno bg-sup p-3">
              <div className="mb-2 text-[12px] text-sec">Como correu?</div>
              <div className="flex flex-col gap-1.5">
                {RESPOSTAS.map((r) => (
                  <button key={r.id} onClick={() => responder(r.id)}
                    className="rounded-lg bg-sup2 px-3 py-2 text-left text-[13px] text-texto transicao active:bg-contorno">
                    {r.texto}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button onClick={() => setAPerguntar(true)}
              className="mx-auto block text-[12px]" style={{ color: corFraca }}>
              Adulto: como correu?
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   VISTA DA CRIANÇA
   Abre por omissão. Os passos e os quadros. Mais nada.
   -------------------------------------------------------------------------- */
function BotaoRotina({ qual, feita, aoTocar, destaque }) {
  const manha = qual === "manha";
  return (
    <button onClick={aoTocar}
      className={"flex w-full flex-col items-center gap-3 rounded-3xl border-2 px-6 py-8 transicao active:scale-[0.98] " +
        (destaque ? "border-transparent shadow-sm" : "border-contorno bg-sup")}
      style={destaque ? { background: manha ? "#FFF3E2" : "#EDEEFA" } : {}}>
      {manha ? SOL : LUA}
      <div className="text-[24px] font-semibold text-texto">{manha ? "Manhã" : "Noite"}</div>
      {feita && <div className="text-[13px] text-turquesa">Já está feita hoje</div>}
    </button>
  );
}

function VistaCrianca({ dados, data, atualizar, aoCorrer, aoAdultos }) {
  const [verQuadro, setVerQuadro] = useState(false);
  const disponiveis = rotinasDisponiveis(dados, data);
  const manhaFeita = registoDe(dados, data, "manha").feita;
  const noiteFeita = registoDe(dados, data, "noite").feita;
  const deManha = agoraMinutos() < 12 * 60;
  const plano = estadoDoPlano(dados, data);

  if (!dados.rotinas.manha.length && !dados.rotinas.noite.length) {
    return (
      <div className="px-5 py-8">
        <Cartao className="px-5 py-6 text-center">
          <div className="text-[16px] text-texto">Ainda não há rotinas escritas.</div>
          <div className="mt-1.5 text-[13px] text-sec">
            Escrevem-se na área dos adultos, de preferência na consulta.
          </div>
          <Botao tom="forte" className="mt-4 w-full" onClick={aoAdultos}>Área dos adultos</Botao>
        </Cartao>
      </div>
    );
  }

  if (verQuadro) {
    return <EcraQuadro dados={dados} aoFechar={() => setVerQuadro(false)} />;
  }

  return (
    <div className="px-5 py-6">
      <div className="space-y-3">
        {disponiveis.includes("manha") && (
          <BotaoRotina qual="manha" feita={manhaFeita} destaque={deManha}
                       aoTocar={() => aoCorrer("manha")} />
        )}
        {disponiveis.includes("noite") && (
          <BotaoRotina qual="noite" feita={noiteFeita} destaque={!deManha}
                       aoTocar={() => aoCorrer("noite")} />
        )}
        {disponiveis.length === 0 && (
          <Cartao className="px-5 py-8 text-center">
            <div className="text-[16px] text-texto">Hoje não há rotina.</div>
            <div className="mt-1 text-[13px] text-sec">Bom descanso.</div>
          </Cartao>
        )}
      </div>

      {plano && (
        <div className="mt-4 text-center text-[12px] text-rot">
          {plano.chegou
            ? `Na cama às ${plano.hora}.`
            : `Hoje, na cama às ${plano.hora}. A caminho das ${plano.alvo}.`}
        </div>
      )}

      <button onClick={() => setVerQuadro(true)}
        className="mt-5 block w-full rounded-2xl border border-contorno bg-sup p-3 text-left transicao active:bg-sup2">
        <div className="flex items-center gap-3">
          <div className="w-24 shrink-0">
            <Quadro indice={dados.quadro.indice} reveladas={dados.quadro.pecas}
                    total={dados.config.pecasPorQuadro} />
          </div>
          <div className="min-w-0 flex-1">
            <Rotulo>O quadro</Rotulo>
            <div className="mt-1 text-[15px] font-semibold text-texto">
              {dados.quadro.pecas} de {dados.config.pecasPorQuadro} peças
            </div>
            {dados.premio && <div className="mt-0.5 truncate text-[13px] text-sec">{dados.premio}</div>}
          </div>
          <span className="text-rot">›</span>
        </div>
      </button>

      <button onClick={aoAdultos} className="mt-6 block w-full py-2 text-center text-[12px] text-rot">
        Área dos adultos
      </button>
    </div>
  );
}

function EcraQuadro({ dados, aoFechar }) {
  return (
    <div className="px-5 py-6">
      <button onClick={aoFechar} className="mb-4 text-[14px] text-sec">‹ Voltar</button>

      <Quadro indice={dados.quadro.indice} reveladas={dados.quadro.pecas}
              total={dados.config.pecasPorQuadro} className="border border-contorno" />
      <div className="mt-3 text-center text-[16px] font-semibold text-texto">
        {dados.quadro.pecas} de {dados.config.pecasPorQuadro} peças
      </div>
      {dados.premio ? (
        <div className="mt-2 rounded-2xl bg-laranja/10 px-4 py-3 text-center text-[14px] text-laranja">
          Quando o quadro ficar cheio: {dados.premio}
        </div>
      ) : (
        <div className="mt-2 text-center text-[13px] text-rot">
          Cada rotina feita revela uma peça.
        </div>
      )}

      {dados.completos.length > 0 && (
        <div className="mt-8">
          <Rotulo>Os quadros que já acabaste</Rotulo>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[...dados.completos].reverse().map((c, i) => (
              <div key={i}>
                <Quadro indice={c.indice} reveladas={99} total={1} className="border border-contorno" />
                <div className="mt-1 text-center text-[12px] text-sec">
                  {QUADROS[c.indice % QUADROS.length].nome}
                </div>
                {c.premio && <div className="text-center text-[11px] text-rot">{c.premio}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   RESUMO
   A leitura clínica principal é ONDE A ROTINA SE PARTE: deriva-se de onde a
   app deixou de avançar, não exige nada de ninguém e diz onde intervir.
   As contagens de adesão medem uso da app, não a criança — por isso levam
   sempre denominador explícito e nunca percentagem.
   -------------------------------------------------------------------------- */
function diasComRotina(dados, qual, hoje) {
  return Object.keys(dados.aberturas || {})
    .filter((d) => d < hoje)
    .filter((d) => rotinasDisponiveis(dados, d).includes(qual))
    .sort();
}

function ondeParte(dados, qual, dias) {
  const c = {};
  dias.forEach((d) => {
    const r = registoDe(dados, d, qual);
    if (r.feita || !r.passo) return;
    const passos = passosDe(dados, qual, d);
    const p = passos[r.passo];
    if (p) c[p.palavra] = (c[p.palavra] || 0) + 1;
  });
  return Object.entries(c).sort((a, b) => b[1] - a[1]);
}

function gerarResumo(dados, hoje) {
  const L = [];
  const nome = (dados.config.nome || "").trim();
  L.push("ROTINA DA MANHÃ E DA NOITE — RESUMO");
  if (nome) L.push(`De ${nome}.`);
  L.push(`Gerado a ${dataPorExtenso(hoje)}. Registos desde ${dataPorExtenso(dados.criadoEm || hoje)}.`);
  L.push("");

  [["manha", "MANHÃ"], ["noite", "NOITE"]].forEach(([qual, titulo]) => {
    if (!(dados.rotinas[qual] || []).length) return;
    const dias = diasComRotina(dados, qual, hoje);
    L.push(titulo);
    L.push(`A rotina tem ${(dados.rotinas[qual] || []).length} passos.`);
    if (!dias.length) { L.push("Ainda não há dias registados."); L.push(""); return; }

    const feitas = dias.filter((d) => registoDe(dados, d, qual).feita).length;
    const meio = dias.filter((d) => { const r = registoDe(dados, d, qual); return !r.feita && r.passo > 0; }).length;
    const zero = dias.length - feitas - meio;
    L.push(`Foi até ao fim em ${feitas} dos ${dias.length} dias em que a app foi aberta e havia esta rotina.`);
    L.push(`Começou e ficou a meio em ${meio}. Não chegou a começar em ${zero}.`);

    const parte = ondeParte(dados, qual, dias);
    if (parte.length) {
      L.push("Onde parou mais vezes: " + parte.slice(0, 3).map(([p, n]) => `«${p}» ${n}x`).join(", ") + ".");
    }

    if (dados.config.registoAjuda) {
      const resp = dias.map((d) => registoDe(dados, d, qual).ajuda).filter(Boolean);
      if (resp.length) {
        const c = {};
        resp.forEach((r) => { c[r] = (c[r] || 0) + 1; });
        L.push(`O adulto respondeu em ${resp.length} dos ${dias.length} dias: ` +
          RESPOSTAS.filter((r) => c[r.id]).map((r) => `${r.texto.toLowerCase()} ${c[r.id]}`).join(", ") + ".");
      } else {
        L.push(`O adulto não respondeu à pergunta em nenhum dos ${dias.length} dias.`);
      }
    }
    L.push("");
  });

  const plano = estadoDoPlano(dados, hoje);
  if (plano) {
    L.push("A HORA DE DEITAR");
    L.push(plano.chegou
      ? `O plano chegou ao fim: a hora combinada é ${plano.alvo}.`
      : `A hora de hoje é ${plano.hora}, a caminho das ${plano.alvo}. Faltam ${plano.faltamDegraus} degraus, cerca de ${plano.faltamDias} dias.`);
    L.push("(É a hora que o plano marca, não a hora a que a criança adormeceu — a app não sabe isso.)");
    L.push("");
  }

  L.push("O QUADRO");
  L.push(`Quadros completos: ${dados.completos.length}. No quadro atual: ${dados.quadro.pecas} de ${dados.config.pecasPorQuadro} peças.`);
  L.push("");
  L.push("(As contagens acima medem utilização da app nos dias em que ela foi aberta, não a organização da criança.)");
  L.push("");
  L.push("—");
  L.push("Rotina da manhã e da noite · " + AUTORIA);
  return L.filter((x, i) => !(x === "" && L[i - 1] === "")).join("\n");
}

/* --------------------------------------------------------------------------
   ÁREA DOS ADULTOS
   -------------------------------------------------------------------------- */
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

function SeletorSimbolo({ aoEscolher, aoFechar }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-texto/30" onClick={aoFechar} />
      <div className="relative max-h-[85vh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-fundo subir">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
          <div className="text-[15px] font-semibold text-texto">Juntar um passo</div>
          <button className="px-2 py-1 text-[14px] text-sec" onClick={aoFechar}>Fechar</button>
        </div>
        <div className="px-4 py-4">
          {GRUPOS.map((g) => (
            <div key={g.titulo} className="mb-5">
              <Rotulo>{g.titulo}</Rotulo>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {g.ids.map((id) => (
                  <button key={id} onClick={() => aoEscolher(id)}
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-contorno bg-sup px-2 py-3 transicao active:bg-sup2">
                    <Simbolo id={id} tamanho={40} />
                    <span className="text-center text-[11px] leading-tight text-sec">{SIMBOLOS[id].palavra}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="pb-4 text-[12px] leading-relaxed text-rot">
            Para uma coisa que não esteja nesta lista, escolhe o símbolo mais parecido e muda a
            palavra depois. Os símbolos são desenhados um a um — não há forma de criar um novo aqui.
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorRotina({ dados, qual, atualizar }) {
  const [aJuntar, setAJuntar] = useState(false);
  const [aEditar, setAEditar] = useState(null);
  const passos = dados.rotinas[qual] || [];

  function juntar(simbolo) {
    atualizar((d) => {
      const p = { id: novoId(), simbolo, palavra: SIMBOLOS[simbolo].palavra };
      if (simbolo === "hoje") p.porDia = { seg: "", ter: "", qua: "", qui: "", sex: "" };
      d.rotinas = { ...d.rotinas, [qual]: [...(d.rotinas[qual] || []), p] };
    });
    setAJuntar(false);
  }
  function mudar(id, campos) {
    atualizar((d) => {
      d.rotinas = { ...d.rotinas, [qual]: d.rotinas[qual].map((p) => p.id === id ? { ...p, ...campos } : p) };
    });
  }
  function remover(id) {
    atualizar((d) => { d.rotinas = { ...d.rotinas, [qual]: d.rotinas[qual].filter((p) => p.id !== id) }; });
    setAEditar(null);
  }
  function mover(i, delta) {
    atualizar((d) => {
      const l = [...d.rotinas[qual]], j = i + delta;
      if (j < 0 || j >= l.length) return;
      [l[i], l[j]] = [l[j], l[i]];
      d.rotinas = { ...d.rotinas, [qual]: l };
    });
  }

  const p = aEditar ? passos.find((x) => x.id === aEditar) : null;

  return (
    <div>
      {passos.length === 0 && <Vazio>Ainda não há passos.</Vazio>}
      <div className="space-y-1">
        {passos.map((x, i) => (
          <div key={x.id} className="flex items-center gap-2 rounded-xl bg-sup2 px-2 py-2">
            <Simbolo id={x.simbolo} tamanho={28} />
            <button className="min-w-0 flex-1 truncate text-left text-[14px] text-texto"
                    onClick={() => setAEditar(x.id)}>
              {x.palavra}{x.porDia && <span className="text-rot"> · por dia</span>}
            </button>
            <button className="px-1 text-[13px] text-rot" onClick={() => mover(i, -1)} aria-label="subir">↑</button>
            <button className="px-1 text-[13px] text-rot" onClick={() => mover(i, 1)} aria-label="descer">↓</button>
          </div>
        ))}
      </div>

      <button className="mt-2 w-full rounded-xl border border-dashed border-contorno py-2 text-[13px] text-sec"
              onClick={() => setAJuntar(true)}>+ Juntar passo</button>

      {passos.length > 8 && (
        <div className="mt-3 rounded-xl bg-laranja/10 px-3 py-2.5 text-[12px] leading-relaxed text-laranja">
          {passos.length} passos é muito para uma rotina. Acima de oito, a coisa costuma morrer ao
          terceiro dia. Vale a pena juntar passos — «vestir-se» em vez de quatro passos separados.
        </div>
      )}

      {aJuntar && <SeletorSimbolo aoEscolher={juntar} aoFechar={() => setAJuntar(false)} />}

      {p && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-texto/30" onClick={() => setAEditar(null)} />
          <div className="relative max-h-[85vh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-fundo subir">
            <div className="sticky top-0 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
              <div className="text-[15px] font-semibold text-texto">Passo</div>
              <button className="px-2 py-1 text-[14px] text-sec" onClick={() => setAEditar(null)}>Fechar</button>
            </div>
            <div className="px-4 py-4">
              <div className="flex items-center gap-3">
                <Simbolo id={p.simbolo} tamanho={52} />
                <div className="flex-1">
                  <Campo etiqueta="A palavra que a criança vê" value={p.palavra}
                         onChange={(e) => mudar(p.id, { palavra: e.target.value })} />
                </div>
              </div>

              {p.porDia && (
                <div className="mt-5">
                  <Rotulo>O que é de cada dia</Rotulo>
                  <div className="mt-2 space-y-1.5">
                    {DIAS_UTEIS.map((d) => (
                      <div key={d} className="flex items-center gap-2">
                        <span className="w-10 shrink-0 text-[13px] text-sec">{DIA_CURTO[d]}</span>
                        <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-laranja"
                          placeholder="natação, flauta…" value={p.porDia[d] || ""}
                          onChange={(e) => mudar(p.id, { porDia: { ...p.porDia, [d]: e.target.value } })} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-[11px] leading-relaxed text-rot">
                    Os dias em branco não mostram este passo. A rotina passa a ter comprimento
                    diferente conforme o dia — numa criança rígida isso pode dar atrito nas
                    primeiras semanas; nesse caso, escrever alguma coisa nos cinco dias.
                  </div>
                </div>
              )}

              <Botao tom="perigo" className="mt-6 w-full" onClick={() => remover(p.id)}>
                Tirar este passo
              </Botao>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   O PLANO DE DEITAR
   Desvanecimento gradual: a hora de deitar recua alguns minutos de cada vez,
   até chegar onde tem de estar. Uma criança que passa de 23h para 21h de um
   dia para o outro fica duas horas na cama acordada, e a cama passa a ser o
   sítio onde se está acordado — que é exatamente o que não se quer.

   A descida é por calendário, não por mérito: nada aqui julga a criança nem
   depende de ela ter corrido bem. Se a semana correr mal, o adulto segura o
   degrau em vez de a família falhar contra um plano rígido.
   -------------------------------------------------------------------------- */
function PlanoDeitar({ dados, hoje, atualizar }) {
  const p = dados.config.deitar;
  const estado = estadoDoPlano(dados, hoje);
  /* Mexer nas horas ou no ritmo recomeça a contagem a partir de hoje: senão a
     descida seguinte podia chegar já esta noite, logo a seguir a um ajuste. */
  const mudar = (c) => atualizar((d) => {
    const recomeca = "horaAtual" in c || "horaAlvo" in c || "passoMin" in c || "diasPorDegrau" in c;
    d.config = { ...d.config, deitar: { ...d.config.deitar, ...c,
      ...(recomeca ? { proximaDescida: somaDias(hoje, c.diasPorDegrau || d.config.deitar.diasPorDegrau) } : {}) } };
  });

  function ligar() {
    atualizar((d) => {
      d.config = { ...d.config, deitar: { ...d.config.deitar, ativo: true,
        proximaDescida: somaDias(hoje, d.config.deitar.diasPorDegrau) } };
    });
  }
  function segurar() {
    mudar({ proximaDescida: somaDias(p.proximaDescida || hoje, p.diasPorDegrau) });
  }
  function recuar() {
    mudar({ horaAtual: paraHora(emMinutos(p.horaAtual) + p.passoMin),
            proximaDescida: somaDias(hoje, p.diasPorDegrau) });
  }

  if (!p.ativo) {
    return (
      <div className="space-y-4">
        <div className="text-[13px] leading-relaxed text-sec">
          Serve para as alturas em que a hora de deitar se deslocou — férias, mudança de horário —
          e é preciso trazê-la de volta. A app baixa a hora alguns minutos de cada vez, sozinha,
          em vez de a família tentar cortar tudo de uma noite para a outra.
        </div>
        <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
          A rotina da noite conduz a sequência, mas não trata do desfasamento: uma criança pode
          fazer todos os passos impecavelmente às 22h30 e continuar a dormir pouco.
        </div>
        <Botao tom="forte" className="w-full" onClick={ligar}>Começar um plano</Botao>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-roxo/5 px-4 py-4 text-center">
        <Rotulo className="text-roxo/70">Hoje</Rotulo>
        <div className="mt-1 text-[28px] font-semibold text-texto">{p.horaAtual}</div>
        {estado.chegou ? (
          <div className="mt-1 text-[13px] text-turquesa">Chegou à hora combinada.</div>
        ) : (
          <div className="mt-1 text-[13px] text-sec">
            Desce para {paraHora(Math.max(emMinutos(p.horaAlvo), emMinutos(p.horaAtual) - p.passoMin))}
            {estado.diasAteProxima === 0 ? " esta noite"
              : estado.diasAteProxima === 1 ? " amanhã"
              : ` daqui a ${estado.diasAteProxima} dias`}.
          </div>
        )}
      </div>

      {!estado.chegou && (
        <div className="text-center text-[12px] text-rot">
          Faltam {estado.faltamDegraus} {estado.faltamDegraus === 1 ? "degrau" : "degraus"} até às{" "}
          {p.horaAlvo} — cerca de {estado.faltamDias} dias.
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-1 text-[12px] text-sec">Hora de agora</div>
          <input type="time" value={p.horaAtual} onChange={(e) => mudar({ horaAtual: e.target.value })}
            className="w-full rounded-lg border border-contorno bg-sup px-2 py-2 text-[14px] text-texto outline-none focus:border-laranja" />
        </div>
        <div>
          <div className="mb-1 text-[12px] text-sec">Onde queremos chegar</div>
          <input type="time" value={p.horaAlvo} onChange={(e) => mudar({ horaAlvo: e.target.value })}
            className="w-full rounded-lg border border-contorno bg-sup px-2 py-2 text-[14px] text-texto outline-none focus:border-laranja" />
        </div>
      </div>

      <div>
        <Rotulo>Quanto desce de cada vez</Rotulo>
        <div className="mt-2 flex gap-2">
          {[10, 15, 20].map((m) => (
            <button key={m} onClick={() => mudar({ passoMin: m })}
              className={"flex-1 rounded-xl border py-2 text-[13px] " +
                (p.passoMin === m ? "border-transparent bg-laranja text-white" : "border-contorno bg-sup text-texto")}>
              {m} min
            </button>
          ))}
        </div>
      </div>

      <div>
        <Rotulo>De quantas em quantas noites</Rotulo>
        <div className="mt-2 flex gap-2">
          {[1, 2, 3].map((d) => (
            <button key={d} onClick={() => mudar({ diasPorDegrau: d })}
              className={"flex-1 rounded-xl border py-2 text-[13px] " +
                (p.diasPorDegrau === d ? "border-transparent bg-laranja text-white" : "border-contorno bg-sup text-texto")}>
              {d === 1 ? "todas" : `${d} noites`}
            </button>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
          Quinze minutos de duas em duas noites é o ritmo de partida. Se a criança estiver a demorar
          muito a adormecer na hora nova, é sinal de que se está a andar depressa de mais.
        </div>
      </div>

      {!estado.chegou && (
        <div className="flex gap-2">
          <Botao className="flex-1" onClick={segurar}>Segurar mais uns dias</Botao>
          <Botao tom="linha" className="flex-1" onClick={recuar}>Recuar um degrau</Botao>
        </div>
      )}

      <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
        A descida é por calendário e nada aqui julga a criança. Se a semana correr mal, segure-se o
        degrau — é melhor do que a família falhar contra um plano rígido.
        <br /><br />
        Os fins de semana contam. Deixar recuar duas horas ao sábado desfaz o que se ganhou durante
        a semana, e é a razão mais frequente para estes planos não chegarem ao fim.
      </div>

      <Botao tom="perigo" className="w-full" onClick={() => mudar({ ativo: false })}>
        Terminar o plano
      </Botao>
    </div>
  );
}

/* --------------------------------------------------------------------------
   PERGUNTAS EM ESPERA
   Se ninguém respondeu no fecho, a pergunta espera três dias na área dos
   adultos e depois desaparece. Não se acumula e não cobra.
   -------------------------------------------------------------------------- */
function pendentes(dados, hoje) {
  const out = [];
  Object.keys(dados.progresso || {}).forEach((data) => {
    const n = distanciaDias(data, hoje);
    if (n < 1 || n > 3) return;
    ["manha", "noite"].forEach((qual) => {
      const r = registoDe(dados, data, qual);
      if (r.feita && !r.ajuda) out.push({ data, qual });
    });
  });
  return out.sort((a, b) => b.data.localeCompare(a.data));
}

function SeccaoPendentes({ dados, hoje, atualizar }) {
  const lista = pendentes(dados, hoje);
  if (!lista.length) return <Vazio>Nada à espera de resposta.</Vazio>;

  function responder(data, qual, id) {
    atualizar((d) => {
      const dia = { ...(d.progresso[data] || {}) };
      dia[qual] = { ...registoDe(d, data, qual), ajuda: id };
      d.progresso = { ...d.progresso, [data]: dia };
    });
  }

  return (
    <div className="space-y-3">
      {lista.map(({ data, qual }) => (
        <div key={data + qual} className="rounded-xl border border-contorno p-3">
          <div className="text-[13px] text-sec">
            {qual === "manha" ? "Manhã" : "Noite"} de {NOME_DIA[diaSemana(data)]}, {dataPorExtenso(data)}
          </div>
          <div className="mt-2 flex flex-col gap-1.5">
            {RESPOSTAS.map((r) => (
              <button key={r.id} onClick={() => responder(data, qual, r.id)}
                className="rounded-lg bg-sup2 px-3 py-2 text-left text-[13px] text-texto transicao active:bg-contorno">
                {r.texto}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------------
   CÓPIA DE SEGURANÇA E RESUMO
   -------------------------------------------------------------------------- */
function SeccaoCopia({ dados, recarregar }) {
  const [colado, setColado] = useState("");
  const [aviso, setAviso] = useState("");

  function exportar() {
    const b = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `rotina-${hojeLogico()}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setAviso("Ficheiro guardado.");
  }
  async function restaurar(t) {
    try {
      const d = JSON.parse(t);
      if (!d || typeof d !== "object" || !("rotinas" in d)) throw new Error();
      await escreverArquivo(d); recarregar(); setAviso("Restaurado."); setColado("");
    } catch (e) { setAviso("Esse texto não é uma cópia desta app."); }
  }
  function ficheiro(ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => restaurar(String(r.result));
    r.readAsText(f);
  }

  return (
    <div className="space-y-4">
      <div className="text-[13px] leading-relaxed text-sec">
        Tudo o que está aqui fica só neste telemóvel. Se o aparelho se perder ou for trocado,
        perde-se. Guardar uma cópia de vez em quando resolve isso.
      </div>
      <Botao className="w-full" onClick={exportar}>Guardar uma cópia</Botao>
      <div>
        <Rotulo>Restaurar</Rotulo>
        <input type="file" accept="application/json,.json" onChange={ficheiro}
          className="mt-2 w-full text-[13px] text-sec file:mr-3 file:rounded-lg file:border file:border-contorno file:bg-sup2 file:px-3 file:py-2 file:text-[13px] file:text-texto" />
        <textarea rows="3" value={colado} onChange={(e) => setColado(e.target.value)}
          placeholder="ou cola aqui o conteúdo da cópia"
          className="mt-2 w-full rounded-xl border border-contorno bg-sup px-3 py-2 text-[13px] text-texto placeholder:text-rot outline-none focus:border-laranja" />
        {colado.trim() && (
          <Botao tom="perigo" className="mt-2 w-full" onClick={() => restaurar(colado)}>
            Substituir tudo pelo que está aqui
          </Botao>
        )}
        <div className="mt-1.5 text-[11px] text-rot">Restaurar apaga o que está agora na app.</div>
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
  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") aoFechar(); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aoFechar]);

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

/* --------------------------------------------------------------------------
   VISTA DOS ADULTOS
   -------------------------------------------------------------------------- */
function VistaAdultos({ dados, hoje, atualizar, recarregar, aoSair }) {
  const [aberta, setAberta] = useState("manha");
  const [resumo, setResumo] = useState(false);
  const alternar = (k) => setAberta((a) => (a === k ? null : k));
  const cfg = dados.config;
  const mudar = (c) => atualizar((d) => { d.config = { ...d.config, ...c }; });
  const emEspera = pendentes(dados, hoje).length;
  const planoAdulto = estadoDoPlano(dados, hoje);

  function alternarDiaSemEscola(data) {
    atualizar((d) => {
      const n = { ...d.diasSemEscola };
      if (n[data]) delete n[data]; else n[data] = true;
      d.diasSemEscola = n;
    });
  }

  return (
    <div className="px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <Rotulo>Área dos adultos</Rotulo>
        <button className="text-[13px] font-medium text-laranja" onClick={aoSair}>Voltar à criança</button>
      </div>

      <div className="space-y-2.5">
        <Seccao titulo="Rotina da manhã" resumo={`${dados.rotinas.manha.length} passos`}
                aberta={aberta === "manha"} aoAlternar={() => alternar("manha")}>
          <EditorRotina dados={dados} qual="manha" atualizar={atualizar} />
        </Seccao>

        <Seccao titulo="Rotina da noite" resumo={`${dados.rotinas.noite.length} passos`}
                aberta={aberta === "noite"} aoAlternar={() => alternar("noite")}>
          <EditorRotina dados={dados} qual="noite" atualizar={atualizar} />
        </Seccao>

        <Seccao titulo="O quadro e o prémio"
                resumo={`${dados.quadro.pecas} de ${cfg.pecasPorQuadro} peças`}
                aberta={aberta === "quadro"} aoAlternar={() => alternar("quadro")}>
          <div className="space-y-4">
            <div>
              <div className="mb-1 text-[12px] text-sec">Quantas peças até ao prémio</div>
              <div className="flex items-center gap-2">
                <input type="number" min="6" max="24" value={cfg.pecasPorQuadro}
                  onChange={(e) => mudar({ pecasPorQuadro: Math.max(6, Math.min(24, Number(e.target.value) || 12)) })}
                  className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-laranja" />
                <span className="text-[13px] text-sec">entre 6 e 24</span>
              </div>
              <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
                Com as duas rotinas, 12 peças são cerca de seis dias. Com uma só, cerca de duas
                semanas. É este número que regula a distância ao prémio.
              </div>
            </div>
            <Campo etiqueta="O prémio deste quadro" placeholder="escolher o filme de sábado…"
              value={dados.premio} onChange={(e) => atualizar((d) => { d.premio = e.target.value; })} />
            <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
              O quadro nunca recua. Uma semana má faz o caminho andar devagar; nunca o apaga.
              Estes prémios não são pontos e não se trocam por nada: se a família também usa o
              Pontos em Família, a rotina paga-se aqui ou entra como meta lá, nunca as duas coisas.
            </div>
            <div className="w-full max-w-[220px]">
              <Quadro indice={dados.quadro.indice} reveladas={dados.quadro.pecas}
                      total={cfg.pecasPorQuadro} className="border border-contorno" />
            </div>
          </div>
        </Seccao>

        <Seccao titulo="Dias e hora" resumo={cfg.mostrarHoraSaida ? `sai às ${cfg.horaSaida}` : "sem hora de sair"}
                aberta={aberta === "dias"} aoAlternar={() => alternar("dias")}>
          <div className="space-y-5">
            <Campo etiqueta="Como se chama (opcional, aparece no resumo)" value={cfg.nome}
                   onChange={(e) => mudar({ nome: e.target.value })} />

            <button onClick={() => atualizar((d) => { d.semManhaFimDeSemana = !d.semManhaFimDeSemana; })}
              className="flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
              <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                (dados.semManhaFimDeSemana ? "border-transparent bg-laranja" : "border-contorno")}>
                {dados.semManhaFimDeSemana ? "✓" : ""}
              </span>
              <span className="text-[13px] text-texto">
                Sem rotina da manhã ao fim de semana
                <span className="block text-[12px] text-rot">Não se fabricam falhas em dias vazios.</span>
              </span>
            </button>

            <div>
              <Rotulo>Dias sem escola</Rotulo>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {Array.from({ length: 14 }, (_, i) => somaDias(hoje, i)).map((data) => {
                  const fora = !!dados.diasSemEscola[data];
                  return (
                    <button key={data} onClick={() => alternarDiaSemEscola(data)}
                      className={"rounded-lg border px-2 py-1.5 text-[12px] transicao " +
                        (fora ? "border-transparent bg-magenta text-white" : "border-contorno bg-sup text-sec")}>
                      {daIso(data).getDate()}/{daIso(data).getMonth() + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-1.5 text-[11px] text-rot">
                Férias, feriados, dias de doença. Nesses dias a rotina da manhã não aparece.
              </div>
            </div>

            <div>
              <button onClick={() => mudar({ mostrarHoraSaida: !cfg.mostrarHoraSaida })}
                className="flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
                <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                  (cfg.mostrarHoraSaida ? "border-transparent bg-laranja" : "border-contorno")}>
                  {cfg.mostrarHoraSaida ? "✓" : ""}
                </span>
                <span className="text-[13px] text-texto">
                  Mostrar a linha que encolhe, de manhã
                  <span className="block text-[12px] text-rot">
                    Uma linha que vai ficando mais curta até à hora de sair. Sem relógio e sem
                    números: uma criança de cinco anos não lê horas, mas vê o espaço a acabar.
                  </span>
                </span>
              </button>
              {cfg.mostrarHoraSaida && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[12px] text-sec">Sai de casa às</span>
                  <input type="time" value={cfg.horaSaida} onChange={(e) => mudar({ horaSaida: e.target.value })}
                    className="rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-laranja" />
                </div>
              )}
            </div>
          </div>
        </Seccao>

        <Seccao titulo="A hora de deitar"
                resumo={cfg.deitar.ativo
                  ? (planoAdulto && planoAdulto.chegou
                      ? `chegou às ${cfg.deitar.horaAlvo}`
                      : `às ${cfg.deitar.horaAtual}, a caminho das ${cfg.deitar.horaAlvo}`)
                  : "desligado"}
                aberta={aberta === "deitar"} aoAlternar={() => alternar("deitar")}>
          <PlanoDeitar dados={dados} hoje={hoje} atualizar={atualizar} />
        </Seccao>

        <Seccao titulo="Registo de ajuda"
                resumo={cfg.registoAjuda ? (emEspera ? `${emEspera} à espera de resposta` : "ligado") : "desligado"}
                aberta={aberta === "ajuda"} aoAlternar={() => alternar("ajuda")}>
          <div className="space-y-4">
            <button onClick={() => mudar({ registoAjuda: !cfg.registoAjuda })}
              className="flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
              <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                (cfg.registoAjuda ? "border-transparent bg-laranja" : "border-contorno")}>
                {cfg.registoAjuda ? "✓" : ""}
              </span>
              <span className="text-[13px] text-texto">
                Perguntar, no fim de cada rotina, como correu
                <span className="block text-[12px] text-rot">
                  Uma pergunta por rotina, para o adulto responder — não por passo. Desligado por
                  omissão: registar «sozinho ou com ajuda» em cada passo, duas vezes por dia durante
                  meses, seria um registo fino do desempenho de uma criança pequena, e isso é outra
                  coisa.
                </span>
              </span>
            </button>
            {cfg.registoAjuda && (
              <div>
                <Rotulo>À espera de resposta</Rotulo>
                <div className="mt-2"><SeccaoPendentes dados={dados} hoje={hoje} atualizar={atualizar} /></div>
                <div className="mt-2 text-[11px] leading-relaxed text-rot">
                  As perguntas esperam três dias e depois desaparecem. O registo vai ter buracos —
                  é por isso que o resumo diz sempre em quantos dias houve resposta.
                </div>
              </div>
            )}
          </div>
        </Seccao>

        <Seccao titulo="Cópia de segurança" resumo="guardar e restaurar"
                aberta={aberta === "copia"} aoAlternar={() => alternar("copia")}>
          <SeccaoCopia dados={dados} recarregar={recarregar} />
        </Seccao>

        <Cartao className="px-4 py-4">
          <Rotulo>Para a consulta</Rotulo>
          <div className="mt-1.5 text-[13px] text-sec">
            Um texto com onde a rotina se costuma partir e como têm corrido as últimas semanas.
          </div>
          <Botao tom="forte" className="mt-3 w-full" onClick={() => setResumo(true)}>Fazer o resumo</Botao>
        </Cartao>
      </div>

      {resumo && <FolhaResumo dados={dados} hoje={hoje} aoFechar={() => setResumo(false)} />}
    </div>
  );
}

/* --------------------------------------------------------------------------
   PORTA DOS ADULTOS
   Um código de quatro algarismos. Não é segurança: é para uma criança de cinco
   anos não reescrever a rotina por engano enquanto espera pelo pequeno-almoço.
   -------------------------------------------------------------------------- */
function Porta({ codigo, aoEntrar, aoSair }) {
  const [t, setT] = useState("");
  const [erro, setErro] = useState(false);
  function tentar(v) {
    if (v.length < 4) return;
    if (v === codigo) aoEntrar(); else { setErro(true); setT(""); }
  }
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6">
      <Rotulo>Área dos adultos</Rotulo>
      <input inputMode="numeric" autoFocus value={t} maxLength="4"
        onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 4); setT(v); setErro(false); tentar(v); }}
        className="mt-4 w-40 rounded-xl border border-contorno bg-sup px-4 py-3 text-center text-[28px] tracking-[0.4em] text-texto outline-none focus:border-laranja"
        placeholder="••••" />
      {erro && <div className="mt-2 text-[13px] text-magenta">Não é esse.</div>}
      <button className="mt-6 text-[13px] text-sec" onClick={aoSair}>Voltar</button>
    </div>
  );
}

/* --------------------------------------------------------------------------
   ARRANQUE
   -------------------------------------------------------------------------- */
function Arranque({ aoComecar }) {
  const [codigo, setCodigo] = useState("");
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-[420px] flex-col justify-center px-5 py-10">
      <div className="flex items-center">
        {DESENHO}
      </div>
      <div className="mt-4 text-[22px] font-semibold leading-tight text-texto">
        Rotina da manhã<br />e da noite
      </div>

      <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-texto">
        <p>
          A app vive neste telemóvel, mas <span className="font-semibold">quem toca é a criança</span>.
          A rotina passa a ser a autoridade, em vez da voz do adulto — e é isso que a faz funcionar.
        </p>
        <p>
          Deixem o telemóvel <span className="font-semibold">pousado sempre no mesmo sítio</span>,
          na bancada da cozinha ou onde combinarem. Se andar pela casa, fica a competir com tudo o
          resto que tem lá dentro.
        </p>
        <p>
          Não é preciso deixar a app aberta: ao reabrir, cai no passo onde estava. Nada é enviado a
          ninguém e não há notificações.
        </p>
        <p className="text-sec">
          Juntem a app ao ecrã principal do telemóvel — além de ser mais fácil de abrir, é assim que
          os dados ficam seguros.
        </p>
      </div>

      <div className="mt-7">
        <Campo etiqueta="Um código de quatro algarismos para a área dos adultos"
          inputMode="numeric" maxLength="4" placeholder="1234" value={codigo}
          onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 4))} />
        <div className="mt-1.5 text-[11px] text-rot">
          Não é segurança: é para uma criança pequena não reescrever a rotina por engano.
        </div>
      </div>

      <Botao tom="forte" className={"mt-6 w-full " + (codigo.length < 4 ? "opacity-40" : "")}
             disabled={codigo.length < 4} onClick={() => aoComecar(codigo)}>Começar</Botao>
      <Assinatura className="mt-8" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   APLICAÇÃO
   -------------------------------------------------------------------------- */
function App() {
  const [dados, setDados] = useState(null);
  const [vista, setVista] = useState("crianca");
  const [aCorrer, setACorrer] = useState(null);
  const hoje = hojeLogico();

  useEffect(() => {
    (async () => {
      const d = await lerArquivo();
      d.aberturas = { ...(d.aberturas || {}), [hoje]: true };
      avancarPlanoDeitar(d, hoje);
      setDados(d);
      await escreverArquivo(d);
    })();
  }, []);

  function atualizar(mutador) {
    setDados((anterior) => {
      const d = { ...anterior };
      mutador(d);
      escreverArquivo(d);
      return d;
    });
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

  if (aCorrer) {
    return <Correr dados={dados} qual={aCorrer} data={hoje} atualizar={atualizar}
                   aoSair={() => setACorrer(null)} />;
  }

  return (
    <div className="min-h-[100dvh] bg-fundo">
      <header className="border-b border-contorno bg-sup">
        <div className="mx-auto flex max-w-[520px] items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-texto">Rotina da manhã e da noite</div>
            <Assinatura className="justify-start" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[520px]">
        {vista === "crianca" && (
          <VistaCrianca dados={dados} data={hoje} atualizar={atualizar}
                        aoCorrer={setACorrer} aoAdultos={() => setVista("porta")} />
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
