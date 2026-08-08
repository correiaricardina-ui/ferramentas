import React, { useState, useEffect, useMemo, useRef } from "react";

/* ------------------------------------------------------------------ *
 *  ENTRE IRMÃOS — estar bem juntos, e saber parar quando não se está
 *  Ricardina Correia · Psicologia Pediátrica
 *  v2.0
 *
 *  Dois canais separados de propósito:
 *
 *  JUNTOS   o baralho de cartas e os momentos bons. É a entrada da app.
 *           Só daqui vêm peças para o mosaico.
 *  AGORA    o protocolo de mediação. Não dá peças nenhumas e não custa
 *           peças nenhumas. Se um conflito valesse alguma coisa, haveria
 *           razão para o encenar ou para o esconder.
 *
 *  A ligação entre os dois canais está cortada de propósito: nada do que
 *  se registe em Agora muda o que a app faz em Juntos.
 * ------------------------------------------------------------------ */

const KEY = "entre-irmaos:v1";

const C = {
  ink: "#F6F7FA",
  deep: "#F3F5F9",
  card: "#FFFFFF",
  edge: "#E2E7EF",
  lilac: "#33465C",
  dim: "#6E86A6",
  steel: "#9FB6D0",
  magenta: "#E24B78",
  lime: "#12A594",
  tangerine: "#D97008",
  sky: "#7B5BD6",
};

const CORES = ["#E24B78", "#12A594", "#D97008", "#7B5BD6", "#0E7FD4", "#C2410C"];
const DISPLAY = '"Avenir Next", ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI", system-ui, sans-serif';
const BODY = 'ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI", system-ui, sans-serif';
const MARCA = "data:image/png;base64,MARCA_TOKEN";

const ICONES = ["🦊","🐼","🐯","🦄","🐸","🐙","🦖","🐝","🦉","🐨","🦁","🐬","🐢","🦋","🐧","🐰","⚽","🚀","🌟","🎸"];

const uid = () => Math.random().toString(36).slice(2, 10);
const PECAS_MOSAICO = 24;
const PECAS_POR_CARTA = 4;

/* --------------------------- listas de partida --------------------------- */

const REGRAS = [
  "Não se bate, não se belisca, não se empurra.",
  "Não se chama nomes.",
  "O que é de um só se usa com licença.",
  "Quando alguém diz para, para-se.",
  "Se ficar difícil, chama-se um adulto — não é queixinha, é pedir ajuda.",
];

const MOTIVOS = [
  "Um objeto ou brinquedo",
  "A vez de jogar ou de escolher",
  "O espaço ou o quarto",
  "Provocações",
  "Ecrãs",
  "Ciúmes de atenção",
  "Bateram-se",
  "Outra coisa",
];

const REPARACOES = [
  "Pedir desculpa",
  "Emprestar depois",
  "Ajudar a arrumar o que se desarrumou",
  "Brincar juntos dez minutos",
  "Escrever ou desenhar um bilhete",
];

const EMOCOES = [
  { id: "zanga", nome: "Zangado", emoji: "😠" },
  { id: "triste", nome: "Triste", emoji: "😢" },
  { id: "injusto", nome: "Foi injusto", emoji: "⚖️" },
  { id: "medo", nome: "Assustado", emoji: "😰" },
  { id: "posto", nome: "Posto de lado", emoji: "🫥" },
  { id: "envergonhado", nome: "Envergonhado", emoji: "😳" },
];

const DESFECHOS = [
  { id: "sozinhos", nome: "Resolveram sozinhos", cor: "#12A594" },
  { id: "adulto", nome: "Com ajuda de um adulto", cor: "#7B5BD6" },
  { id: "adiado", nome: "Ficou para depois", cor: "#D97008" },
  { id: "sem", nome: "Não se resolveu", cor: "#E24B78" },
];

const GRUPOS = {
  juntos: "Estar bem juntos",
  conhecer: "Conhecer o outro",
  fazer: "Fazer alguma coisa para alguém",
  combinar: "Combinar sem estar zangado",
  corpo: "O corpo antes das palavras",
};

/* O baralho.
   min  — idade mínima do mais novo do par
   max  — idade a partir da qual a carta soa infantil ao mais velho
   A/B  — papéis que trocam de uma carta para a outra
   todos — sai à casa inteira, e não a um par
   adulto — precisa de autorização de quem está em casa */
const BARALHO = [
  { id: "jogo-do-outro", grupo: "juntos", titulo: "O jogo do outro",
    texto: "Cada um ensina ao outro um jogo que ele não sabe jogar.",
    A: "ensina primeiro", B: "aprende primeiro", min: 5, max: 16 },
  { id: "vinte-minutos", grupo: "juntos", titulo: "Vinte minutos à escolha dele",
    texto: "Um escolhe o que se faz, o outro alinha sem discutir.",
    A: "escolhe", B: "alinha", min: 5, max: 16 },
  { id: "comeca-um", grupo: "juntos", titulo: "Começa um, acaba o outro",
    texto: "Construir ou desenhar à vez, sem combinar nada antes.",
    A: "começa", B: "acaba", min: 5, max: 14 },
  { id: "musicas", grupo: "juntos", titulo: "As músicas dos dois",
    texto: "Três músicas cada um. Ouvem-se as seis, do princípio ao fim.",
    todos: true, min: 7, max: 18 },
  { id: "receita", grupo: "juntos", titulo: "Uma receita a quatro mãos",
    texto: "Quem lê não mexe, quem mexe não lê.",
    A: "lê", B: "mexe", adulto: true, min: 5, max: 18 },
  { id: "piquenique", grupo: "juntos", titulo: "O piquenique no chão da sala",
    texto: "Preparar e comer no sítio errado da casa.",
    todos: true, adulto: true, min: 5, max: 14 },

  { id: "tres-coisas", grupo: "conhecer", titulo: "Três coisas que eu não sabia",
    texto: "Três perguntas cada um, daquelas cuja resposta ainda não se sabe.", min: 6, max: 18 },
  { id: "escolheria", grupo: "conhecer", titulo: "O que é que ele escolheria?",
    texto: "Adivinhar cinco escolhas do outro. Só depois se confere.", min: 6, max: 18 },
  { id: "entrevista", grupo: "conhecer", titulo: "A entrevista",
    texto: "Cinco minutos a perguntar sobre aquilo de que o outro mais gosta. Quem pergunta não interrompe.",
    A: "pergunta primeiro", B: "responde primeiro", min: 7, max: 18 },
  { id: "dia-perfeito", grupo: "conhecer", titulo: "O dia perfeito dele",
    texto: "Cada um escreve ou desenha o dia perfeito do outro.", min: 6, max: 14 },

  { id: "surpresa", grupo: "fazer", titulo: "Uma surpresa para quem cá vive",
    texto: "Planeada em segredo pelos dois, feita pelos dois.", adulto: true, min: 5, max: 18 },
  { id: "bilhete", grupo: "fazer", titulo: "O bilhete escondido",
    texto: "Cada um esconde um bilhete para o outro encontrar durante a semana.", min: 5, max: 12 },
  { id: "arrumar", grupo: "fazer", titulo: "Arrumar o que ninguém pediu",
    texto: "Escolher juntos uma coisa da casa e tratar dela. Não vale o quarto de nenhum dos dois.",
    min: 6, max: 18 },
  { id: "jantar-sexta", grupo: "fazer", titulo: "O jantar de sexta",
    texto: "Chegar a acordo sobre uma refeição e propô-la.", adulto: true, min: 6, max: 18 },

  { id: "divide-escolhe", grupo: "combinar", titulo: "Um divide, o outro escolhe",
    texto: "A regra mais antiga do mundo, aplicada a alguma coisa que se reparta hoje.",
    A: "divide", B: "escolhe", min: 5, max: 14 },
  { id: "regra-nova", grupo: "combinar", titulo: "A regra nova",
    texto: "Inventar juntos uma regra para aquilo que mais se repete cá em casa, e propô-la.",
    min: 7, max: 18 },
  { id: "calendario", grupo: "combinar", titulo: "O calendário do que é de um só",
    texto: "Combinar por escrito quem usa o quê e quando.", min: 7, max: 18 },
  { id: "duas-ideias", grupo: "combinar", titulo: "Duas ideias cada um",
    texto: "Escolher um problema pequeno da casa e dar duas ideias cada um. Hoje não se escolhe nenhuma.",
    min: 7, max: 18 },

  { id: "sinal", grupo: "corpo", titulo: "O sinal",
    texto: "Inventar um sinal só dos dois para dizer «estou a ficar zangado» sem falar.", min: 5, max: 16 },
  { id: "sitio-arrefecer", grupo: "corpo", titulo: "O sítio de arrefecer",
    texto: "Cada um mostra ao outro o seu sítio. Combina-se que ninguém vai lá atrás.", min: 5, max: 16 },
  { id: "energia", grupo: "corpo", titulo: "Gastar a energia",
    texto: "Vinte minutos lá fora, ou a dançar cá dentro. Os dois.",
    todos: true, adulto: true, min: 5, max: 14 },
  { id: "devagar", grupo: "corpo", titulo: "O mais devagar possível",
    texto: "Uma corrida em que ganha quem chegar em último.", min: 5, max: 12 },
];

const GRANDES = [
  "Uma tarde escolhida pelos dois, fora de casa",
  "Dormir os dois na sala",
  "Uma manhã sem horário nenhum",
];

/* Frases descritivas para quem conduz dizer em voz alta no fim.
   Descrevem o que se fez, não o que a criança é. */
/* As oito cartas para quem conduz.
   Aparecem uma de cada vez no fim de um episódio, pela ordem escrita, nunca
   repetidas, e ficam todas legíveis em Casa. Descrevem a jogada; não apontam
   a quem falha nela. */
const CARTAS_ADULTO = [
  { id: "quem-comecou", titulo: "Quem começou",
    texto: "Quem faz esta pergunta fica com o papel de juiz. E a partir do momento em que há juiz, as crianças deixam de discutir uma com a outra e passam a argumentar para o ouvido do adulto — quem contar melhor, ganha. Não é preciso saber quem começou para conduzir os sete passos até ao fim." },
  { id: "ideia-deles", titulo: "A ideia tem de ser deles",
    texto: "No passo das ideias há sempre a tentação de dar uma — normalmente porque é óbvia e porque está tudo cansado. Uma ideia vinda do adulto é a que ganha, e as duas crianças param de pensar. É preferível esperar por uma ideia má delas do que oferecer uma boa." },
  { id: "lado-mais-novo", titulo: "O lado do mais novo",
    texto: "Por omissão, tende a dar-se razão a quem chora, a quem é mais pequeno, ou a quem se queixou primeiro. O que o mais velho aprende com isso não é a partilhar: é que a queixa vence, e que não vale a pena tentar resolver antes de chamar um adulto." },
  { id: "igual-justo", titulo: "Igual não é o mesmo que justo",
    texto: "Tratar dois filhos exatamente da mesma maneira raramente é possível e nem sempre é bom. O que estraga a relação não é a diferença — é a diferença que a criança não consegue explicar a si própria. Vale sempre a pena dizer em voz alta a razão, mesmo quando parece evidente." },
  { id: "sozinhos-nem-sempre", titulo: "Deixá-los resolver sozinhos, mas não sempre",
    texto: "É bom conselho quando as forças são parecidas. Quando não são — quando um é muito mais velho, muito mais forte ou muito mais verbal — não intervir entrega a vitória ao mesmo, todas as vezes. Aí não se sai de cena: fica-se por perto, e usam-se os passos." },
  { id: "reparar-castigar", titulo: "Reparar não é castigar",
    texto: "A reparação não serve para a criança pagar o que fez. Serve para compor a relação, e por isso tem de ser alguma coisa que ela consiga fazer e que o irmão reconheça. Uma reparação imposta como castigo ensina a evitar o adulto, e não a compor nada." },
  { id: "elogiar-o-que-se-fez", titulo: "Elogiar o que se fez",
    texto: "Vale mais dizer «esperaste que ele acabasse de falar» do que «foste bem-comportado». A primeira descreve uma coisa que se pode repetir amanhã. A segunda é um veredicto sobre a criança — e um veredicto bom hoje abre a porta a um veredicto mau na semana seguinte." },
  { id: "sair-de-cena", titulo: "Sair de cena aos poucos",
    texto: "O objetivo não é conduzir bem os sete passos para sempre. É que, daqui a uns meses, eles consigam fazer três ou quatro deles sem ninguém. Convém ir passando de conduzir para assistir, e de assistir para só lembrar que a app existe." },
];

/* Níveis de autonomia.
   A descrição diz o que as crianças já fazem, e não o que se espera delas:
   um adulto orgulhoso escolhe o terceiro nível na primeira semana. */
const NIVEIS = [
  { id: "conduzo", nome: "Conduzo eu",
    quando: "Ainda sou eu que leio os passos em voz alta e que trato dos tempos." },
  { id: "assisto", nome: "Assisto",
    quando: "Já contam à vez sem se interromperem, e já dão ideias sem eu pedir." },
  { id: "sozinhos", nome: "Fazem sozinhos",
    quando: "Já abrem a app por iniciativa deles e chegam ao fim sem eu estar presente." },
];

const FRASES = [
  "Reparei que esperaste que ele acabasse de falar.",
  "Reparei que mudaste de ideias depois de o ouvires.",
  "Reparei que deste uma ideia que servia aos dois.",
  "Reparei que paraste quando te pediram para parar.",
  "Reparei que disseste o que querias sem chamar nomes.",
  "Reparei que aceitaste uma ideia que não era a tua.",
];

const emptyState = () => ({
  criancas: [],
  regras: REGRAS,
  motivos: MOTIVOS,
  reparacoes: REPARACOES,
  episodios: [],
  cartas: BARALHO.map((c) => ({ id: c.id, ativa: true, titulo: c.titulo, texto: c.texto })),
  extras: [],
  saidas: [],
  atual: null,
  momentos: [],
  parFoco: null,
  ritmo: "semanal",
  nivel: "conduzo",
  cartasLidas: [],
  updatedAt: 0,
});

/* ------------------------------ datas ------------------------------ */

function inicioSemanaHa(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  const dia = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dia - 7 * n);
  return d.getTime();
}
function dataCurta(ts) {
  return new Date(ts).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" });
}
function quandoFoi(ts) {
  const d = new Date(ts);
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const dia = new Date(ts); dia.setHours(0, 0, 0, 0);
  const diff = Math.round((hoje - dia) / 86400000);
  const hora = d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  if (diff === 0) return `hoje, ${hora}`;
  if (diff === 1) return `ontem, ${hora}`;
  return `${dataCurta(ts)}, ${hora}`;
}
const faixaHoraria = (ts) => {
  const h = new Date(ts).getHours();
  if (h < 9) return "de manhã, antes da escola";
  if (h < 13) return "meio da manhã";
  if (h < 16) return "hora de almoço e tarde";
  if (h < 19) return "fim da tarde";
  return "à noite";
};

/* --------------------------- o baralho --------------------------- */

const defCarta = (id, data) =>
  BARALHO.find((c) => c.id === id) || (data.extras || []).find((c) => c.id === id) || null;

function pares(criancas) {
  const out = [];
  for (let i = 0; i < criancas.length; i++)
    for (let j = i + 1; j < criancas.length; j++) out.push([criancas[i].id, criancas[j].id]);
  return out;
}
const mesmoPar = (a, b) => a && b && a.length === b.length && a.every((x) => b.indexOf(x) >= 0);

/* Escolhe a quem sai a carta.
   Com dois irmãos não há nada a escolher.
   Com três ou mais e um par indicado, duas em cada três cartas vão a esse par —
   a dose vai onde é precisa, e o irmão de fora continua a ter lugar. */
function escolherPar(data) {
  const todos = pares(data.criancas);
  if (todos.length === 0) return null;
  if (data.criancas.length === 2) return todos[0];

  const foco = data.parFoco && data.parFoco.every((id) => data.criancas.some((c) => c.id === id))
    ? data.parFoco : null;
  const n = (data.saidas || []).length;

  if (foco && n % 3 !== 2) return foco.slice();

  const outros = todos.filter((p) => !foco || !mesmoPar(p, foco));
  const lista = outros.length ? outros : todos;
  const ultimo = (p) => {
    const s = (data.saidas || []).find((x) => mesmoPar(x.par || [], p));
    return s ? s.ts : 0;
  };
  return lista.slice().sort((a, b) => ultimo(a) - ultimo(b))[0].slice();
}

function cabeNaIdade(def, par, data) {
  const idades = par
    .map((id) => (data.criancas.find((c) => c.id === id) || {}).idade)
    .filter((x) => typeof x === "number" && x > 0);
  if (idades.length < par.length) return true; /* sem idades, não se filtra nada */
  return Math.min.apply(null, idades) >= (def.min || 0) && Math.max.apply(null, idades) <= (def.max || 99);
}

function tirarCarta(data) {
  const par = escolherPar(data);
  if (!par) return null;
  const ativas = (data.cartas || []).filter((c) => c.ativa).map((c) => c.id);
  const defs = ativas.map((id) => defCarta(id, data)).filter(Boolean);
  const casa = data.criancas.length >= 3;
  const slotOutros = casa && data.parFoco && ((data.saidas || []).length % 3 === 2);

  let elegiveis = defs.filter((d) => cabeNaIdade(d, par, data));
  if (casa && !slotOutros) elegiveis = elegiveis.filter((d) => !d.todos);
  if (!elegiveis.length) elegiveis = defs.length ? defs : null;
  if (!elegiveis) return null;

  /* não repetir enquanto houver cartas por sair */
  const recentes = (data.saidas || []).slice(0, Math.max(0, elegiveis.length - 1)).map((s) => s.carta);
  const frescas = elegiveis.filter((d) => recentes.indexOf(d.id) < 0);
  const pool = frescas.length ? frescas : elegiveis;
  const def = pool[Math.floor(Math.random() * pool.length)];

  /* Os papéis trocam de uma carta com papéis para a seguinte, dentro do mesmo par.
     Só contam as cartas que tinham papéis: senão, uma carta sem papéis pelo meio
     desfaz a alternância e o «na carta seguinte, troca-se» deixa de ser verdade. */
  const anteriores = (data.saidas || []).filter((s) => {
    const d = defCarta(s.carta, data);
    return d && d.A && mesmoPar(s.par || [], par);
  });
  const inverso = anteriores.length ? !anteriores[0].inverso : false;

  return { carta: def.id, par: def.todos ? data.criancas.map((c) => c.id) : par, inverso, ts: Date.now() };
}

/* ------------------------------ peças ------------------------------ */

function Panel({ children, style }) {
  return (
    <div className="rounded-3xl p-4" style={{ background: C.card, border: `2px solid ${C.edge}`, ...style }}>
      {children}
    </div>
  );
}

function Titulo({ children, nota }) {
  return (
    <div className="flex items-end justify-between mb-3 gap-3">
      <h2 className="uppercase text-xs" style={{ fontFamily: BODY, letterSpacing: "0.18em", color: C.steel, fontWeight: 600 }}>
        {children}
      </h2>
      {nota && <span className="text-xs text-right" style={{ color: C.steel }}>{nota}</span>}
    </div>
  );
}

function Botao({ children, onClick, cor = C.sky, contorno, disabled, largo }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${largo ? "w-full " : ""}py-3 px-4 rounded-2xl font-bold`}
      style={{
        background: disabled ? "transparent" : contorno ? "transparent" : cor,
        color: disabled ? C.steel : contorno ? cor : C.ink,
        border: `2px solid ${disabled ? C.edge : cor}`,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}

function Cara({ emoji, cor, size = 38 }) {
  return (
    <span
      className="grid place-items-center rounded-full shrink-0"
      style={{ width: size, height: size, background: `${cor}26`, fontSize: Math.round(size * 0.55), lineHeight: 1 }}
    >
      {emoji || "🙂"}
    </span>
  );
}

/* Linha para quem conduz o protocolo.
   Roxo, que já é a cor de «com ajuda de um adulto» nos desfechos.
   Diz a jogada, não aponta a quem falha nela. */
function Conduz({ children }) {
  return (
    <div className="rounded-2xl p-3 mb-3" style={{ background: `${C.sky}12`, borderLeft: `4px solid ${C.sky}` }}>
      <div className="uppercase text-xs mb-1" style={{ letterSpacing: "0.16em", color: C.sky, fontWeight: 700 }}>
        Para quem conduz
      </div>
      <p className="text-sm" style={{ color: C.lilac }}>{children}</p>
    </div>
  );
}

/* ---------------------------- temporizador ---------------------------- */

function Relogio({ segundos, aoTerminar, etiqueta }) {
  const [resta, setResta] = useState(segundos);
  const [a, setA] = useState(false);
  const alvo = useRef(null);

  useEffect(() => { setResta(segundos); setA(false); }, [segundos, etiqueta]);

  useEffect(() => {
    if (!a) return;
    alvo.current = Date.now() + resta * 1000;
    const id = setInterval(() => {
      const falta = Math.max(0, Math.round((alvo.current - Date.now()) / 1000));
      setResta(falta);
      if (falta === 0) { setA(false); clearInterval(id); if (aoTerminar) aoTerminar(); }
    }, 250);
    return () => clearInterval(id);
  }, [a]);

  const pct = segundos ? (resta / segundos) * 100 : 0;
  const mm = String(Math.floor(resta / 60)).padStart(1, "0");
  const ss = String(resta % 60).padStart(2, "0");

  return (
    <div className="rounded-2xl p-4 text-center" style={{ background: C.deep }}>
      <div className="text-5xl" style={{ fontFamily: DISPLAY, fontWeight: 600, color: resta === 0 ? C.lime : C.lilac }}>
        {mm}:{ss}
      </div>
      <div className="h-2 rounded-full mt-3 overflow-hidden" style={{ background: C.edge }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: C.lime, transition: "width .3s linear" }} />
      </div>
      <div className="flex gap-2 mt-3">
        <Botao largo cor={C.lime} onClick={() => setA(!a)}>{a ? "Parar" : resta === 0 ? "Outra vez" : "Começar"}</Botao>
        <Botao contorno cor={C.dim} onClick={() => { setA(false); setResta(segundos); }}>Repor</Botao>
      </div>
    </div>
  );
}

/* ------------------------------- app ------------------------------- */

export default function App() {
  const [data, setData] = useState(emptyState());
  const [pronto, setPronto] = useState(false);
  const [tab, setTab] = useState("juntos");
  const [largo, setLargo] = useState(() => {
    try { return localStorage.getItem("ei:largo") === "1"; } catch (e) { return false; }
  });

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(KEY);
        const d = r && r.value ? JSON.parse(r.value) : null;
        if (d && d.criancas) setData({ ...emptyState(), ...d });
      } catch (e) { /* primeira utilização */ }
      setPronto(true);
    })();
  }, []);

  const guardar = (next) => {
    const carimbado = { ...next, updatedAt: Date.now() };
    setData(carimbado);
    (async () => {
      try { await window.storage.set(KEY, JSON.stringify(carimbado)); } catch (e) { /* sessão apenas */ }
    })();
  };

  const trocarEcra = () => setLargo((v) => {
    try { localStorage.setItem("ei:largo", v ? "0" : "1"); } catch (e) { /* segue */ }
    return !v;
  });

  if (!pronto) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3"
        style={{ background: C.ink, color: C.dim, fontFamily: BODY }}>
        <img src={MARCA} alt="" className="w-20" style={{ opacity: 0.9 }} />
        <div className="text-sm">A abrir…</div>
      </div>
    );
  }

  const semCriancas = data.criancas.length < 2;

  return (
    <div className="min-h-screen pb-28"
      style={{ background: C.ink, color: C.lilac, fontFamily: BODY, maxWidth: largo ? 1120 : 560, margin: "0 auto" }}>
      <style>{`
        @keyframes subir { from { transform: translateY(14px); opacity: 0 } to { transform: none; opacity: 1 } }
        .anim { animation: subir .35s ease both }
        input, select, textarea { font-family: inherit }
        button { -webkit-tap-highlight-color: transparent }
        button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid ${C.sky}; outline-offset: 2px }
        @media (prefers-reduced-motion: reduce) { .anim { animation: none !important } }
      `}</style>

      <header className="px-4 pt-7 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="uppercase text-xs" style={{ letterSpacing: "0.2em", color: C.dim }}>Ricardina Correia</div>
            <div className="uppercase text-xs mt-1" style={{ letterSpacing: "0.16em", color: C.steel }}>Psicologia Pediátrica</div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={trocarEcra} className="hidden sm:block px-3 py-2 rounded-full text-xs font-bold"
              style={{ border: `1px solid ${C.edge}`, color: C.dim }}>
              {largo ? "Telemóvel" : "Ecrã largo"}
            </button>
            <img src={MARCA} alt="" className="w-11" style={{ opacity: 0.9 }} />
          </div>
        </div>

        <h1 className="text-3xl mt-4 leading-none"
          style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: "-0.01em", color: C.lilac }}>
          Entre irmãos
        </h1>
        <p className="text-sm mt-2" style={{ color: C.dim }}>
          Estar bem juntos — e, quando não se está, parar e combinar.
        </p>
        <div className="flex gap-1 mt-4">
          {[C.magenta, C.lime].map((c) => (
            <span key={c} className="flex-1 rounded-full" style={{ height: 6, background: c }} />
          ))}
        </div>
      </header>

      <main className="px-4 space-y-4">
        {semCriancas && tab !== "casa" && (
          <Panel>
            <p className="mb-3">Começar por dizer quem são os irmãos. São precisos pelo menos dois.</p>
            <Botao largo cor={C.lime} onClick={() => setTab("casa")}>Configurar</Botao>
          </Panel>
        )}

        {tab === "juntos" && !semCriancas && <Juntos data={data} guardar={guardar} />}
        {tab === "agora" && !semCriancas && <Protocolo data={data} guardar={guardar} />}
        {tab === "registo" && <Registo data={data} guardar={guardar} />}
        {tab === "casa" && <Casa data={data} guardar={guardar} />}

        <footer className="pt-4 pb-2 flex flex-col items-center gap-2 text-center">
          <img src={MARCA} alt="Ricardina Correia — Psicologia Pediátrica" className="w-16" style={{ opacity: 0.75 }} />
          <div className="text-xs uppercase" style={{ letterSpacing: "0.24em", color: C.lilac }}>Ricardina Correia</div>
          <div className="text-xs uppercase" style={{ letterSpacing: "0.16em", color: C.steel }}>Psicologia Pediátrica</div>
          <div className="text-xs max-w-xs" style={{ color: C.dim }}>
            Ferramenta criada para acompanhamento familiar. Os dados ficam convosco.
          </div>
        </footer>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 flex"
        style={{ background: C.deep, borderTop: `2px solid ${C.edge}`, maxWidth: largo ? 1120 : 560, margin: "0 auto" }}>
        {[
          ["juntos", "🧩", "Juntos"],
          ["agora", "🕊️", "Agora"],
          ["registo", "📋", "Registo"],
          ["casa", "🏠", "Casa"],
        ].map(([id, ic, label]) => (
          <button key={id} onClick={() => setTab(id)} className="flex-1 py-3 flex flex-col items-center gap-1"
            style={{ color: tab === id ? C.lime : C.dim }}>
            <span className="text-xl leading-none">{ic}</span>
            <span className="text-xs font-bold">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ------------------------------- JUNTOS ------------------------------- */

function Juntos({ data, guardar }) {
  const [nota, setNota] = useState("");
  const [regras, setRegras] = useState(false);
  const [feito, setFeito] = useState(false);

  const nome = (id) => (data.criancas.find((c) => c.id === id) || {}).name || "—";
  const def = data.atual ? defCarta(data.atual.carta, data) : null;

  const cartasFeitas = (data.saidas || []).filter((s) => s.estado === "feito").length;
  const pecas = (data.momentos || []).length + cartasFeitas * PECAS_POR_CARTA;
  const grandes = Math.floor(pecas / PECAS_MOSAICO);
  const dentro = pecas % PECAS_MOSAICO;

  const tirar = () => {
    const nova = tirarCarta(data);
    if (!nova) return;
    guardar({ ...data, atual: nova });
  };

  const fechar = (estado) => {
    if (!data.atual) return;
    const s = { ...data.atual, estado, tsFim: Date.now() };
    const seguinte = { ...data, saidas: [s, ...(data.saidas || [])], atual: null };
    guardar(estado === "trocada" ? { ...seguinte, atual: tirarCarta(seguinte) } : seguinte);
    if (estado === "feito") { setFeito(true); setTimeout(() => setFeito(false), 2600); }
  };

  const momento = () => {
    const m = { id: uid(), ts: Date.now(), nota: nota.trim() };
    guardar({ ...data, momentos: [m, ...(data.momentos || [])] });
    setNota("");
  };

  return (
    <>
      <Panel style={{ borderColor: def ? C.lime : C.edge }}>
        <Titulo nota={def && def.adulto ? "precisa de autorização" : null}>A carta</Titulo>

        {!def ? (
          <>
            <p className="text-sm mb-3" style={{ color: C.dim }}>
              Não há carta tirada. Sai uma de cada vez, à sorte — não se escolhe, para não haver o que
              negociar.
            </p>
            <Botao largo cor={C.lime} onClick={tirar}>Tirar uma carta</Botao>
          </>
        ) : (
          <>
            <h3 className="text-2xl leading-tight" style={{ fontFamily: DISPLAY, fontWeight: 600 }}>{def.titulo}</h3>
            <p className="text-sm mt-2 mb-3">{def.texto}</p>

            <div className="rounded-2xl p-3 mb-3" style={{ background: C.deep }}>
              {def.todos ? (
                <div className="text-sm font-bold">Esta é para a casa toda.</div>
              ) : def.A ? (
                <div className="text-sm">
                  <span className="font-bold">{nome(data.atual.par[data.atual.inverso ? 1 : 0])}</span> {def.A}
                  {" · "}
                  <span className="font-bold">{nome(data.atual.par[data.atual.inverso ? 0 : 1])}</span> {def.B}
                  <div className="text-xs mt-1" style={{ color: C.dim }}>Na carta seguinte, troca-se.</div>
                </div>
              ) : (
                <div className="text-sm font-bold">{data.atual.par.map(nome).join(" e ")}</div>
              )}
            </div>

            <Botao largo cor={C.lime} onClick={() => fechar("feito")}>Feito</Botao>
            <div className="flex gap-2 mt-2">
              <Botao largo contorno cor={C.dim} onClick={() => fechar("trocada")}>Trocar de carta</Botao>
              <Botao largo contorno cor={C.dim} onClick={() => fechar("adiada")}>Hoje não</Botao>
            </div>
            <p className="text-xs mt-3" style={{ color: C.dim }}>
              Trocar e adiar não custam nada e não tiram peças nenhumas.
            </p>
          </>
        )}
      </Panel>

      <Panel>
        <Titulo nota={(data.momentos || []).length ? `${data.momentos.length} até agora` : null}>
          Aconteceu uma coisa boa
        </Titulo>
        <input value={nota} onChange={(e) => setNota(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && momento()}
          placeholder="O que foi (podem deixar em branco)"
          className="w-full px-4 py-3 rounded-2xl mb-3"
          style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
        <Botao largo cor={C.magenta} onClick={momento}>Guardar este momento</Botao>
        <p className="text-xs mt-3" style={{ color: C.dim }}>
          Um toque chega. Não se escolhe quem foi nem se avalia nada.
        </p>
      </Panel>

      <Panel style={{ borderColor: feito ? C.lime : C.edge }}>
        <Titulo nota={`${dentro} de ${PECAS_MOSAICO}`}>O mosaico</Titulo>
        <div className="grid gap-1 mb-3" style={{ gridTemplateColumns: "repeat(8, minmax(0,1fr))" }}>
          {Array.from({ length: PECAS_MOSAICO }).map((_, i) => (
            <span key={i} className="rounded-md" style={{
              paddingTop: "100%",
              background: i < dentro ? (i % 2 ? C.lime : C.magenta) : C.deep,
              border: `1px solid ${C.edge}`,
            }} />
          ))}
        </div>
        <p className="text-sm" style={{ color: C.dim }}>
          As peças são da casa. Não têm dono e não se tiram.
        </p>
        {grandes > 0 && (
          <div className="rounded-2xl p-3 mt-3" style={{ background: C.deep }}>
            <div className="text-sm font-bold mb-2">
              {grandes === 1 ? "Destrancaram uma carta grande" : `Destrancaram ${grandes} cartas grandes`}
            </div>
            <ul className="text-sm space-y-1" style={{ color: C.dim }}>
              {GRANDES.map((g) => <li key={g}>· {g}</li>)}
            </ul>
            <p className="text-xs mt-2" style={{ color: C.dim }}>Escolhem os dois, e faz-se.</p>
          </div>
        )}
      </Panel>

      <Panel>
        <button onClick={() => setRegras(!regras)} className="w-full flex items-center justify-between">
          <span className="uppercase text-xs" style={{ letterSpacing: "0.18em", color: C.steel, fontWeight: 600 }}>
            As regras cá de casa
          </span>
          <span style={{ color: C.dim }}>{regras ? "Fechar" : "Ver"}</span>
        </button>
        {regras && (
          <ul className="space-y-2 mt-3">
            {data.regras.map((r, n) => (
              <li key={n} className="flex items-start gap-3 rounded-2xl p-3" style={{ background: C.deep }}>
                <span style={{ fontFamily: DISPLAY, color: C.steel }}>{n + 1}</span>
                <span className="text-sm">{r}</span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}

/* ---------------------------- PROTOCOLO ---------------------------- */

function Protocolo({ data, guardar }) {
  const [passo, setPasso] = useState(0);
  const [envolvidos, setEnvolvidos] = useState([]);
  const [vez, setVez] = useState(0);
  const [palpites, setPalpites] = useState({});
  const [sentires, setSentires] = useState({});
  const [ideias, setIdeias] = useState([]);
  const [novaIdeia, setNovaIdeia] = useState("");
  const [escolhida, setEscolhida] = useState("");
  const [reparacao, setReparacao] = useState("");
  const [motivo, setMotivo] = useState("");
  const [desfecho, setDesfecho] = useState("");
  const [regras, setRegras] = useState(false);
  const [frase, setFrase] = useState(0);
  const [cartaAdulto, setCartaAdulto] = useState(null);

  const nivel = data.nivel || "conduzo";
  /* No nível «assisto» as linhas roxas ficam só nos dois passos onde o adulto
     mais estraga: o de quem esteve envolvido, e o das ideias. */
  const conduz = (i) => nivel === "conduzo" || (nivel === "assisto" && (i === 0 || i === 5));

  const pessoas = envolvidos.map((id) => data.criancas.find((c) => c.id === id)).filter(Boolean);
  const dois = pessoas.length === 2;
  const outro = (p) => pessoas.find((x) => x.id !== p.id);

  const recomecar = () => {
    setPasso(0); setEnvolvidos([]); setVez(0); setPalpites({}); setSentires({});
    setIdeias([]); setNovaIdeia(""); setEscolhida(""); setReparacao("");
    setMotivo(""); setDesfecho(""); setFrase(Math.floor(Math.random() * FRASES.length));
    setCartaAdulto(null);
  };

  const gravar = () => {
    const ep = {
      id: uid(), ts: Date.now(), envolvidos,
      motivo: motivo || "Outra coisa",
      desfecho: desfecho || "adulto",
      solucao: escolhida, reparacao,
    };
    /* Uma carta em frio de cada vez, pela ordem escrita, nunca repetida.
       No nível «fazem sozinhos» não sai nenhuma: não há adulto a ler. */
    const lidas = data.cartasLidas || [];
    const porLer = CARTAS_ADULTO.filter((c) => lidas.indexOf(c.id) < 0);
    const carta = nivel === "sozinhos" || !porLer.length ? null : porLer[0];
    guardar({
      ...data,
      episodios: [ep, ...data.episodios],
      cartasLidas: carta ? [...lidas, carta.id] : lidas,
    });
    setCartaAdulto(carta);
    setFrase(Math.floor(Math.random() * FRASES.length));
    setPasso(7);
  };

  const cabecalho = (n, titulo, sub) => (
    <div className="mb-3">
      <div className="text-xs uppercase" style={{ letterSpacing: "0.18em", color: C.steel }}>Passo {n} de 7</div>
      <h3 className="text-xl mt-1" style={{ fontFamily: DISPLAY, fontWeight: 600 }}>{titulo}</h3>
      {sub && <p className="text-sm mt-1" style={{ color: C.dim }}>{sub}</p>}
    </div>
  );

  /* 0 — quem */
  if (passo === 0) {
    return (
      <Panel>
        {cabecalho(1, "Quem esteve nisto?", "Tocar nos nomes de quem esteve envolvido.")}
        {conduz(0) && <Conduz>Não é preciso saber quem começou.</Conduz>}
        <div className="flex gap-2 flex-wrap mb-3">
          {data.criancas.map((c) => {
            const on = envolvidos.includes(c.id);
            return (
              <button key={c.id}
                onClick={() => setEnvolvidos(on ? envolvidos.filter((x) => x !== c.id) : [...envolvidos, c.id])}
                className="flex items-center gap-2 px-3 py-2 rounded-2xl font-bold text-sm"
                style={{ background: on ? c.color : "transparent", color: on ? C.ink : C.dim, border: `2px solid ${on ? c.color : C.edge}` }}>
                <Cara emoji={c.emoji} cor={on ? C.ink : c.color} size={28} />
                {c.name}
              </button>
            );
          })}
        </div>

        {envolvidos.length > 2 && (
          <p className="text-sm mb-3" style={{ color: C.dim }}>
            Muitas vezes a coisa é entre dois, com os outros a assistir. Se for o caso, escolher só
            esses dois — quem assistiu fica por perto sem falar.
          </p>
        )}

        <button onClick={() => setRegras(!regras)} className="w-full py-2 rounded-xl text-xs mb-3"
          style={{ border: `1px solid ${C.edge}`, color: C.dim }}>
          {regras ? "Fechar as regras" : "Ver as regras cá de casa"}
        </button>
        {regras && (
          <ul className="space-y-2 mb-3">
            {data.regras.map((r, n) => (
              <li key={n} className="rounded-2xl p-3 text-sm" style={{ background: C.deep }}>{n + 1}. {r}</li>
            ))}
          </ul>
        )}

        <Botao largo cor={C.lime} disabled={envolvidos.length < 2} onClick={() => setPasso(1)}>
          {envolvidos.length < 2 ? "Escolher pelo menos duas pessoas" : "Continuar"}
        </Botao>

        <p className="text-xs mt-4" style={{ color: C.steel }}>
          {nivel === "sozinhos"
            ? "Estes passos servem para discussões entre pessoas com a mesma força. Se tiveres medo, ou se for sempre o mesmo a fazer mal ao outro, isto não chega — vale a pena contar a um adulto."
            : "Estes passos servem discussões entre pessoas com poder parecido. Quando há medo, ou quando é sempre na mesma direção, não é isto que é preciso — vale a pena falar nisso na consulta."}
        </p>
      </Panel>
    );
  }

  /* 1 — parar */
  if (passo === 1) {
    return (
      <Panel>
        {cabecalho(2, "Parar", "Cada um para o seu canto até o corpo acalmar. Ninguém fala nesta parte.")}
        {conduz(1) && <Conduz>Os dois minutos são para toda a gente — quem conduz incluído.</Conduz>}
        <Relogio segundos={120} etiqueta="pausa" />
        <p className="text-xs mt-3" style={{ color: C.dim }}>
          Enquanto esperam: respirar devagar, encher a barriga a contar até quatro e soltar a contar até seis.
        </p>
        <div className="flex gap-2 mt-4">
          <Botao contorno cor={C.dim} onClick={() => setPasso(0)}>Voltar</Botao>
          <Botao largo cor={C.lime} onClick={() => setPasso(2)}>Já estamos calmos</Botao>
        </div>
      </Panel>
    );
  }

  /* 2 — contar, à vez */
  if (passo === 2) {
    const quem = pessoas[vez];
    const ultimo = vez >= pessoas.length - 1;
    return (
      <Panel>
        {cabecalho(3, "Contar, à vez", "Um de cada vez, com o mesmo tempo.")}
        {conduz(2) && <Conduz>Quem ouve não interrompe. O adulto também não.</Conduz>}
        <div className="flex items-center gap-3 rounded-2xl p-3 mb-3" style={{ background: C.deep, borderLeft: `6px solid ${quem.color}` }}>
          <Cara emoji={quem.emoji} cor={quem.color} size={44} />
          <div>
            <div className="font-bold">É a vez {quem.name.match(/^[AEIOU]/i) ? "do" : "da"} {quem.name}</div>
            <div className="text-xs" style={{ color: C.dim }}>Contar o que aconteceu, sem chamar nomes.</div>
          </div>
        </div>
        <Relogio segundos={60} etiqueta={`turno-${vez}`} />
        <div className="flex gap-2 mt-4">
          <Botao contorno cor={C.dim} onClick={() => (vez > 0 ? setVez(vez - 1) : setPasso(1))}>Voltar</Botao>
          <Botao largo cor={C.lime} onClick={() => (ultimo ? setPasso(3) : setVez(vez + 1))}>
            {ultimo ? "Já contaram todos" : "Passar a vez"}
          </Botao>
        </div>
      </Panel>
    );
  }

  /* 3 — o palpite. Vem antes de cada um dizer o que queria: se vier depois,
     já ouviram a resposta e o exercício não é nada. */
  if (passo === 3) {
    if (!dois) {
      return (
        <Panel>
          {cabecalho(4, "O que achas que o outro queria?", null)}
          <p className="text-sm mb-4" style={{ color: C.dim }}>
            Com mais de duas pessoas este passo fica confuso — cada um teria de adivinhar vários. Salta-se.
          </p>
          <div className="flex gap-2">
            <Botao contorno cor={C.dim} onClick={() => setPasso(2)}>Voltar</Botao>
            <Botao largo cor={C.lime} onClick={() => setPasso(4)}>Continuar</Botao>
          </div>
        </Panel>
      );
    }
    return (
      <Panel>
        {cabecalho(4, "O que achas que o outro queria?", "Adivinhar, sem perguntar. A resposta vem no passo a seguir.")}
        {conduz(3) && <Conduz>Perguntar, e não corrigir a resposta.</Conduz>}
        <div className="space-y-3">
          {pessoas.map((p) => (
            <div key={p.id} className="rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${p.color}` }}>
              <div className="flex items-center gap-2 mb-2">
                <Cara emoji={p.emoji} cor={p.color} size={30} />
                <span className="text-sm">
                  <span className="font-bold">{p.name}</span>, o que achas que {outro(p).name} queria?
                </span>
              </div>
              <input value={palpites[p.id] || ""}
                onChange={(e) => setPalpites({ ...palpites, [p.id]: e.target.value })}
                placeholder="Acho que ele queria…"
                className="w-full px-3 py-2 rounded-xl text-sm"
                style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }} />
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          <Botao contorno cor={C.dim} onClick={() => setPasso(2)}>Voltar</Botao>
          <Botao largo cor={C.lime} onClick={() => setPasso(4)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 4 — o que eu queria mesmo */
  if (passo === 4) {
    return (
      <Panel>
        {cabecalho(5, "O que eu queria mesmo", "Agora cada um diz como se sentiu e o que queria.")}
        {conduz(4) && <Conduz>Deixar que o digam, mesmo quando já se sabe.</Conduz>}
        <div className="space-y-4">
          {pessoas.map((p) => {
            const dele = dois && palpites[outro(p).id];
            return (
              <div key={p.id} className="rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${p.color}` }}>
                <div className="flex items-center gap-2 mb-2">
                  <Cara emoji={p.emoji} cor={p.color} size={30} />
                  <span className="font-bold">{p.name}</span>
                </div>
                {dele && (
                  <div className="rounded-xl p-2 mb-2 text-xs" style={{ background: C.card, color: C.dim }}>
                    {outro(p).name} achava: {dele}
                  </div>
                )}
                <div className="flex gap-2 flex-wrap mb-2">
                  {EMOCOES.map((e) => {
                    const on = (sentires[p.id] || {}).emocao === e.id;
                    return (
                      <button key={e.id}
                        onClick={() => setSentires({ ...sentires, [p.id]: { ...(sentires[p.id] || {}), emocao: e.id } })}
                        className="px-3 py-2 rounded-full text-xs font-bold"
                        style={{ background: on ? p.color : C.card, color: on ? C.ink : C.dim, border: `1px solid ${on ? p.color : C.edge}` }}>
                        {e.emoji} {e.nome}
                      </button>
                    );
                  })}
                </div>
                <input
                  value={(sentires[p.id] || {}).queria || ""}
                  onChange={(ev) => setSentires({ ...sentires, [p.id]: { ...(sentires[p.id] || {}), queria: ev.target.value } })}
                  placeholder="O que eu queria era…"
                  className="w-full px-3 py-2 rounded-xl text-sm"
                  style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex gap-2 mt-4">
          <Botao contorno cor={C.dim} onClick={() => setPasso(3)}>Voltar</Botao>
          <Botao largo cor={C.lime} onClick={() => setPasso(5)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 5 — ideias */
  if (passo === 5) {
    const juntar = () => {
      const t = novaIdeia.trim();
      if (!t) return;
      setIdeias([...ideias, t]); setNovaIdeia("");
    };
    return (
      <Panel>
        {cabecalho(6, "Ideias para resolver", "Cada um dá pelo menos uma ideia. Ainda não se escolhe nenhuma.")}
        {conduz(5) && <Conduz>As ideias são delas. Uma ideia vinda do adulto é a que ganha.</Conduz>}
        <ul className="space-y-2 mb-3">
          {ideias.map((i, n) => (
            <li key={n} className="flex items-center gap-2 rounded-2xl p-3 text-sm" style={{ background: C.deep }}>
              <span style={{ color: C.steel }}>{n + 1}</span>
              <span className="flex-1">{i}</span>
              <button onClick={() => setIdeias(ideias.filter((_, k) => k !== n))}
                className="px-2 py-1 rounded-lg text-xs" style={{ border: `1px solid ${C.edge}`, color: C.dim }}>✕</button>
            </li>
          ))}
          {ideias.length === 0 && <p className="text-sm" style={{ color: C.dim }}>Ainda não há ideias nenhumas.</p>}
        </ul>
        <div className="flex gap-2 mb-4">
          <input value={novaIdeia} onChange={(e) => setNovaIdeia(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && juntar()}
            placeholder="Escrever uma ideia"
            className="flex-1 min-w-0 px-3 py-3 rounded-2xl"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
          <Botao cor={C.sky} onClick={juntar}>Juntar</Botao>
        </div>
        <div className="flex gap-2">
          <Botao contorno cor={C.dim} onClick={() => setPasso(4)}>Voltar</Botao>
          <Botao largo cor={C.lime} disabled={ideias.length === 0} onClick={() => setPasso(6)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 6 — combinar e fechar */
  if (passo === 6) {
    return (
      <Panel>
        {cabecalho(7, "Combinar e fechar", "Escolher uma ideia, o que se faz para compor, e responder a duas perguntas.")}
        {conduz(6) && <Conduz>A solução não tem de parecer justa a quem conduz — tem de ser aceite pelos dois.</Conduz>}

        <Titulo>A ideia escolhida</Titulo>
        <div className="space-y-2 mb-4">
          {ideias.map((i, n) => (
            <button key={n} onClick={() => setEscolhida(i)}
              className="w-full text-left rounded-2xl p-3 text-sm"
              style={{ background: escolhida === i ? C.deep : C.card, border: `2px solid ${escolhida === i ? C.lime : C.edge}` }}>
              {escolhida === i ? "✓ " : ""}{i}
            </button>
          ))}
        </div>

        <Titulo nota="compor a relação é outra coisa">Reparação</Titulo>
        <div className="flex gap-2 flex-wrap mb-4">
          {data.reparacoes.map((r) => (
            <button key={r} onClick={() => setReparacao(reparacao === r ? "" : r)}
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: reparacao === r ? C.sky : "transparent", color: reparacao === r ? C.ink : C.dim, border: `1px solid ${reparacao === r ? C.sky : C.edge}` }}>
              {r}
            </button>
          ))}
        </div>

        <Titulo>Por causa de quê?</Titulo>
        <div className="flex gap-2 flex-wrap mb-4">
          {data.motivos.map((m) => (
            <button key={m} onClick={() => setMotivo(m)}
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: motivo === m ? C.lilac : "transparent", color: motivo === m ? C.ink : C.dim, border: `1px solid ${motivo === m ? C.lilac : C.edge}` }}>
              {m}
            </button>
          ))}
        </div>

        <Titulo>Como acabou?</Titulo>
        <div className="flex gap-2 flex-wrap mb-4">
          {DESFECHOS.map((d) => (
            <button key={d.id} onClick={() => setDesfecho(d.id)}
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: desfecho === d.id ? d.cor : "transparent", color: desfecho === d.id ? C.ink : C.dim, border: `1px solid ${desfecho === d.id ? d.cor : C.edge}` }}>
              {d.nome}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Botao contorno cor={C.dim} onClick={() => setPasso(5)}>Voltar</Botao>
          <Botao largo cor={C.lime} disabled={!escolhida || !motivo || !desfecho} onClick={gravar}>Guardar e fechar</Botao>
        </div>
      </Panel>
    );
  }

  /* 7 — fecho */
  const sozinhos = desfecho === "sozinhos";
  return (
    <Panel style={{ borderColor: sozinhos ? C.lime : C.edge }}>
      <div className="text-center py-4">
        <div className="text-4xl mb-2">{sozinhos ? "🕊️" : "✔️"}</div>
        <h3 className="text-xl" style={{ fontFamily: DISPLAY, fontWeight: 600 }}>
          {sozinhos ? "Chegaram a acordo sem adulto" : "Ficou combinado"}
        </h3>
        <p className="text-sm mt-2" style={{ color: C.dim }}>{escolhida}</p>
        {reparacao && <p className="text-sm mt-1" style={{ color: C.lime }}>{reparacao}</p>}
      </div>

      {nivel === "sozinhos" ? (
        <div className="rounded-2xl p-3 mb-3" style={{ background: C.deep }}>
          <p className="text-sm" style={{ color: C.lilac }}>
            Se ficou difícil, chamar um adulto não é queixinha. É pedir ajuda.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl p-3 mb-3" style={{ background: `${C.sky}12`, borderLeft: `4px solid ${C.sky}` }}>
          <div className="uppercase text-xs mb-1" style={{ letterSpacing: "0.16em", color: C.sky, fontWeight: 700 }}>
            Para dizer em voz alta
          </div>
          <p className="text-sm" style={{ color: C.lilac }}>«{FRASES[frase % FRASES.length]}»</p>
          <button onClick={() => setFrase(frase + 1)} className="text-xs mt-2" style={{ color: C.dim }}>
            Outra frase
          </button>
        </div>
      )}

      {cartaAdulto && (
        <div className="rounded-2xl p-4 mb-3" style={{ background: C.deep, border: `2px solid ${C.edge}` }}>
          <div className="uppercase text-xs mb-2" style={{ letterSpacing: "0.16em", color: C.steel, fontWeight: 700 }}>
            Uma coisa para pensar até à próxima
          </div>
          <h4 className="text-lg mb-2" style={{ fontFamily: DISPLAY, fontWeight: 600 }}>{cartaAdulto.titulo}</h4>
          <p className="text-sm" style={{ color: C.dim }}>{cartaAdulto.texto}</p>
        </div>
      )}

      <p className="text-xs mb-3" style={{ color: C.dim }}>
        Isto não dá peças ao mosaico, de propósito: uma zanga não pode valer nada.
      </p>
      <Botao largo cor={C.lime} onClick={recomecar}>Terminar</Botao>
    </Panel>
  );
}

/* ------------------------------ REGISTO ------------------------------ */

function Registo({ data, guardar }) {
  const [periodo, setPeriodo] = useState("mes");
  const [aberto, setAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const desde = periodo === "semana" ? inicioSemanaHa(0) : periodo === "mes" ? inicioSemanaHa(4) : 0;
  const lista = data.episodios.filter((e) => e.ts >= desde);
  const saidas = (data.saidas || []).filter((s) => (s.tsFim || s.ts) >= desde);
  const momentos = (data.momentos || []).filter((m) => m.ts >= desde);
  const nome = (id) => (data.criancas.find((c) => c.id === id) || {}).name || "—";

  const feitas = saidas.filter((s) => s.estado === "feito").length;
  const sozinhos = lista.filter((e) => e.desfecho === "sozinhos").length;
  const bateram = lista.filter((e) => e.motivo === "Bateram-se").length;

  const foco = data.parFoco && data.criancas.length >= 3 ? data.parFoco : null;
  const saidasFoco = foco ? saidas.filter((s) => mesmoPar(s.par || [], foco)) : [];
  const feitasFoco = saidasFoco.filter((s) => s.estado === "feito").length;

  const contagem = (campo) => {
    const c = {};
    lista.forEach((e) => { if (e[campo]) c[e[campo]] = (c[e[campo]] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  };

  const horas = (() => {
    const c = {};
    lista.forEach((e) => { const f = faixaHoraria(e.ts); c[f] = (c[f] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  })();

  const solucoes = (() => {
    const c = {};
    lista.forEach((e) => {
      const s = (e.solucao || "").trim().toLowerCase();
      if (!s) return;
      if (!c[s]) c[s] = { texto: e.solucao.trim(), n: 0 };
      c[s].n += 1;
    });
    return Object.values(c).sort((a, b) => b.n - a.n);
  })();

  const texto = useMemo(() => {
    const etiqueta = periodo === "semana" ? "Esta semana" : periodo === "mes" ? "Últimas 5 semanas" : "Desde o início";
    const l = ["Entre Irmãos — resumo", `${etiqueta}, até ${dataCurta(Date.now())}`, ""];

    l.push(saidas.length
      ? `Saíram ${saidas.length} cartas. Cumpriram ${feitas}.`
      : "Não saiu nenhuma carta neste período.");
    if (foco && saidasFoco.length) {
      l.push(`Ao par ${foco.map(nome).join(" e ")} saíram ${saidasFoco.length}; cumpriram ${feitasFoco}.`);
    }
    l.push(`Momentos bons registados: ${momentos.length}.`);
    l.push("");

    if (lista.length) {
      l.push(`Houve ${lista.length} ${lista.length === 1 ? "episódio" : "episódios"}. Em ${sozinhos} chegaram a acordo sem adulto.`);
      const m = contagem("motivo").slice(0, 3).map(([k, n]) => `${k} ${n}x`).join(", ");
      if (m) l.push(`Motivos mais frequentes: ${m}.`);
      const h = horas.slice(0, 2).map(([k, n]) => `${k} ${n}x`).join(", ");
      if (h) l.push(`Alturas do dia: ${h}.`);
      const s = solucoes.slice(0, 3).map((x) => `${x.texto} (${x.n}x)`).join("; ");
      if (s) l.push(`As soluções que mais repetiram: ${s}.`);
      if (bateram) l.push(`${bateram === 1 ? "Um episódio foi registado" : `${bateram} episódios foram registados`} com o motivo «Bateram-se».`);
    } else {
      l.push("Não houve episódios registados neste período.");
    }

    l.push("", "As contagens dizem respeito ao que a família registou, e não a tudo o que aconteceu em casa.");
    l.push("", "—", "Ricardina Correia · Psicologia Pediátrica");
    return l.join("\n");
  }, [periodo, data]);

  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000); }
    catch (e) { setAberto(true); }
  };
  const partilhar = async () => {
    try { await navigator.share({ text: texto }); } catch (e) { copiar(); }
  };
  const podePartilhar = typeof navigator !== "undefined" && !!navigator.share;

  const Numero = ({ n, de, label, cor }) => (
    <div className="rounded-2xl p-3 text-center" style={{ background: C.deep }}>
      <div className="text-3xl" style={{ fontFamily: DISPLAY, fontWeight: 600, color: cor }}>
        {n}{typeof de === "number" ? <span className="text-lg" style={{ color: C.dim }}> de {de}</span> : null}
      </div>
      <div className="text-xs mt-1" style={{ color: C.dim }}>{label}</div>
    </div>
  );

  return (
    <>
      <div className="flex gap-2 flex-wrap">
        {[["semana", "Esta semana"], ["mes", "Últimas 5 semanas"], ["sempre", "Desde o início"]].map(([id, l]) => (
          <button key={id} onClick={() => setPeriodo(id)} className="px-3 py-2 rounded-full text-sm font-bold"
            style={{ background: periodo === id ? C.lime : "transparent", color: periodo === id ? C.ink : C.dim, border: `2px solid ${periodo === id ? C.lime : C.edge}` }}>
            {l}
          </button>
        ))}
      </div>

      <Panel>
        <Titulo nota="o que a família registou">Como tem corrido</Titulo>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <Numero n={feitas} de={saidas.length} label="cartas cumpridas" cor={C.lime} />
          <Numero n={momentos.length} label="momentos bons" cor={C.magenta} />
          <Numero n={sozinhos} de={lista.length} label="acordos sem adulto" cor={C.sky} />
          <Numero n={lista.length} label="episódios" cor={C.lilac} />
        </div>
        {foco && saidasFoco.length > 0 && (
          <p className="text-sm mb-2">
            Ao par {foco.map(nome).join(" e ")} saíram {saidasFoco.length}; cumpriram {feitasFoco}.
          </p>
        )}
        <p className="text-xs" style={{ color: C.dim }}>
          Estes números contam o que foi registado na app, e não tudo o que aconteceu em casa.
        </p>
      </Panel>

      {solucoes.length > 0 && (
        <Panel>
          <Titulo nota="o que já funcionou">O que combinaram mais vezes</Titulo>
          <ul className="space-y-2">
            {solucoes.slice(0, 6).map((s) => (
              <li key={s.texto} className="flex items-center gap-2 rounded-2xl p-3 text-sm" style={{ background: C.deep }}>
                <span className="flex-1">{s.texto}</span>
                <span className="font-bold" style={{ color: C.lime }}>{s.n}x</span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {lista.length > 0 && (
        <Panel>
          <Titulo>Por causa de quê</Titulo>
          <ul className="space-y-1 mb-4">
            {contagem("motivo").map(([m, n]) => (
              <li key={m} className="flex items-center gap-2 text-sm">
                <span className="flex-1">{m}</span>
                <div className="rounded-full" style={{ height: 8, width: `${(n / lista.length) * 100}%`, minWidth: 8, background: C.magenta }} />
                <span style={{ color: C.dim }}>{n}</span>
              </li>
            ))}
          </ul>
          <Titulo>A que horas</Titulo>
          <ul className="space-y-1">
            {horas.map(([h, n]) => (
              <li key={h} className="flex items-center gap-2 text-sm">
                <span className="flex-1">{h}</span>
                <div className="rounded-full" style={{ height: 8, width: `${(n / lista.length) * 100}%`, minWidth: 8, background: C.sky }} />
                <span style={{ color: C.dim }}>{n}</span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel>
        <Titulo nota="com base no período escolhido">Resumo</Titulo>
        <p className="text-sm mb-3" style={{ color: C.dim }}>
          Junta os dois lados, em texto. Não sai daqui sozinho — se acharem útil, podem enviá-lo à
          psicóloga que acompanha o caso.
        </p>
        <div className="flex gap-2 mb-3">
          <Botao largo cor={C.sky} onClick={podePartilhar ? partilhar : copiar}>
            {copiado ? "Copiado" : podePartilhar ? "Enviar resumo" : "Copiar resumo"}
          </Botao>
          <Botao contorno cor={C.dim} onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Ver"}</Botao>
        </div>
        {aberto && (
          <textarea readOnly value={texto} rows={Math.min(20, texto.split("\n").length + 1)}
            onFocus={(e) => e.target.select()}
            className="w-full p-3 rounded-2xl text-xs"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac, fontFamily: "ui-monospace, Menlo, Consolas, monospace", whiteSpace: "pre-wrap" }} />
        )}
      </Panel>

      <Panel>
        <Titulo nota={saidas.length ? null : "ainda nenhuma"}>Cartas que saíram</Titulo>
        {saidas.length === 0 ? (
          <p className="text-sm" style={{ color: C.dim }}>Ainda não saiu nenhuma carta neste período.</p>
        ) : (
          <ul className="space-y-2">
            {saidas.slice(0, 12).map((s, i) => {
              const d = defCarta(s.carta, data);
              const cor = s.estado === "feito" ? C.lime : C.edge;
              return (
                <li key={i} className="rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${cor}` }}>
                  <div className="text-sm font-bold">{d ? d.titulo : s.carta}</div>
                  <div className="text-xs mt-1" style={{ color: C.dim }}>
                    {(s.par || []).map(nome).join(" e ")} · {quandoFoi(s.tsFim || s.ts)} ·{" "}
                    {s.estado === "feito" ? "cumprida" : s.estado === "trocada" ? "trocada" : "adiada"}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <Panel>
        <Titulo nota={data.episodios.length ? "toque para apagar" : null}>Últimos episódios</Titulo>
        {data.episodios.length === 0 ? (
          <p className="text-sm" style={{ color: C.dim }}>Nada registado ainda.</p>
        ) : (
          <ul className="space-y-2">
            {data.episodios.slice(0, 15).map((e) => {
              const d = DESFECHOS.find((x) => x.id === e.desfecho) || {};
              return (
                <li key={e.id} className="rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${d.cor || C.edge}` }}>
                  <div className="flex items-center gap-2">
                    <span className="flex-1 text-sm font-bold">{e.envolvidos.map(nome).join(" e ")}</span>
                    <button onClick={() => guardar({ ...data, episodios: data.episodios.filter((x) => x.id !== e.id) })}
                      className="px-2 py-1 rounded-lg text-xs" style={{ border: `1px solid ${C.edge}`, color: C.dim }}>Apagar</button>
                  </div>
                  <div className="text-xs mt-1" style={{ color: C.dim }}>
                    {quandoFoi(e.ts)} · {e.motivo} · {d.nome}
                  </div>
                  {e.solucao && <div className="text-xs mt-1" style={{ color: C.lilac }}>Combinaram: {e.solucao}</div>}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </>
  );
}

/* -------------------------------- CASA -------------------------------- */

function Casa({ data, guardar }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [emoji, setEmoji] = useState(ICONES[0]);
  const [novaRegra, setNovaRegra] = useState("");
  const [novoMotivo, setNovoMotivo] = useState("");
  const [baralho, setBaralho] = useState(false);
  const [cartasAdulto, setCartasAdulto] = useState(false);
  const [novaCarta, setNovaCarta] = useState({ titulo: "", texto: "" });
  const [copia, setCopia] = useState(false);
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("");

  const nomeDe = (id) => (data.criancas.find((c) => c.id === id) || {}).name || "—";

  const juntar = () => {
    const n = nome.trim();
    if (!n) return;
    const cor = CORES.find((c) => !data.criancas.some((k) => k.color === c)) || CORES[data.criancas.length % CORES.length];
    const i = parseInt(idade, 10);
    guardar({ ...data, criancas: [...data.criancas, { id: uid(), name: n, emoji, color: cor, idade: i > 0 ? i : undefined }] });
    setNome(""); setIdade("");
  };

  const alternar = (id) => guardar({
    ...data,
    cartas: data.cartas.map((c) => (c.id === id ? { ...c, ativa: !c.ativa } : c)),
  });

  const editarCarta = (id, campo, valor) => guardar({
    ...data,
    cartas: data.cartas.map((c) => (c.id === id ? { ...c, [campo]: valor } : c)),
    extras: (data.extras || []).map((c) => (c.id === id ? { ...c, [campo]: valor } : c)),
  });

  const juntarCarta = () => {
    const t = novaCarta.titulo.trim();
    if (!t) return;
    const id = "extra-" + uid();
    guardar({
      ...data,
      extras: [...(data.extras || []), { id, grupo: "juntos", titulo: t, texto: novaCarta.texto.trim(), min: 0, max: 99 }],
      cartas: [...data.cartas, { id, ativa: true, titulo: t, texto: novaCarta.texto.trim() }],
    });
    setNovaCarta({ titulo: "", texto: "" });
  };

  const exportar = async () => {
    const pacote = JSON.stringify({ app: "entre-irmaos", versao: 2, data });
    try { await navigator.clipboard.writeText(pacote); setEstado("Cópia copiada."); }
    catch (e) { setTexto(pacote); setEstado("Selecionem o texto e copiem."); }
  };
  const importar = () => {
    try {
      const lido = JSON.parse(texto);
      const novo = lido && lido.data ? lido.data : lido;
      if (!novo || !novo.criancas) throw new Error("formato");
      guardar({ ...emptyState(), ...novo }); setEstado("Restaurado neste aparelho."); setTexto("");
    } catch (e) { setEstado("Não consegui ler essa cópia."); }
  };

  const listaPares = pares(data.criancas);

  return (
    <>
      <Panel>
        <Titulo nota="a idade é opcional">Quem vive cá em casa</Titulo>
        <ul className="space-y-2 mb-4">
          {data.criancas.map((c) => (
            <li key={c.id} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${c.color}` }}>
              <Cara emoji={c.emoji} cor={c.color} />
              <span className="flex-1 font-bold">{c.name}</span>
              {c.idade ? <span className="text-xs" style={{ color: C.dim }}>{c.idade} anos</span> : null}
              <button onClick={() => guardar({ ...data, criancas: data.criancas.filter((x) => x.id !== c.id) })}
                className="px-2 py-1 rounded-lg text-xs" style={{ border: `1px solid ${C.edge}`, color: C.dim }}>Remover</button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mb-3">
          <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome"
            className="flex-1 min-w-0 px-4 py-3 rounded-2xl" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
          <input value={idade} onChange={(e) => setIdade(e.target.value.replace(/\D/g, "").slice(0, 2))}
            placeholder="Idade" inputMode="numeric"
            className="w-24 px-3 py-3 rounded-2xl" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {ICONES.map((i) => (
            <button key={i} onClick={() => setEmoji(i)} className="w-11 h-11 rounded-2xl text-xl"
              style={{ background: emoji === i ? C.deep : C.card, border: `2px solid ${emoji === i ? C.lilac : C.edge}` }}>{i}</button>
          ))}
        </div>
        <Botao largo cor={C.lime} onClick={juntar}>Juntar</Botao>
        <p className="text-xs mt-3" style={{ color: C.dim }}>
          A idade serve só para o baralho não tirar cartas desajustadas. Sem idades, saem todas.
        </p>
      </Panel>

      {data.criancas.length >= 3 && (
        <Panel>
          <Titulo nota="não aparece no ecrã das crianças">Onde vai a maior parte das cartas</Titulo>
          <p className="text-sm mb-3" style={{ color: C.dim }}>
            Com três ou mais irmãos, duas em cada três cartas podem sair ao par que está a ser
            trabalhado. A terceira alterna pelos outros.
          </p>
          <div className="flex gap-2 flex-wrap mb-3">
            <button onClick={() => guardar({ ...data, parFoco: null })}
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: !data.parFoco ? C.lilac : "transparent", color: !data.parFoco ? C.ink : C.dim, border: `1px solid ${!data.parFoco ? C.lilac : C.edge}` }}>
              Sem par indicado
            </button>
            {listaPares.map((p) => {
              const on = mesmoPar(data.parFoco || [], p);
              return (
                <button key={p.join("-")} onClick={() => guardar({ ...data, parFoco: p })}
                  className="px-3 py-2 rounded-full text-xs font-bold"
                  style={{ background: on ? C.lilac : "transparent", color: on ? C.ink : C.dim, border: `1px solid ${on ? C.lilac : C.edge}` }}>
                  {p.map(nomeDe).join(" e ")}
                </button>
              );
            })}
          </div>
        </Panel>
      )}

      <Panel>
        <button onClick={() => setBaralho(!baralho)} className="w-full flex items-center justify-between">
          <span className="uppercase text-xs" style={{ letterSpacing: "0.18em", color: C.steel, fontWeight: 600 }}>
            O baralho
          </span>
          <span className="text-xs" style={{ color: C.dim }}>
            {data.cartas.filter((c) => c.ativa).length} de {data.cartas.length} · {baralho ? "Fechar" : "Ver"}
          </span>
        </button>

        {baralho && (
          <>
            <p className="text-sm mt-3 mb-3" style={{ color: C.dim }}>
              Uma carta desligada não sai no sorteio e não desaparece — a que não serve hoje pode
              servir daqui a uns meses.
            </p>
            {Object.keys(GRUPOS).map((g) => {
              const doGrupo = data.cartas.filter((c) => {
                const d = defCarta(c.id, data);
                return d && (d.grupo || "juntos") === g;
              });
              if (!doGrupo.length) return null;
              return (
                <div key={g} className="mb-4">
                  <Titulo>{GRUPOS[g]}</Titulo>
                  <ul className="space-y-2">
                    {doGrupo.map((c) => (
                      <li key={c.id} className="rounded-2xl p-3" style={{ background: C.deep, opacity: c.ativa ? 1 : 0.55 }}>
                        <div className="flex items-start gap-2">
                          <input value={c.titulo}
                            onChange={(e) => editarCarta(c.id, "titulo", e.target.value)}
                            className="flex-1 min-w-0 px-2 py-1 rounded-lg text-sm font-bold"
                            style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }} />
                          <button onClick={() => alternar(c.id)}
                            className="px-2 py-1 rounded-lg text-xs shrink-0"
                            style={{ border: `1px solid ${C.edge}`, color: c.ativa ? C.lime : C.dim }}>
                            {c.ativa ? "Ligada" : "Em pausa"}
                          </button>
                        </div>
                        <input value={c.texto || ""}
                          onChange={(e) => editarCarta(c.id, "texto", e.target.value)}
                          className="w-full mt-2 px-2 py-1 rounded-lg text-xs"
                          style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.dim }} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            <Titulo nota="também as crianças">Escrever uma carta nova</Titulo>
            <div className="rounded-2xl p-3 mb-3" style={{ background: `${C.tangerine}12` }}>
              <p className="text-xs" style={{ color: C.lilac }}>
                Uma carta precisa dos dois, leva menos de vinte minutos e não é tarefa de casa. Uma
                carta que diga «arrumar o quarto» transforma o baralho numa lista de tarefas.
              </p>
            </div>
            <input value={novaCarta.titulo} onChange={(e) => setNovaCarta({ ...novaCarta, titulo: e.target.value })}
              placeholder="Título da carta"
              className="w-full px-3 py-3 rounded-2xl mb-2" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
            <input value={novaCarta.texto} onChange={(e) => setNovaCarta({ ...novaCarta, texto: e.target.value })}
              placeholder="O que se faz"
              className="w-full px-3 py-3 rounded-2xl mb-2" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
            <Botao largo cor={C.sky} onClick={juntarCarta}>Juntar ao baralho</Botao>
          </>
        )}
      </Panel>

      <Panel>
        <Titulo nota="muda-se à mão">Como se faz o protocolo</Titulo>
        <p className="text-sm mb-3" style={{ color: C.dim }}>
          Escolher o que já acontece hoje, e não o que se gostaria que acontecesse.
        </p>
        <div className="space-y-2 mb-3">
          {NIVEIS.map((n) => {
            const on = (data.nivel || "conduzo") === n.id;
            return (
              <button key={n.id} onClick={() => guardar({ ...data, nivel: n.id })}
                className="w-full text-left rounded-2xl p-3"
                style={{ background: on ? C.deep : C.card, border: `2px solid ${on ? C.sky : C.edge}` }}>
                <div className="font-bold text-sm">{on ? "✓ " : ""}{n.nome}</div>
                <div className="text-xs mt-1" style={{ color: C.dim }}>{n.quando}</div>
              </button>
            );
          })}
        </div>
        <p className="text-xs" style={{ color: C.dim }}>
          A app não sugere mudanças de nível. Se sugerisse com base nos episódios resolvidos sem
          adulto, passava a haver razão para marcar esse campo de outra maneira.
        </p>
      </Panel>

      <Panel>
        <button onClick={() => setCartasAdulto(!cartasAdulto)} className="w-full flex items-center justify-between">
          <span className="uppercase text-xs" style={{ letterSpacing: "0.18em", color: C.steel, fontWeight: 600 }}>
            Cartas para quem conduz
          </span>
          <span className="text-xs" style={{ color: C.dim }}>
            {(data.cartasLidas || []).length} de {CARTAS_ADULTO.length} · {cartasAdulto ? "Fechar" : "Ver"}
          </span>
        </button>
        {cartasAdulto && (
          <>
            <p className="text-sm mt-3 mb-3" style={{ color: C.dim }}>
              Aparecem uma de cada vez, no fim de um episódio. Ficam todas aqui, para reler.
            </p>
            <ul className="space-y-2">
              {CARTAS_ADULTO.map((c) => {
                const vista = (data.cartasLidas || []).indexOf(c.id) >= 0;
                return (
                  <li key={c.id} className="rounded-2xl p-3" style={{ background: C.deep, opacity: vista ? 1 : 0.7 }}>
                    <div className="text-sm font-bold mb-1">{c.titulo}</div>
                    <p className="text-xs" style={{ color: C.dim }}>{c.texto}</p>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Panel>

      <Panel>
        <Titulo nota="a combinar em conjunto">Regras</Titulo>
        <ul className="space-y-2 mb-3">
          {data.regras.map((r, n) => (
            <li key={n} className="flex items-center gap-2">
              <input value={r}
                onChange={(e) => guardar({ ...data, regras: data.regras.map((x, k) => (k === n ? e.target.value : x)) })}
                className="flex-1 min-w-0 px-3 py-2 rounded-xl text-sm"
                style={{ background: C.deep, border: `1px solid ${C.edge}`, color: C.lilac }} />
              <button onClick={() => guardar({ ...data, regras: data.regras.filter((_, k) => k !== n) })}
                className="px-2 py-1 rounded-lg text-xs" style={{ border: `1px solid ${C.edge}`, color: C.dim }}>✕</button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <input value={novaRegra} onChange={(e) => setNovaRegra(e.target.value)} placeholder="Nova regra"
            className="flex-1 min-w-0 px-3 py-3 rounded-2xl" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
          <Botao cor={C.sky} onClick={() => { if (novaRegra.trim()) { guardar({ ...data, regras: [...data.regras, novaRegra.trim()] }); setNovaRegra(""); } }}>Juntar</Botao>
        </div>
      </Panel>

      <Panel>
        <Titulo nota="para o registo">Motivos</Titulo>
        <div className="flex gap-2 flex-wrap mb-3">
          {data.motivos.map((m) => (
            <span key={m} className="px-3 py-2 rounded-full text-xs flex items-center gap-2" style={{ background: C.deep, color: C.dim }}>
              {m}
              <button onClick={() => guardar({ ...data, motivos: data.motivos.filter((x) => x !== m) })} style={{ color: C.steel }}>✕</button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={novoMotivo} onChange={(e) => setNovoMotivo(e.target.value)} placeholder="Outro motivo frequente"
            className="flex-1 min-w-0 px-3 py-3 rounded-2xl" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
          <Botao cor={C.sky} onClick={() => { if (novoMotivo.trim()) { guardar({ ...data, motivos: [...data.motivos, novoMotivo.trim()] }); setNovoMotivo(""); } }}>Juntar</Botao>
        </div>
      </Panel>

      {!copia ? (
        <button onClick={() => setCopia(true)} className="w-full py-2 rounded-xl text-xs"
          style={{ border: `1px solid ${C.edge}`, color: C.steel }}>Guardar uma cópia dos dados</button>
      ) : (
        <Panel>
          <Titulo nota="de vez em quando">Guardar uma cópia</Titulo>
          <p className="text-sm mb-3" style={{ color: C.dim }}>
            Os registos ficam neste aparelho e em mais lado nenhum. Se limparem os dados do browser ou
            trocarem de telemóvel, perdem-se.
          </p>
          <div className="flex gap-2 mb-3">
            <Botao largo cor={C.sky} onClick={exportar}>Copiar os dados</Botao>
            <Botao contorno cor={C.dim} onClick={() => setCopia(false)}>Fechar</Botao>
          </div>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={4}
            placeholder="Para restaurar: colar aqui uma cópia guardada"
            className="w-full p-3 rounded-2xl text-xs mb-2"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac, fontFamily: "ui-monospace, Menlo, Consolas, monospace" }} />
          <Botao largo cor={C.tangerine} disabled={!texto.trim()} onClick={importar}>Restaurar neste aparelho</Botao>
          {estado && <p className="text-xs mt-3" style={{ color: C.dim }}>{estado}</p>}
        </Panel>
      )}
    </>
  );
}
