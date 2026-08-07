import React, { useState, useEffect, useMemo } from "react";

/* ------------------------------------------------------------------ *
 *  PONTOS EM FAMÍLIA — placar doméstico para os 5 aos 14
 * ------------------------------------------------------------------ */

const KEY = "pontos-familia:v1";
const KEY_CODIGO = "pontos-familia:codigo";
const limparCodigo = (c) => String(c || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const chaveFamilia = (c) => `familia-${limparCodigo(c)}`;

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

const MEMBER_COLORS = [
  "#E24B78", "#12A594", "#D97008", "#7B5BD6",
  "#0E7FD4", "#C2410C", "#0F8A5F", "#B7286B",
];

const DISPLAY = '"Avenir Next", ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI", system-ui, sans-serif';
const BODY = 'ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI", system-ui, sans-serif';

const MARCA = "data:image/png;base64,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";

const ICONES = [
  "🦊","🐼","🐯","🦄","🐸","🐙","🦖","🐝","🦉","🐨","🦁","🐬",
  "🐢","🦋","🐧","🐰","🐳","🦩","⚽","🚀","🌟","🍀","🎸","🐉",
];

const uid = () => Math.random().toString(36).slice(2, 10);

/* até aos 7 anos o horizonte útil é o dia; a partir dos 8, a semana.
   Uma escolha explícita dos pais prevalece sempre sobre a idade. */
const IDADE_SEMANAL = 8;
const ritmoDe = (m) => m.ritmo || (Number(m.age) < IDADE_SEMANAL ? "dia" : "semana");
const metaBase = (ritmo) => (ritmo === "dia" ? 30 : 100);

/* quantas tarefas ativas convém ter à vista de cada criança.
   Valores de partida, a rever com uso real: listas longas dispersam,
   sobretudo nas idades mais novas. */
const sugestaoTarefas = (idade) => {
  const i = Number(idade) || 8;
  if (i <= 7) return { min: 3, max: 5 };
  if (i <= 11) return { min: 5, max: 7 };
  return { min: 6, max: 9 };
};

const tarefasDe = (catalogo, m) =>
  catalogo.tasks.filter(
    (t) =>
      !t.arquivado &&
      (!t.so || t.so.length === 0 || t.so.includes(m.id)) &&
      Number(m.age) >= t.min &&
      Number(m.age) <= t.max
  ).length;

/* código de família: entregue pela psicóloga, difícil de adivinhar */
const PALAVRAS = [
  "tejo", "douro", "gaia", "faro", "vento", "brisa", "pinhal", "serra", "azul",
  "cais", "farol", "norte", "olaia", "pico", "rio", "sul", "zarco", "aveiro",
];
function gerarCodigo() {
  const letras = "abcdefghjkmnpqrstuvwxyz";
  const palavra = PALAVRAS[Math.floor(Math.random() * PALAVRAS.length)];
  const bloco = Array.from({ length: 3 }, () => letras[Math.floor(Math.random() * letras.length)]).join("");
  const numero = Math.floor(1000 + Math.random() * 9000);
  return `${palavra}-${bloco}${numero}`;
}

/* ---------------------------- catálogo base ---------------------------- */

const DEFAULT_TASKS = [
  { id: "t1", emoji: "🛏️", label: "Fazer a cama", points: 5, min: 5, max: 14 },
  { id: "t2", emoji: "👕", label: "Vestir-se sem ajuda", points: 5, min: 5, max: 8 },
  { id: "t3", emoji: "🪥", label: "Lavar os dentes sem ser preciso lembrar", points: 3, min: 5, max: 11 },
  { id: "t4", emoji: "🧸", label: "Arrumar os brinquedos", points: 5, min: 5, max: 9 },
  { id: "t5", emoji: "🧹", label: "Arrumar o quarto", points: 10, min: 8, max: 17 },
  { id: "t6", emoji: "📚", label: "Fazer os trabalhos de casa", points: 10, min: 5, max: 17 },
  { id: "t7", emoji: "⏱️", label: "Estudar 20 minutos", points: 15, min: 8, max: 17 },
  { id: "t8", emoji: "📖", label: "Ler 15 minutos", points: 10, min: 5, max: 17 },
  { id: "t9", emoji: "🍽️", label: "Comer a refeição completa", points: 10, min: 5, max: 14 },
  { id: "t10", emoji: "🍴", label: "Pôr ou levantar a mesa", points: 5, min: 5, max: 17 },
  { id: "t11", emoji: "🧽", label: "Ajudar a arrumar a loiça", points: 10, min: 9, max: 17 },
  { id: "t12", emoji: "🎒", label: "Preparar a mochila para o dia seguinte", points: 5, min: 6, max: 17 },
  { id: "t13", emoji: "🚿", label: "Tomar banho sem discussão", points: 5, min: 5, max: 12 },
  { id: "t14", emoji: "🌙", label: "Deitar-se à hora combinada", points: 10, min: 5, max: 17 },
  { id: "t15", emoji: "📵", label: "Cumprir o tempo de ecrãs combinado", points: 15, min: 8, max: 17 },
  { id: "t16", emoji: "⚽", label: "30 minutos de atividade física", points: 10, min: 6, max: 17 },
  { id: "t17", emoji: "🤝", label: "Ajudar o irmão ou a irmã", points: 15, min: 5, max: 17 },
  { id: "t18", emoji: "💬", label: "Dizer a verdade numa situação difícil", points: 20, min: 5, max: 17 },
  { id: "t19", emoji: "🙏", label: "Cumprir à primeira, sem ser preciso repetir", points: 10, min: 5, max: 17 },
  { id: "t20", emoji: "🍳", label: "Ajudar a preparar o jantar", points: 10, min: 10, max: 17 },
  { id: "t21", emoji: "🧺", label: "Tratar da própria roupa", points: 10, min: 11, max: 17 },
  { id: "t22", emoji: "🧦", label: "Vestir o pijama sozinho", points: 5, min: 5, max: 8 },
  { id: "t23", emoji: "🧼", label: "Lavar as mãos antes de comer", points: 3, min: 5, max: 9 },
  { id: "t24", emoji: "🧥", label: "Guardar o casaco e os sapatos", points: 5, min: 5, max: 10 },
  { id: "t25", emoji: "🚻", label: "Ir sozinho à casa de banho e lavar as mãos", points: 5, min: 5, max: 7 },
  { id: "t26", emoji: "🐕", label: "Tratar do animal de estimação", points: 10, min: 6, max: 17 },
  { id: "t27", emoji: "🌱", label: "Regar as plantas", points: 5, min: 5, max: 17 },
  { id: "t28", emoji: "🗑️", label: "Levar o lixo", points: 5, min: 8, max: 17 },
  { id: "t29", emoji: "🛒", label: "Ajudar nas compras", points: 10, min: 7, max: 17 },
  { id: "t30", emoji: "🥪", label: "Preparar o próprio lanche", points: 5, min: 8, max: 17 },
  { id: "t31", emoji: "🚲", label: "Guardar a bicicleta ou a trotinete", points: 5, min: 5, max: 12 },
  { id: "t32", emoji: "🕐", label: "Estar pronto à hora de sair", points: 10, min: 5, max: 17 },
  { id: "t33", emoji: "🍏", label: "Comer a fruta do lanche", points: 5, min: 5, max: 12 },
  { id: "t34", emoji: "🧩", label: "Brincar sozinho 20 minutos, sem ecrãs", points: 10, min: 5, max: 10 },
  { id: "t35", emoji: "🫁", label: "Fazer o exercício de respiração combinado", points: 10, min: 5, max: 17 },
  { id: "t36", emoji: "🙋", label: "Pedir ajuda quando ficou nervoso, em vez de gritar", points: 15, min: 5, max: 17 },
  { id: "t37", emoji: "🗣️", label: "Falar sobre um problema em vez de o guardar", points: 15, min: 8, max: 17 },
  { id: "t38", emoji: "🤗", label: "Pedir desculpa depois de magoar alguém", points: 10, min: 5, max: 17 },
  { id: "t39", emoji: "⏳", label: "Esperar pela sua vez sem interromper", points: 10, min: 5, max: 12 },
  { id: "t40", emoji: "💊", label: "Tomar a medicação à hora certa", points: 5, min: 5, max: 17 },
  { id: "t41", emoji: "📔", label: "Escrever ou desenhar no diário", points: 10, min: 7, max: 17 },
  { id: "t42", emoji: "🔕", label: "Entregar o telemóvel à hora combinada", points: 15, min: 10, max: 17 },
  { id: "t43", emoji: "🧴", label: "Lavar o cabelo sozinho", points: 5, min: 8, max: 14 },
];

const DEFAULT_PENALTIES = [
  { id: "p1", emoji: "😠", label: "Responder mal ou faltar ao respeito", points: 5 },
  { id: "p2", emoji: "🤥", label: "Mentir", points: 10 },
  { id: "p3", emoji: "✋", label: "Bater ou magoar o irmão ou a irmã", points: 15 },
  { id: "p4", emoji: "📢", label: "Gritar ou prolongar uma birra", points: 5 },
  { id: "p5", emoji: "🌪️", label: "Deixar tudo desarrumado", points: 3 },
  { id: "p6", emoji: "🙉", label: "Ignorar o que foi pedido três vezes", points: 5 },
  { id: "p7", emoji: "📱", label: "Ultrapassar o tempo de ecrãs", points: 5 },
  { id: "p8", emoji: "💥", label: "Estragar coisas de propósito", points: 10 },
  { id: "p9", emoji: "🦉", label: "Recusar-se a ir para a cama", points: 5 },
];

const DEFAULT_REWARDS = [
  { id: "r1", emoji: "🎮", label: "Mais 30 minutos de ecrã", points: 50 },
  { id: "r2", emoji: "🛝", label: "Tarde no parque", points: 60 },
  { id: "r3", emoji: "🍕", label: "Escolher o jantar", points: 80 },
  { id: "r4", emoji: "🍿", label: "Noite de cinema em família", points: 100 },
  { id: "r5", emoji: "🌜", label: "Deitar mais tarde no fim de semana", points: 120 },
  { id: "r6", emoji: "👯", label: "Convidar um amigo lá a casa", points: 150 },
  { id: "r7", emoji: "🎡", label: "Passeio especial à escolha", points: 200 },
  { id: "r8", emoji: "💶", label: "Reforço na semanada", points: 250 },
  { id: "r9", emoji: "🍦", label: "Gelado à escolha", points: 40 },
  { id: "r10", emoji: "🍪", label: "Escolher o bolo do lanche", points: 40 },
  { id: "r11", emoji: "🎧", label: "Escolher a música do carro durante uma semana", points: 40 },
  { id: "r12", emoji: "🎲", label: "Jogo de tabuleiro à escolha", points: 50 },
  { id: "r13", emoji: "⏰", label: "Meia hora só com a mãe ou com o pai", points: 60 },
  { id: "r14", emoji: "🎨", label: "Tarde de pintura ou trabalhos manuais", points: 60 },
  { id: "r15", emoji: "🚴", label: "Passeio de bicicleta", points: 70 },
  { id: "r16", emoji: "🏊", label: "Ida à piscina", points: 120 },
  { id: "r17", emoji: "📚", label: "Escolher um livro novo", points: 150 },
  { id: "r18", emoji: "🌙", label: "Dormir em casa dos avós", points: 150 },
];

const emptyState = () => ({
  members: [],
  events: [],
  rounds: [],
  modo: "metas",
  bonusMeta: 20,
  roundStart: 0,
  roundName: "Ronda 1",
  updatedAt: 0,
  catalog: {
    tasks: DEFAULT_TASKS,
    penalties: DEFAULT_PENALTIES,
    rewards: DEFAULT_REWARDS,
  },
});

/* ------------------------------ datas ------------------------------ */

function startOfWeek(d = new Date()) {
  const x = new Date(d);
  const day = (x.getDay() + 6) % 7; // segunda = 0
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - day);
  return x.getTime();
}
function startOfMonth(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(1);
  return x.getTime();
}
function periodStart(p, inicioRonda = 0) {
  if (p === "ronda") return inicioRonda || 0;
  if (p === "semana") return startOfWeek();
  if (p === "mes") return startOfMonth();
  return 0;
}
function dataCurta(ts) {
  if (!ts) return "início";
  return new Date(ts).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", year: "2-digit" });
}

/* semanas: 0 = a semana em curso, 1 = a anterior, e assim por diante */
function inicioSemanaHa(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  const dia = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dia - 7 * n);
  return d.getTime();
}

function pontosEntre(eventos, memberId, ini, fim) {
  return eventos.reduce(
    (s, e) =>
      e.memberId === memberId && e.kind !== "reward" && e.ts >= ini && e.ts < fim ? s + e.points : s,
    0
  );
}

function pontosDaSemana(eventos, memberId, n) {
  return pontosEntre(eventos, memberId, inicioSemanaHa(n), inicioSemanaHa(n - 1));
}

/* Quantas semanas completas cumpriram a meta, e quantas foram observadas.
   Substituiu a contagem de semanas SEGUIDAS na v1.9: uma sequência que se
   parte apaga o que a criança construiu, e uma semana má passava a valer
   mais do que as boas todas. Esta contagem só sobe, e traz denominador. */
function cumpridasSemanas(eventos, memberId, meta) {
  if (!meta) return { n: 0, de: 0 };
  const meus = eventos.filter((e) => e.memberId === memberId);
  if (!meus.length) return { n: 0, de: 0 };
  const primeiro = Math.min(...meus.map((e) => e.ts));
  let n = 0, de = 0;
  for (let i = 1; i <= 26; i++) {
    if (inicioSemanaHa(i - 1) <= primeiro) break;
    de++;
    if (pontosDaSemana(eventos, memberId, i) >= meta) n++;
  }
  return { n, de };
}

function semanasParaPoupar(falta, meta) {
  if (!meta || meta <= 0 || falta <= 0) return null;
  const s = falta / meta;
  if (s < 0.4) return "poucos dias a poupar";
  if (s < 0.9) return "menos de 1 semana a poupar";
  const arred = Math.round(s * 2) / 2;
  const txt = Number.isInteger(arred) ? String(arred) : String(arred).replace(".", ",");
  return `≈ ${txt} ${arred === 1 ? "semana" : "semanas"} a poupar`;
}

/* dias: 0 = hoje, 1 = ontem, e assim por diante */
function inicioDiaHa(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d.getTime();
}

function pontosDoDia(eventos, memberId, n) {
  return pontosEntre(eventos, memberId, inicioDiaHa(n), inicioDiaHa(n - 1));
}

function cumpridasDias(eventos, memberId, meta) {
  if (!meta) return { n: 0, de: 0 };
  const meus = eventos.filter((e) => e.memberId === memberId);
  if (!meus.length) return { n: 0, de: 0 };
  const primeiro = Math.min(...meus.map((e) => e.ts));
  let n = 0, de = 0;
  for (let i = 1; i <= 60; i++) {
    if (inicioDiaHa(i - 1) <= primeiro) break;
    de++;
    if (pontosDoDia(eventos, memberId, i) >= meta) n++;
  }
  return { n, de };
}

function sugerirMetaDia(eventos, memberId) {
  const vals = [1, 2, 3, 4, 5, 6, 7]
    .map((i) => pontosDoDia(eventos, memberId, i))
    .filter((v) => v > 0);
  if (!vals.length) return 30;
  const media = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.max(10, Math.round((media * 1.1) / 5) * 5);
}

function sugerirMeta(eventos, memberId) {
  const vals = [1, 2, 3, 4]
    .map((i) => pontosDaSemana(eventos, memberId, i))
    .filter((v) => v > 0);
  if (!vals.length) return 100;
  const media = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.max(20, Math.round((media * 1.1) / 5) * 5);
}
function quandoFoi(ts) {
  const d = new Date(ts);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dia = new Date(ts);
  dia.setHours(0, 0, 0, 0);
  const diff = Math.round((hoje - dia) / 86400000);
  const hora = d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  if (diff === 0) return `hoje, ${hora}`;
  if (diff === 1) return `ontem, ${hora}`;
  return d.toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" }) + `, ${hora}`;
}

/* ------------------------------ peças ------------------------------ */

function Chip({ active, onClick, children, color }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-2 rounded-full text-sm font-bold transition-transform"
      style={{
        background: active ? color || C.lime : "transparent",
        color: active ? C.ink : C.dim,
        border: `2px solid ${active ? color || C.lime : C.edge}`,
      }}
    >
      {children}
    </button>
  );
}

function Panel({ children, style }) {
  return (
    <div
      className="rounded-3xl p-4"
      style={{ background: C.card, border: `2px solid ${C.edge}`, ...style }}
    >
      {children}
    </div>
  );
}

/* ----------------------------- avatares ----------------------------- */

const PELES = ["#FFE0C4", "#F3C9A0", "#DDA579", "#B87B4E", "#8A5A33", "#5E3A1E"];
const CABELOS = ["#2B2118", "#4A2F1B", "#8A5A2B", "#D9A441", "#B9BCC4", "#C0392B", "#7B5BD6", "#12A594"];
const FEITIOS = [
  { id: "curto", nome: "Curto" },
  { id: "franja", nome: "Franja" },
  { id: "caracois", nome: "Caracóis" },
  { id: "comprido", nome: "Comprido" },
  { id: "rabo", nome: "Rabo" },
  { id: "apanhado", nome: "Apanhado" },
  { id: "careca", nome: "Sem cabelo" },
];
const EXPRESSOES = [
  { id: "sorriso", nome: "Sorriso" },
  { id: "riso", nome: "Riso" },
  { id: "calmo", nome: "Calmo" },
  { id: "surpresa", nome: "Surpresa" },
];
const OCULOS = [
  { id: "nao", nome: "Sem óculos" },
  { id: "redondos", nome: "Redondos" },
  { id: "retangulares", nome: "Retangulares" },
];

const FUNDOS = ["#FDE2EC", "#D6F0EB", "#FDECD4", "#E8E1FB", "#DCEAFA", "#E7F0D9", "#F6E5D8", "#ECEFF4"];

const aoAcaso = (n) => Math.floor(Math.random() * n);

const proximaCor = (membros) =>
  MEMBER_COLORS.find((c) => !membros.some((m) => m.color === c)) ||
  MEMBER_COLORS[membros.length % MEMBER_COLORS.length];

function avatarAoAcaso() {
  return {
    pele: aoAcaso(PELES.length),
    corCabelo: aoAcaso(CABELOS.length),
    cabelo: FEITIOS[aoAcaso(FEITIOS.length)].id,
    expressao: EXPRESSOES[aoAcaso(EXPRESSOES.length)].id,
    fundo: aoAcaso(FUNDOS.length),
    oculos: Math.random() < 0.25 ? "redondos" : "nao",
  };
}

function Cara({ av, emoji, cor, size = 40 }) {
  if (!av) {
    return (
      <span
        className="grid place-items-center rounded-full"
        style={{
          width: size,
          height: size,
          background: `${cor || C.edge}2A`,
          fontSize: Math.round(size * 0.58),
          lineHeight: 1,
        }}
      >
        {emoji || "🙂"}
      </span>
    );
  }
  const pele = PELES[av.pele % PELES.length];
  const cab = CABELOS[av.corCabelo % CABELOS.length];
  const t = "#33465C";
  const f = av.cabelo;
  const e = av.expressao;
  const o = av.oculos;
  const olho = e === "surpresa" ? 4.4 : 3.2;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block" }}>
      {av.fundo === undefined ? (
        <circle cx="50" cy="50" r="50" fill={cor || C.edge} opacity="0.16" />
      ) : (
        <circle cx="50" cy="50" r="50" fill={FUNDOS[av.fundo % FUNDOS.length]} />
      )}
      {f === "comprido" && <path d="M20 52c0-20 13-30 30-30s30 10 30 30v33h-11V52H31v33H20z" fill={cab} />}
      {f === "rabo" && <circle cx="81" cy="54" r="11" fill={cab} />}
      {f === "apanhado" && <circle cx="50" cy="16" r="11" fill={cab} />}

      <ellipse cx="24" cy="57" rx="5" ry="6.5" fill={pele} />
      <ellipse cx="76" cy="57" rx="5" ry="6.5" fill={pele} />
      <ellipse cx="50" cy="55" rx="26" ry="29" fill={pele} />

      {f !== "careca" && f !== "franja" && f !== "caracois" && (
        <path d="M23 53c0-19 12-29 27-29s27 10 27 29c-5-13-13-18-27-18s-22 5-27 18z" fill={cab} />
      )}
      {f === "franja" && (
        <path d="M23 53c0-19 12-29 27-29s27 10 27 29c-2-9-6-13-11-13-7 7-29 9-37 3-3 2-5 5-6 10z" fill={cab} />
      )}
      {f === "caracois" && (
        <>
          <path d="M23 53c0-19 12-29 27-29s27 10 27 29c-5-13-13-18-27-18s-22 5-27 18z" fill={cab} />
          {[28, 39, 50, 61, 72].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 26 : 31} r="9.5" fill={cab} />
          ))}
        </>
      )}

      {e === "riso" ? (
        <>
          <path d="M37 54q5-6 10 0" stroke={t} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M53 54q5-6 10 0" stroke={t} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="42" cy="54" r={olho} fill={t} />
          <circle cx="58" cy="54" r={olho} fill={t} />
        </>
      )}

      {e === "sorriso" && (
        <path d="M41 67q9 8 18 0" stroke={t} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {e === "riso" && <path d="M39 65q11 13 22 0z" fill={t} />}
      {e === "calmo" && (
        <path d="M44 68h12" stroke={t} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {e === "surpresa" && <ellipse cx="50" cy="68" rx="4.5" ry="5.5" fill={t} />}

      {o === "redondos" && (
        <>
          <circle cx="42" cy="54" r="9" fill="none" stroke={t} strokeWidth="2.6" />
          <circle cx="58" cy="54" r="9" fill="none" stroke={t} strokeWidth="2.6" />
          <path d="M51 54h-2" stroke={t} strokeWidth="2.6" />
        </>
      )}
      {o === "retangulares" && (
        <>
          <rect x="32" y="47" width="18" height="14" rx="3" fill="none" stroke={t} strokeWidth="2.6" />
          <rect x="50" y="47" width="18" height="14" rx="3" fill="none" stroke={t} strokeWidth="2.6" />
        </>
      )}
    </svg>
  );
}

function FilaOpcoes({ titulo, children }) {
  return (
    <div className="mb-3">
      <div className="uppercase text-xs mb-2" style={{ letterSpacing: "0.16em", color: C.steel }}>
        {titulo}
      </div>
      <div className="flex gap-2 flex-wrap">{children}</div>
    </div>
  );
}

function ConstrutorAvatar({ valor, onChange, cor }) {
  const muda = (k, v) => onChange({ ...valor, [k]: v });
  const botao = (ativo) => ({
    background: ativo ? C.lilac : C.card,
    color: ativo ? C.ink : C.dim,
    border: `1px solid ${ativo ? C.lilac : C.edge}`,
  });

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <div className="rounded-full overflow-hidden shrink-0" style={{ border: `2px solid ${C.edge}` }}>
          <Cara av={valor} cor={cor} size={88} />
        </div>
        <button
          onClick={() => onChange(avatarAoAcaso())}
          className="px-4 py-2 rounded-full text-sm font-bold"
          style={{ border: `2px solid ${C.sky}`, color: C.sky }}
        >
          Ao acaso
        </button>
      </div>

      <FilaOpcoes titulo="Fundo">
        {FUNDOS.map((c, i) => (
          <button
            key={c}
            onClick={() => muda("fundo", i)}
            className="w-9 h-9 rounded-full"
            style={{ background: c, border: `3px solid ${valor.fundo === i ? C.lilac : C.edge}` }}
            aria-label={`Fundo ${i + 1}`}
          />
        ))}
      </FilaOpcoes>

      <FilaOpcoes titulo="Pele">
        {PELES.map((c, i) => (
          <button
            key={c}
            onClick={() => muda("pele", i)}
            className="w-9 h-9 rounded-full"
            style={{ background: c, border: `3px solid ${valor.pele === i ? C.lilac : C.edge}` }}
            aria-label={`Tom de pele ${i + 1}`}
          />
        ))}
      </FilaOpcoes>

      <FilaOpcoes titulo="Cabelo">
        {FEITIOS.map((f) => (
          <button
            key={f.id}
            onClick={() => muda("cabelo", f.id)}
            className="px-3 py-2 rounded-full text-sm"
            style={botao(valor.cabelo === f.id)}
          >
            {f.nome}
          </button>
        ))}
      </FilaOpcoes>

      {valor.cabelo !== "careca" && (
        <FilaOpcoes titulo="Cor do cabelo">
          {CABELOS.map((c, i) => (
            <button
              key={c}
              onClick={() => muda("corCabelo", i)}
              className="w-9 h-9 rounded-full"
              style={{ background: c, border: `3px solid ${valor.corCabelo === i ? C.lilac : C.edge}` }}
              aria-label={`Cor de cabelo ${i + 1}`}
            />
          ))}
        </FilaOpcoes>
      )}

      <FilaOpcoes titulo="Expressão">
        {EXPRESSOES.map((e) => (
          <button
            key={e.id}
            onClick={() => muda("expressao", e.id)}
            className="px-3 py-2 rounded-full text-sm"
            style={botao(valor.expressao === e.id)}
          >
            {e.nome}
          </button>
        ))}
      </FilaOpcoes>

      <FilaOpcoes titulo="Óculos">
        {OCULOS.map((o) => (
          <button
            key={o.id}
            onClick={() => muda("oculos", o.id)}
            className="px-3 py-2 rounded-full text-sm"
            style={botao(valor.oculos === o.id)}
          >
            {o.nome}
          </button>
        ))}
      </FilaOpcoes>
    </div>
  );
}

function EscolhaFigura({ av, emoji, onAv, onEmoji, cor }) {
  const [via, setVia] = useState(emoji ? "icone" : "avatar");

  const aba = (ativo) => ({
    background: ativo ? C.lilac : C.card,
    color: ativo ? C.ink : C.dim,
    border: `1px solid ${ativo ? C.lilac : C.edge}`,
  });

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setVia("avatar"); if (!av) onAv(avatarAoAcaso()); }}
          className="flex-1 py-2 rounded-full text-sm font-bold"
          style={aba(via === "avatar")}
        >
          Construir avatar
        </button>
        <button
          onClick={() => { setVia("icone"); if (!emoji) onEmoji(ICONES[0]); }}
          className="flex-1 py-2 rounded-full text-sm font-bold"
          style={aba(via === "icone")}
        >
          Escolher ícone
        </button>
      </div>

      {via === "avatar" ? (
        <ConstrutorAvatar valor={av || avatarAoAcaso()} onChange={onAv} cor={cor} />
      ) : (
        <>
          <div className="flex items-center gap-4 mb-4">
            <Cara av={null} emoji={emoji} cor={cor} size={88} />
            <span className="text-sm" style={{ color: C.dim }}>
              Um ícone é mais rápido de escolher e resolve bem para os adultos da casa.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {ICONES.map((ic) => (
              <button
                key={ic}
                onClick={() => onEmoji(ic)}
                className="w-11 h-11 rounded-2xl text-xl"
                style={{
                  background: emoji === ic ? C.deep : C.card,
                  border: `2px solid ${emoji === ic ? C.lilac : C.edge}`,
                }}
              >
                {ic}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Titulo({ children, nota }) {
  return (
    <div className="flex items-end justify-between mb-3 gap-3">
      <h2
        className="uppercase text-xs"
        style={{ fontFamily: BODY, letterSpacing: "0.18em", color: C.steel, fontWeight: 600 }}
      >
        {children}
      </h2>
      {nota && <span className="text-xs text-right" style={{ color: C.steel }}>{nota}</span>}
    </div>
  );
}

/* ------------------------------- app ------------------------------- */

export default function App() {
  const [data, setData] = useState(emptyState());
  const [codigo, setCodigo] = useState(null);
  const [pronto, setPronto] = useState(false);
  const [semArmazenamento, setSemArmazenamento] = useState(false);
  const [ultimaSinc, setUltimaSinc] = useState(null);
  const [tab, setTab] = useState("ranking");
  const [periodo, setPeriodo] = useState("ronda");
  const [toast, setToast] = useState(null);
  const [festa, setFesta] = useState(null);

  const ler = async (cod) => {
    if (!window.storage) throw new Error("sem armazenamento");
    const r = cod
      ? await window.storage.get(chaveFamilia(cod), true)
      : await window.storage.get(KEY, false);
    return r && r.value ? JSON.parse(r.value) : null;
  };

  useEffect(() => {
    let vivo = true;
    (async () => {
      if (!window.storage) {
        setSemArmazenamento(true);
        setPronto(true);
        return;
      }
      let cod = null;
      try {
        const c = await window.storage.get(KEY_CODIGO, false);
        cod = c && c.value ? c.value : null;
      } catch (e) { /* ainda sem código */ }

      let d = null;
      try { d = await ler(cod); } catch (e) { /* chave ainda não existe */ }
      if (!d && cod) { try { d = await ler(null); } catch (e) { /* nada local */ } }

      if (!vivo) return;
      if (d && d.members) setData({ ...emptyState(), ...d });
      setCodigo(cod);
      setUltimaSinc(Date.now());
      setPronto(true);
    })();
    return () => { vivo = false; };
  }, []);

  const guardar = (next, cod = codigo) => {
    const carimbado = { ...next, updatedAt: Date.now() };
    setData(carimbado);
    (async () => {
      try {
        if (cod) await window.storage.set(chaveFamilia(cod), JSON.stringify(carimbado), true);
        else await window.storage.set(KEY, JSON.stringify(carimbado), false);
        setUltimaSinc(Date.now());
      } catch (e) {
        setSemArmazenamento(true);
      }
    })();
  };

  const puxar = async () => {
    if (!codigo) return;
    try {
      const remoto = await ler(codigo);
      if (remoto && remoto.members && (remoto.updatedAt || 0) > (data.updatedAt || 0)) {
        setData({ ...emptyState(), ...remoto });
      }
      setUltimaSinc(Date.now());
    } catch (e) { /* offline ou chave apagada */ }
  };

  useEffect(() => {
    if (!codigo) return;
    const aoVoltar = () => puxar();
    window.addEventListener("focus", aoVoltar);
    const id = setInterval(aoVoltar, 60000);
    return () => {
      window.removeEventListener("focus", aoVoltar);
      clearInterval(id);
    };
  }, [codigo, data.updatedAt]);

  const ligarCodigo = async (cod, manterLocal) => {
    if (!limparCodigo(cod)) return;
    try { await window.storage.set(KEY_CODIGO, cod, false); } catch (e) { /* segue */ }
    let remoto = null;
    try { remoto = await ler(cod); } catch (e) { /* código novo */ }
    setCodigo(cod);
    if (remoto && remoto.members && !manterLocal) {
      setData({ ...emptyState(), ...remoto });
      setUltimaSinc(Date.now());
    } else {
      guardar(data, cod);
    }
  };

  const desligarCodigo = async () => {
    try { await window.storage.delete(KEY_CODIGO, false); } catch (e) { /* já não existia */ }
    setCodigo(null);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  /* ------- cálculos ------- */

  const saldos = useMemo(() => {
    const m = {};
    data.members.forEach((p) => (m[p.id] = 0));
    data.events.forEach((e) => {
      if (m[e.memberId] === undefined) return;
      m[e.memberId] += e.points;
    });
    return m;
  }, [data]);

  const pontosPeriodo = useMemo(() => {
    const desde = periodStart(periodo, data.roundStart);
    const m = {};
    data.members.forEach((p) => (m[p.id] = 0));
    data.events.forEach((e) => {
      if (e.ts < desde || m[e.memberId] === undefined) return;
      if (e.kind === "reward") return; // trocar prémios não baixa a classificação
      m[e.memberId] += e.points;
    });
    return m;
  }, [data, periodo]);

  const ranking = useMemo(() => {
    return [...data.members]
      .map((p) => ({ ...p, pontos: pontosPeriodo[p.id] || 0, saldo: saldos[p.id] || 0 }))
      .sort((a, b) => b.pontos - a.pontos || a.name.localeCompare(b.name));
  }, [data.members, pontosPeriodo, saldos]);

  /* ------- ações ------- */

  const lancar = (member, item, kind) => {
    const sinal = kind === "task" ? 1 : -1;
    const ev = {
      id: uid(),
      memberId: member.id,
      kind,
      label: item.label,
      emoji: item.emoji,
      points: sinal * Math.abs(item.points),
      ts: Date.now(),
    };
    guardar({ ...data, events: [ev, ...data.events] });
    setToast({
      nome: member.name,
      cor: member.color,
      texto: `${ev.points > 0 ? "+" : ""}${ev.points} · ${item.emoji} ${item.label}`,
    });
  };

  const marcarPremioMeta = (member) => {
    const bonus = Math.max(0, Number(data.bonusMeta ?? 20));
    const ev = {
      id: uid(),
      memberId: member.id,
      kind: "meta",
      label: `Meta ${ritmoDe(member) === "dia" ? "do dia" : "da semana"} cumprida${member.premioMeta ? ` · ${member.premioMeta}` : ""}`,
      emoji: "🎉",
      points: bonus,
      ts: Date.now(),
    };
    guardar({ ...data, events: [ev, ...data.events] });
    const diario = ritmoDe(member) === "dia";
    setFesta({
      membro: member,
      bonus,
      diario,
      pontos: diario ? pontosDoDia(data.events, member.id, 0) : pontosDaSemana(data.events, member.id, 0),
      cumpridas: (() => {
        const c = diario
          ? cumpridasDias(data.events, member.id, Number(member.meta) || 0)
          : cumpridasSemanas(data.events, member.id, Number(member.meta) || 0);
        return { n: c.n + 1, de: c.de + 1 };   // inclui o período que se acabou de fechar
      })(),
    });
  };

  const anular = (id) => guardar({ ...data, events: data.events.filter((e) => e.id !== id) });

  const fecharRonda = (nome, zerarSaldos) => {
    const arquivadas = data.rounds || [];
    const arquivo = {
      id: uid(),
      nome: (nome || "").trim() || data.roundName || `Ronda ${arquivadas.length + 1}`,
      inicio: data.roundStart || (data.events.length ? data.events[data.events.length - 1].ts : 0),
      fim: Date.now(),
      resultados: ranking.map((p) => ({
        name: p.name, emoji: p.emoji, av: p.av, color: p.color, pontos: p.pontos,
      })),
    };
    guardar({
      ...data,
      rounds: [arquivo, ...arquivadas],
      events: zerarSaldos ? [] : data.events,
      roundStart: Date.now(),
      roundName: `Ronda ${arquivadas.length + 2}`,
    });
    setPeriodo("ronda");
    setTab("ranking");
    setToast({ nome: arquivo.nome, cor: C.tangerine, texto: "Ronda fechada. Placar a zero." });
  };

  /* ------- ecrã ------- */

  if (!pronto) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-3"
        style={{ background: C.ink, color: C.dim, fontFamily: BODY }}
      >
        <img src={MARCA} alt="" className="anim w-20" style={{ opacity: 0.9 }} />
        <div className="text-xs uppercase" style={{ letterSpacing: "0.22em", color: C.lilac }}>
          Ricardina Correia
        </div>
        <div className="text-sm">A carregar o placar…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28" style={{ background: C.ink, color: C.lilac, fontFamily: BODY }}>
      <style>{`
        @keyframes subir { from { transform: translateY(14px); opacity: 0 } to { transform: none; opacity: 1 } }
        @keyframes crescer { from { height: 0 } }
        @keyframes toastIn { from { transform: translate(-50%, -20px); opacity: 0 } to { transform: translate(-50%, 0); opacity: 1 } }
        .anim { animation: subir .35s ease both }
        .barra { animation: crescer .7s cubic-bezier(.2,.8,.2,1) both }
        input, select, textarea { font-family: inherit }
        button { -webkit-tap-highlight-color: transparent }
        button:focus-visible, input:focus-visible, select:focus-visible {
          outline: 3px solid ${C.sky}; outline-offset: 2px;
        }
        @keyframes cair {
          from { transform: translateY(0) rotate(0deg); opacity: 1 }
          to { transform: translateY(105vh) rotate(540deg); opacity: 0 }
        }
        .papel { animation: cair linear both }
        @media (prefers-reduced-motion: reduce) {
          .anim, .barra, .papel { animation: none !important }
          .papel { display: none }
        }
      `}</style>

      {/* topo */}
      <header className="px-4 pt-7 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="uppercase text-xs" style={{ letterSpacing: "0.2em", color: C.dim }}>
              Ricardina Correia
            </div>
            <div className="uppercase text-xs mt-1" style={{ letterSpacing: "0.16em", color: C.steel }}>
              Psicologia Pediátrica
            </div>
          </div>
          <img src={MARCA} alt="" className="anim w-11 shrink-0" style={{ opacity: 0.9 }} />
        </div>

        <h1
          className="text-3xl mt-4 leading-none"
          style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: "-0.01em", color: C.lilac }}
        >
          Pontos em família
        </h1>
        <p className="text-sm mt-2" style={{ color: C.dim }}>
"O placar cá de casa. Cada tarefa soma; o que fica por cumprir desconta."
        </p>

        <div className="flex gap-1 mt-4">
          {[C.magenta, C.tangerine, C.lime, C.sky].map((c) => (
            <span key={c} className="flex-1 rounded-full" style={{ height: 6, background: c }} />
          ))}
        </div>
      </header>

      {toast && (
        <div
          className="fixed left-1/2 top-4 z-50 px-4 py-3 rounded-2xl shadow-lg"
          style={{
            background: toast.cor,
            color: C.ink,
            animation: "toastIn .25s ease both",
            maxWidth: "90vw",
          }}
        >
          <div className="font-bold text-sm">{toast.nome}</div>
          <div className="text-sm">{toast.texto}</div>
        </div>
      )}

      {festa && <Festa {...festa} fechar={() => setFesta(null)} />}

      <main className="px-4 space-y-4">
        {data.members.length === 0 && tab !== "familia" && (
          <Panel>
            <p className="mb-3" style={{ color: C.lilac }}>
              Ainda não há ninguém no placar. Comece por juntar a família.
            </p>
            <button
              onClick={() => setTab("familia")}
              className="px-4 py-3 rounded-2xl font-bold"
              style={{ background: C.lime, color: C.ink }}
            >
              Juntar a família
            </button>
          </Panel>
        )}

        {tab === "ranking" && data.members.length > 0 && (
          <Ranking
            ranking={ranking}
            periodo={periodo}
            setPeriodo={setPeriodo}
            eventos={data.events}
            membros={data.members}
            anular={anular}
            ronda={data.roundName}
            inicioRonda={data.roundStart}
            modo={data.modo || "metas"}
            marcarPremioMeta={marcarPremioMeta}
            bonus={Math.max(0, Number(data.bonusMeta ?? 20))}
          />
        )}

        {tab === "pontuar" && data.members.length > 0 && (
          <Pontuar data={data} lancar={lancar} saldos={saldos} />
        )}

        {tab === "premios" && data.members.length > 0 && (
          <Premios data={data} saldos={saldos} lancar={lancar} />
        )}

        {tab === "familia" && (
          <Familia
            data={data}
            guardar={guardar}
            saldos={saldos}
            codigo={codigo}
            ligarCodigo={ligarCodigo}
            desligarCodigo={desligarCodigo}
            puxar={puxar}
            ultimaSinc={ultimaSinc}
            semArmazenamento={semArmazenamento}
            fecharRonda={fecharRonda}
          />
        )}

        <footer className="pt-4 pb-2 flex flex-col items-center gap-2 text-center">
          <img
            src={MARCA}
            alt="Ricardina Correia — Psicologia Pediátrica"
            className="w-16"
            style={{ opacity: 0.75 }}
          />
          <div className="text-xs uppercase" style={{ letterSpacing: "0.24em", color: C.lilac }}>
            Ricardina Correia
          </div>
          <div className="text-xs uppercase" style={{ letterSpacing: "0.16em", color: C.steel }}>
            Psicologia Pediátrica
          </div>
          <div className="text-xs max-w-xs" style={{ color: C.dim }}>
            Ferramenta criada para acompanhamento familiar. Os dados ficam convosco.
          </div>
        </footer>
      </main>

      {/* barra inferior */}
      <nav
        className="fixed bottom-0 left-0 right-0 flex"
        style={{ background: C.deep, borderTop: `2px solid ${C.edge}` }}
      >
        {[
          ["ranking", "🏆", "Placar"],
          ["pontuar", "➕", "Pontuar"],
          ["premios", "🎁", "Prémios"],
          ["familia", "👨‍👩‍👧", "Família"],
        ].map(([id, ic, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className="flex-1 py-3 flex flex-col items-center gap-1"
            style={{ color: tab === id ? C.lime : C.dim }}
          >
            <span className="text-xl leading-none">{ic}</span>
            <span className="text-xs font-bold">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* --------------------------- CELEBRAÇÃO --------------------------- */

function Festa({ membro, bonus, diario, pontos, cumpridas, fechar }) {
  const cores = [C.magenta, C.tangerine, C.lime, C.sky, membro.color];
  const papelinhos = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    esq: Math.round(Math.random() * 100),
    atraso: Math.random() * 0.9,
    duracao: 1.6 + Math.random() * 1.2,
    cor: cores[i % cores.length],
    largura: 6 + Math.round(Math.random() * 5),
  }));

  return (
    <div
      onClick={fechar}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: "rgba(51,70,92,0.45)" }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {papelinhos.map((p) => (
          <span
            key={p.id}
            className="papel absolute rounded-sm"
            style={{
              left: `${p.esq}%`,
              top: "-8%",
              width: p.largura,
              height: p.largura * 1.8,
              background: p.cor,
              animationDelay: `${p.atraso}s`,
              animationDuration: `${p.duracao}s`,
            }}
          />
        ))}
      </div>

      <div
        className="anim relative rounded-3xl p-6 text-center w-full"
        style={{ background: C.card, border: `2px solid ${C.edge}`, maxWidth: 340 }}
      >
        <div className="flex justify-center mb-3">
          <span className="rounded-full overflow-hidden" style={{ border: `3px solid ${membro.color}` }}>
            <Cara av={membro.av} emoji={membro.emoji} cor={membro.color} size={96} />
          </span>
        </div>

        <div className="text-2xl" style={{ fontFamily: DISPLAY, fontWeight: 600, color: C.lilac }}>
          {diario ? "Dia cumprido!" : "Semana cumprida!"}
        </div>
        <div className="text-sm mt-1" style={{ color: C.dim }}>
          {membro.name} fez {pontos} pontos
        </div>

        <div className="flex justify-center gap-2 mt-4 flex-wrap">
          {cumpridas && cumpridas.de > 1 && (
            <span
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: C.deep, color: C.lilac, border: `1px solid ${C.edge}` }}
            >
              {cumpridas.n} de {cumpridas.de} {diario ? "dias" : "semanas"} com a meta cumprida
            </span>
          )}
          {bonus > 0 && (
            <span
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: C.lime, color: C.ink }}
            >
              +{bonus} de bónus
            </span>
          )}
        </div>

        {membro.premioMeta && (
          <div
            className="mt-4 rounded-2xl p-3 text-sm"
            style={{ background: C.deep, border: `2px solid ${C.lime}`, color: C.lilac }}
          >
            🎁 {membro.premioMeta}
          </div>
        )}

        <button
          onClick={fechar}
          className="w-full mt-5 py-3 rounded-2xl font-bold"
          style={{ background: membro.color, color: C.ink }}
        >
          Boa!
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- PLACAR ----------------------------- */

function Ranking({ ranking, periodo, setPeriodo, eventos, membros, anular, ronda, inicioRonda, modo, marcarPremioMeta, bonus }) {
  const max = Math.max(10, ...ranking.map((p) => p.pontos));
  const pódio = ranking.slice(0, 3);
  const ordemVisual = [pódio[1], pódio[0], pódio[2]].filter(Boolean);
  const alturas = { 0: 132, 1: 96, 2: 76 };
  const medalhas = ["🥇", "🥈", "🥉"];
  const nomePor = (id) => membros.find((m) => m.id === id);
  const metas = modo === "metas";
  const lista = metas ? [...ranking].sort((a, b) => a.name.localeCompare(b.name)) : ranking;

  return (
    <>
      {metas && <Metas membros={ranking} eventos={eventos} marcarPremioMeta={marcarPremioMeta} bonus={bonus} />}

      <div className="flex gap-2 flex-wrap">
        {[["ronda", ronda || "Esta ronda"], ["semana", "Esta semana"], ["mes", "Este mês"], ["sempre", "Desde o início"]].map(([id, l]) => (
          <Chip key={id} active={periodo === id} onClick={() => setPeriodo(id)}>{l}</Chip>
        ))}
      </div>

      {!metas && (
        <Panel style={{ background: C.deep }}>
          <Titulo
            nota={
              periodo === "ronda"
                ? `desde ${dataCurta(inicioRonda)}`
                : periodo === "semana"
                ? "de segunda a domingo"
                : null
            }
          >
            Pódio
          </Titulo>
          <div className="flex items-end justify-center gap-3 pt-2">
            {ordemVisual.map((p) => {
              const pos = pódio.indexOf(p);
              const h = alturas[pos];
              const escala = max > 0 ? Math.max(0.25, p.pontos / max) : 0.25;
              return (
                <div key={p.id} className="flex flex-col items-center" style={{ width: 92 }}>
                  <span className="mb-1 rounded-full overflow-hidden"><Cara av={p.av} emoji={p.emoji} cor={p.color} size={44} /></span>
                  <span className="text-xs font-bold truncate w-full text-center" style={{ color: C.lilac }}>
                    {p.name}
                  </span>
                  <div
                    className="barra w-full rounded-t-2xl mt-2 flex flex-col items-center justify-start pt-2"
                    style={{
                      height: Math.round(h * (0.55 + 0.45 * escala)),
                      background: p.color,
                      color: C.ink,
                    }}
                  >
                    <span className="text-lg">{medalhas[pos]}</span>
                    <span className="text-xl" style={{ fontFamily: DISPLAY }}>{p.pontos}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      )}

      <Panel>
        <Titulo nota="pontos no período · saldo para prémios">
          {metas ? "Totais" : "Classificação"}
        </Titulo>
        <ul className="space-y-2">
          {lista.map((p, i) => (
            <li
              key={p.id}
              className="anim flex items-center gap-3 rounded-2xl p-3"
              style={{ background: C.deep, borderLeft: `6px solid ${p.color}` }}
            >
              {!metas && (
                <span className="w-6 text-center" style={{ fontFamily: DISPLAY, color: C.dim }}>{i + 1}</span>
              )}
              <span className="rounded-full overflow-hidden shrink-0"><Cara av={p.av} emoji={p.emoji} cor={p.color} size={38} /></span>
              <div className="flex-1 min-w-0">
                <div className="font-bold truncate">{p.name}</div>
                <div className="text-xs" style={{ color: C.dim }}>{p.age} anos · saldo {p.saldo}</div>
              </div>
              <span className="text-2xl" style={{ fontFamily: DISPLAY, color: p.color }}>{p.pontos}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <Resumo
        ranking={ranking}
        eventos={eventos}
        periodo={periodo}
        inicioRonda={inicioRonda}
        ronda={ronda}
      />

      <Panel>
        <Titulo nota={eventos.length ? "toque para anular" : null}>Últimos lançamentos</Titulo>
        {eventos.length === 0 ? (
          <p className="text-sm" style={{ color: C.dim }}>
            Ainda nada registado. Vá a Pontuar e marque a primeira tarefa.
          </p>
        ) : (
          <ul className="space-y-2">
            {eventos.slice(0, 12).map((e) => {
              const m = nomePor(e.memberId);
              return (
                <li key={e.id} className="flex items-center gap-3 text-sm">
                  <span className="text-lg">{e.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="truncate">
                      <b style={{ color: m ? m.color : C.lilac }}>{m ? m.name : "—"}</b> · {e.label}
                    </div>
                    <div className="text-xs" style={{ color: C.dim }}>{quandoFoi(e.ts)}</div>
                  </div>
                  <span
                    className="font-bold"
                    style={{ color: e.points > 0 ? C.lime : e.kind === "reward" ? C.tangerine : C.magenta }}
                  >
                    {e.points > 0 ? "+" : ""}{e.points}
                  </span>
                  <button
                    onClick={() => anular(e.id)}
                    className="px-2 py-1 rounded-lg text-xs"
                    style={{ border: `1px solid ${C.edge}`, color: C.dim }}
                  >
                    Anular
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </>
  );
}

/* ----------------------------- METAS ----------------------------- */

function Metas({ membros, eventos, marcarPremioMeta, bonus }) {
  const semanas = [5, 4, 3, 2, 1];
  const dias = [6, 5, 4, 3, 2, 1];

  return (
    <Panel style={{ background: C.deep }}>
      <Titulo nota="por dia ou por semana, conforme a criança">Metas</Titulo>
      <div className="space-y-4">
        {membros.map((m) => {
          const diario = ritmoDe(m) === "dia";
          const meta = Number(m.meta) || 0;
          const atual = diario ? pontosDoDia(eventos, m.id, 0) : pontosDaSemana(eventos, m.id, 0);
          const pct = meta ? Math.min(100, Math.round((atual / meta) * 100)) : 0;
          const conseguiu = meta > 0 && atual >= meta;
          const historico = diario
            ? dias.map((n) => ({ n, p: pontosDoDia(eventos, m.id, n) }))
            : semanas.map((n) => ({ n, p: pontosDaSemana(eventos, m.id, n) }));
          const escala = Math.max(meta || 10, atual, ...historico.map((h) => h.p), 10) * 1.15;
          const cump = diario
            ? cumpridasDias(eventos, m.id, meta)
            : cumpridasSemanas(eventos, m.id, meta);
          const unidade = diario ? "dias" : "semanas";
          const entregue = eventos.some(
            (e) =>
              e.kind === "meta" &&
              e.memberId === m.id &&
              e.ts >= (diario ? inicioDiaHa(0) : inicioSemanaHa(0))
          );

          return (
            <div key={m.id} className="rounded-2xl p-3" style={{ background: C.card }}>
              <div className="flex items-center gap-4">
                <div className="relative shrink-0" style={{ width: 74, height: 74 }}>
                  <svg width="74" height="74" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="37" cy="37" r="32" fill="none" stroke={C.edge} strokeWidth="9" />
                    <circle
                      cx="37"
                      cy="37"
                      r="32"
                      fill="none"
                      stroke={conseguiu ? C.lime : m.color}
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="201"
                      strokeDashoffset={201 - (201 * pct) / 100}
                      style={{ transition: "stroke-dashoffset .5s ease" }}
                    />
                  </svg>
                  <span
                    className="absolute grid place-items-center rounded-full overflow-hidden"
                    style={{ inset: 9, background: C.deep }}
                  >
                    <Cara av={m.av} emoji={m.emoji} cor={m.color} size={56} />
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold truncate" style={{ color: C.lilac }}>{m.name}</span>
                    {meta ? (
                      <span className="text-sm" style={{ color: conseguiu ? C.lime : m.color, fontWeight: 700 }}>
                        {atual}<span style={{ color: C.steel, fontWeight: 400 }}> / {meta}</span>
                      </span>
                    ) : (
                      <span className="text-xs" style={{ color: C.steel }}>sem meta definida</span>
                    )}
                  </div>

                  {meta > 0 && (
                    <>
                      <div className="text-xs mt-1" style={{ color: conseguiu ? C.lime : C.dim }}>
                        {conseguiu
                          ? cump.de > 0
                            ? `Meta cumprida — ${cump.n + 1} de ${cump.de + 1} ${unidade}`
                            : diario
                            ? "Meta cumprida hoje"
                            : "Meta cumprida esta semana"
                          : `Faltam ${meta - atual} pontos` +
                            (cump.de > 0 ? ` · ${cump.n} de ${cump.de} ${unidade} com a meta cumprida` : "")}
                      </div>

                      <div className="relative flex items-end gap-1 mt-3" style={{ height: 34 }}>
                        <div
                          className="absolute left-0 right-0 border-t border-dashed"
                          style={{ bottom: `${(meta / escala) * 100}%`, borderColor: C.edge }}
                        />
                        {historico.map((h) => (
                          <div
                            key={h.n}
                            className="flex-1"
                            style={{
                              height: `${Math.max(3, (Math.max(0, h.p) / escala) * 100)}%`,
                              background: h.p >= meta ? m.color : C.edge,
                              borderRadius: "4px 4px 0 0",
                            }}
                          />
                        ))}
                        <div
                          className="flex-1"
                          style={{
                            height: `${Math.max(3, (Math.max(0, atual) / escala) * 100)}%`,
                            background: conseguiu ? C.lime : m.color,
                            opacity: 0.55,
                            borderRadius: "4px 4px 0 0",
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs mt-1" style={{ color: C.steel }}>
                        <span>{diario ? "há 7 dias" : "há 5 semanas"}</span>
                        <span>{diario ? "hoje" : "agora"}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {meta > 0 && (
                <>
                  {(m.premioMeta || bonus > 0) && (
                    <div
                      className="flex items-center gap-2 mt-3 rounded-2xl p-3"
                      style={{
                        background: conseguiu ? C.deep : "transparent",
                        border: `2px solid ${conseguiu ? C.lime : C.edge}`,
                        opacity: conseguiu ? 1 : 0.65,
                      }}
                    >
                      <span className="text-xl">{conseguiu ? "🎉" : "🔒"}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm truncate">
                          {m.premioMeta || (diario ? "Meta do dia" : "Meta da semana")}
                        </div>
                        <div className="text-xs" style={{ color: conseguiu ? C.lime : C.dim }}>
                          {entregue
                            ? diario ? "Já fechado hoje" : "Já fechada esta semana"
                            : conseguiu
                            ? bonus > 0
                              ? `Conquistado · bónus de ${bonus} pontos por receber`
                              : "Conquistado"
                            : bonus > 0
                            ? `Ao cumprir a meta · bónus de ${bonus} pontos`
                            : `Ao cumprir a meta ${diario ? "do dia" : "da semana"}`}
                        </div>
                      </div>
                      {conseguiu && !entregue && (
                        <button
                          onClick={() => marcarPremioMeta(m)}
                          className="px-3 py-2 rounded-full text-xs font-bold"
                          style={{ background: C.lime, color: C.ink }}
                        >
                          {diario ? "Fechar o dia" : "Fechar semana"}
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* ---------------------------- RESUMO ---------------------------- */

function maisFrequentes(lista, quantos) {
  const contagem = {};
  lista.forEach((e) => {
    contagem[e.label] = (contagem[e.label] || 0) + 1;
  });
  return Object.entries(contagem)
    .sort((a, b) => b[1] - a[1])
    .slice(0, quantos)
    .map(([label, n]) => `${label} ${n}x`)
    .join(", ");
}

function Resumo({ ranking, eventos, periodo, inicioRonda, ronda }) {
  const [aberto, setAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [sobre, setSobre] = useState("familia");

  const texto = useMemo(() => {
    const desde = periodStart(periodo, inicioRonda);
    const doPeriodo = eventos.filter((e) => e.ts >= desde);
    const etiqueta =
      periodo === "ronda"
        ? `${ronda || "Ronda em curso"}, de ${dataCurta(inicioRonda)} a ${dataCurta(Date.now())}`
        : periodo === "semana"
        ? `Semana de ${dataCurta(startOfWeek())} a ${dataCurta(Date.now())}`
        : periodo === "mes"
        ? `Mês de ${dataCurta(startOfMonth())} a ${dataCurta(Date.now())}`
        : `Desde o início até ${dataCurta(Date.now())}`;

    const alvo = sobre === "familia" ? ranking : ranking.filter((p) => p.id === sobre);
    const cabecalho = sobre === "familia"
      ? "Pontos em Família — resumo"
      : `Pontos em Família — resumo de ${alvo[0] ? alvo[0].name : ""}`;
    const linhas = [cabecalho, etiqueta, ""];

    alvo.forEach((p) => {
      const meus = doPeriodo.filter((e) => e.memberId === p.id);
      const tarefas = meus.filter((e) => e.kind === "task");
      const penal = meus.filter((e) => e.kind === "penalty");
      const premios = meus.filter((e) => e.kind === "reward");
      const perdidos = penal.reduce((s, e) => s + e.points, 0);

      linhas.push(`${p.name} (${p.age} anos) — ${p.pontos} pontos`);
      if (p.meta) {
        const diario = ritmoDe(p) === "dia";
        const agora = diario ? pontosDoDia(eventos, p.id, 0) : pontosDaSemana(eventos, p.id, 0);
        const cump = diario
          ? cumpridasDias(eventos, p.id, p.meta)
          : cumpridasSemanas(eventos, p.id, p.meta);
        linhas.push(
          `  Meta ${diario ? "diária" : "semanal"}: ${p.meta} · ${diario ? "hoje" : "esta semana"} ${agora}` +
            (cump.de > 0
              ? ` · meta cumprida em ${cump.n} de ${cump.de} ${diario ? "dias" : "semanas"}`
              : "")
        );
      }
      linhas.push(
        `  Tarefas cumpridas: ${tarefas.length}` +
          (tarefas.length ? ` (${maisFrequentes(tarefas, 3)})` : "")
      );
      linhas.push(
        `  Penalizações: ${penal.length} (${perdidos} pontos)` +
          (penal.length ? ` (${maisFrequentes(penal, 3)})` : "")
      );
      if (premios.length) linhas.push(`  Prémios trocados: ${premios.length}`);
      linhas.push("");
    });

    if (!doPeriodo.length) linhas.push("Sem lançamentos neste período.");
    linhas.push("", "—", "Ricardina Correia · Psicologia Pediátrica");
    return linhas.join("\n").trim();
  }, [ranking, eventos, periodo, inicioRonda, ronda, sobre]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (e) {
      setAberto(true);
    }
  };

  const partilhar = async () => {
    try {
      await navigator.share({ text: texto });
    } catch (e) {
      copiar();
    }
  };

  const podePartilhar = typeof navigator !== "undefined" && !!navigator.share;

  return (
    <Panel>
      <Titulo nota="com base no período escolhido">Resumo</Titulo>
      <p className="text-sm mb-3" style={{ color: C.dim }}>
        Junta o que correu bem e o que se repetiu, em texto. O resumo não sai daqui sozinho — se
        acharem útil, podem enviá-lo à psicóloga que acompanha o caso.
      </p>

      <div className="flex gap-2 flex-wrap mb-3">
        <button
          onClick={() => setSobre("familia")}
          className="px-3 py-2 rounded-full text-xs font-bold"
          style={{
            background: sobre === "familia" ? C.lilac : "transparent",
            color: sobre === "familia" ? C.ink : C.dim,
            border: `1px solid ${sobre === "familia" ? C.lilac : C.edge}`,
          }}
        >
          Família toda
        </button>
        {ranking.map((p) => (
          <button
            key={p.id}
            onClick={() => setSobre(p.id)}
            className="px-3 py-2 rounded-full text-xs font-bold"
            style={{
              background: sobre === p.id ? p.color : "transparent",
              color: sobre === p.id ? C.ink : C.dim,
              border: `1px solid ${sobre === p.id ? p.color : C.edge}`,
            }}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-3">
        <button
          onClick={podePartilhar ? partilhar : copiar}
          className="flex-1 py-3 rounded-2xl font-bold"
          style={{ background: C.sky, color: C.ink }}
        >
          {copiado ? "Copiado" : podePartilhar ? "Enviar resumo" : "Copiar resumo"}
        </button>
        <button
          onClick={() => setAberto(!aberto)}
          className="px-4 py-3 rounded-2xl font-bold"
          style={{ border: `2px solid ${C.edge}`, color: C.dim }}
        >
          {aberto ? "Fechar" : "Ver"}
        </button>
      </div>

      {aberto && (
        <textarea
          readOnly
          value={texto}
          onFocus={(e) => e.target.select()}
          rows={Math.min(20, texto.split("\n").length + 1)}
          className="w-full p-3 rounded-2xl text-xs"
          style={{
            background: C.deep,
            border: `2px solid ${C.edge}`,
            color: C.lilac,
            fontFamily: "ui-monospace, Menlo, Consolas, monospace",
            whiteSpace: "pre",
          }}
        />
      )}
    </Panel>
  );
}

/* ---------------------------- PONTUAR ---------------------------- */

function Pontuar({ data, lancar, saldos }) {
  const [quem, setQuem] = useState(data.members[0]?.id);
  const [modo, setModo] = useState("task");
  const [todas, setTodas] = useState(false);

  const membro = data.members.find((m) => m.id === quem) || data.members[0];
  if (!membro) return null;

  const paraEste = (it) => !it.arquivado && (!it.so || it.so.length === 0 || it.so.includes(membro.id));

  const lista =
    modo === "task"
      ? data.catalog.tasks.filter(
          (t) => paraEste(t) && (todas || (membro.age >= t.min && membro.age <= t.max))
        )
      : data.catalog.penalties.filter(paraEste);

  return (
    <>
      <Panel>
        <Titulo>Para quem?</Titulo>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {data.members.map((m) => (
            <button
              key={m.id}
              onClick={() => setQuem(m.id)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl shrink-0"
              style={{
                background: quem === m.id ? m.color : "transparent",
                color: quem === m.id ? C.ink : C.dim,
                border: `2px solid ${quem === m.id ? m.color : C.edge}`,
                minWidth: 76,
              }}
            >
              <span className="rounded-full overflow-hidden shrink-0"><Cara av={m.av} emoji={m.emoji} cor={m.color} size={38} /></span>
              <span className="text-xs font-bold">{m.name}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 text-sm" style={{ color: C.dim }}>
          Saldo de {membro.name}: <b style={{ color: membro.color }}>{saldos[membro.id] || 0}</b> pontos
        </div>
      </Panel>

      <div className="flex gap-2">
        <Chip active={modo === "task"} onClick={() => setModo("task")} color={C.lime}>Ganhar pontos</Chip>
        <Chip active={modo === "penalty"} onClick={() => setModo("penalty")} color={C.magenta}>Perder pontos</Chip>
      </div>

      {modo === "task" && (
        <label className="flex items-center gap-2 text-sm" style={{ color: C.dim }}>
          <input type="checkbox" checked={todas} onChange={(e) => setTodas(e.target.checked)} />
          Mostrar também as tarefas fora da idade de {membro.name}
        </label>
      )}

      <Panel>
        <Titulo nota={`${membro.age} anos`}>
          {modo === "task" ? "Tarefas" : "O que não correu bem"}
        </Titulo>
        {modo === "task" && !todas && lista.length > sugestaoTarefas(membro.age).max + 2 && (
          <p className="text-xs mb-3 rounded-xl px-3 py-2" style={{ background: "#FDF0E3", color: C.tangerine }}>
            São {lista.length} tarefas à vista. Para {membro.age} anos costumam chegar{" "}
            {sugestaoTarefas(membro.age).min} a {sugestaoTarefas(membro.age).max} — em Família podem
            pôr as restantes em pausa e retomá-las depois.
          </p>
        )}
        <ul className="space-y-2">
          {lista.map((it) => (
            <li key={it.id}>
              <button
                onClick={() => lancar(membro, it, modo)}
                className="w-full flex items-center gap-3 rounded-2xl p-3 text-left"
                style={{ background: C.deep, border: `2px solid ${C.edge}` }}
              >
                <span className="text-2xl">{it.emoji}</span>
                <span className="flex-1 text-sm">{it.label}</span>
                <span
                  className="px-3 py-1 rounded-full font-bold"
                  style={{
                    background: modo === "task" ? C.lime : C.magenta,
                    color: modo === "task" ? C.ink : "#fff",
                    fontFamily: DISPLAY,
                  }}
                >
                  {modo === "task" ? "+" : "−"}{it.points}
                </span>
              </button>
            </li>
          ))}
          {lista.length === 0 && (
            <p className="text-sm" style={{ color: C.dim }}>
              Nenhuma tarefa disponível para {membro.name}. Ative a caixa acima ou crie uma nova em Família.
            </p>
          )}
        </ul>
      </Panel>
    </>
  );
}

/* ---------------------------- PRÉMIOS ---------------------------- */

function Premios({ data, saldos, lancar }) {
  const [quem, setQuem] = useState(data.members[0]?.id);
  const membro = data.members.find((m) => m.id === quem) || data.members[0];
  if (!membro) return null;
  const saldo = saldos[membro.id] || 0;
  const meta = Number(membro.meta) || 0;

  return (
    <>
      <Panel>
        <Titulo>Trocar pontos</Titulo>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {data.members.map((m) => (
            <button
              key={m.id}
              onClick={() => setQuem(m.id)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl shrink-0"
              style={{
                background: quem === m.id ? m.color : "transparent",
                color: quem === m.id ? C.ink : C.dim,
                border: `2px solid ${quem === m.id ? m.color : C.edge}`,
                minWidth: 76,
              }}
            >
              <span className="rounded-full overflow-hidden shrink-0"><Cara av={m.av} emoji={m.emoji} cor={m.color} size={38} /></span>
              <span className="text-xs font-bold">{m.name}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl p-4 text-center" style={{ background: C.deep }}>
          <div className="text-xs uppercase tracking-widest" style={{ color: C.dim }}>Saldo disponível</div>
          <div className="text-5xl" style={{ fontFamily: DISPLAY, color: membro.color }}>{saldo}</div>
        </div>
        <p className="text-xs mt-3" style={{ color: C.dim }}>
          Trocar um prémio gasta saldo, mas não faz perder lugar no placar da semana.
        </p>
      </Panel>

      <Panel>
        <Titulo nota={meta ? `estimativa com base na meta de ${meta} por semana` : null}>Loja de prémios</Titulo>
        <ul className="space-y-2">
          {data.catalog.rewards
            .filter((r) => !r.arquivado && (!r.so || r.so.length === 0 || r.so.includes(membro.id)))
            .map((r) => {
            const podeMesmo = saldo >= r.points;
            const estimativa = semanasParaPoupar(r.points - saldo, meta);
            return (
              <li key={r.id}>
                <div
                  className="flex items-center gap-3 rounded-2xl p-3"
                  style={{ background: C.deep, border: `2px solid ${C.edge}`, opacity: podeMesmo ? 1 : 0.5 }}
                >
                  <span className="text-2xl">{r.emoji}</span>
                  <div className="flex-1">
                    <div className="text-sm">{r.label}</div>
                    <div className="text-xs" style={{ color: C.dim }}>
                      {podeMesmo
                        ? "Disponível"
                        : `Faltam ${r.points - saldo} pontos` + (estimativa ? ` · ${estimativa}` : "")}
                    </div>
                  </div>
                  <button
                    disabled={!podeMesmo}
                    onClick={() => lancar(membro, r, "reward")}
                    className="px-3 py-2 rounded-full font-bold text-sm"
                    style={{
                      background: podeMesmo ? C.tangerine : "transparent",
                      color: podeMesmo ? C.ink : C.dim,
                      border: `2px solid ${podeMesmo ? C.tangerine : C.edge}`,
                    }}
                  >
                    Trocar {r.points}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>
    </>
  );
}

/* ---------------------------- FAMÍLIA ---------------------------- */

function Familia({
  data, guardar, saldos, codigo, ligarCodigo, desligarCodigo,
  puxar, ultimaSinc, semArmazenamento, fecharRonda,
}) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState(7);
  const [av, setAv] = useState(avatarAoAcaso());
  const [icone, setIcone] = useState(null);
  const cor = proximaCor(data.members);
  const [editandoAvatar, setEditandoAvatar] = useState(null);
  const [secao, setSecao] = useState("tasks");

  const juntar = () => {
    const n = nome.trim();
    if (!n) return;
    const novo = {
      id: uid(),
      name: n,
      age: Number(idade),
      av,
      emoji: icone,
      meta: metaBase(Number(idade) < IDADE_SEMANAL ? "dia" : "semana"),
      color: cor,
    };
    const membros = [...data.members, novo];
    guardar({ ...data, members: membros });
    setNome("");
    setAv(avatarAoAcaso());
  };

  const mudarFigura = (id, campos) =>
    guardar({
      ...data,
      members: data.members.map((m) => (m.id === id ? { ...m, ...campos } : m)),
    });

  const remover = (id) => {
    const limparSo = (arr) =>
      arr.map((i) => (i.so && i.so.includes(id) ? { ...i, so: i.so.filter((x) => x !== id) } : i));
    guardar({
      ...data,
      members: data.members.filter((m) => m.id !== id),
      events: data.events.filter((e) => e.memberId !== id),
      catalog: {
        tasks: limparSo(data.catalog.tasks),
        penalties: limparSo(data.catalog.penalties),
        rewards: limparSo(data.catalog.rewards),
      },
    });
  };

  const mudarIdade = (id, v) =>
    guardar({
      ...data,
      members: data.members.map((m) => {
        if (m.id !== id) return m;
        const novo = { ...m, age: Number(v) };
        const antes = ritmoDe(m);
        const depois = ritmoDe(novo);
        // só reajusta a meta se ainda estiver no valor de partida
        if (antes !== depois && Number(m.meta) === metaBase(antes)) novo.meta = metaBase(depois);
        return novo;
      }),
    });

  const mudarMeta = (id, v) =>
    guardar({
      ...data,
      members: data.members.map((m) =>
        m.id === id ? { ...m, meta: Math.max(0, Number(v) || 0) } : m
      ),
    });

  const mudarRitmo = (id, ritmo) =>
    guardar({
      ...data,
      members: data.members.map((m) =>
        m.id === id
          ? { ...m, ritmo, meta: metaBase(ritmo) }
          : m
      ),
    });

  const mudarPremioMeta = (id, v) =>
    guardar({
      ...data,
      members: data.members.map((m) => (m.id === id ? { ...m, premioMeta: v } : m)),
    });

  const modo = data.modo || "metas";

  return (
    <>
      <Panel>
        <Titulo>Juntar alguém</Titulo>
        <div className="space-y-3">
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome"
            className="w-full px-4 py-3 rounded-2xl"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }}
          />
          <div className="flex items-center gap-3">
            <label className="text-sm" style={{ color: C.dim }}>Idade</label>
            <select
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
              className="px-3 py-2 rounded-xl"
              style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }}
            >
              {Array.from({ length: 13 }, (_, i) => i + 5).map((a) => (
                <option key={a} value={a}>{a} anos</option>
              ))}
            </select>
          </div>
          <EscolhaFigura
            av={av}
            emoji={icone}
            onAv={(novo) => { setAv(novo); setIcone(null); }}
            onEmoji={(ic) => { setIcone(ic); setAv(null); }}
            cor={cor}
          />
          <button
            onClick={juntar}
            className="w-full py-3 rounded-2xl font-bold"
            style={{ background: C.lime, color: C.ink }}
          >
            Juntar ao placar
          </button>
        </div>
      </Panel>

      {data.members.length > 0 && (
        <Panel>
          <Titulo nota="a idade filtra as tarefas">No placar</Titulo>
          <ul className="space-y-2">
            {data.members.map((m) => (
              <li
                key={m.id}
                className="rounded-2xl p-3"
                style={{ background: C.deep, borderLeft: `6px solid ${m.color}` }}
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full overflow-hidden shrink-0"><Cara av={m.av} emoji={m.emoji} cor={m.color} size={38} /></span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate">{m.name}</div>
                    <div className="text-xs" style={{ color: C.dim }}>{m.age} anos · saldo {saldos[m.id] || 0}</div>
                  </div>
                </div>
                {(() => {
                  const quantas = tarefasDe(data.catalog, m);
                  const { min, max } = sugestaoTarefas(m.age);
                  const demais = quantas > max + 2;
                  return (
                    <div
                      className="text-xs mt-2 rounded-xl px-3 py-2"
                      style={{
                        background: demais ? "#FDF0E3" : C.deep,
                        border: `1px solid ${demais ? C.tangerine : C.edge}`,
                        color: demais ? C.tangerine : C.dim,
                      }}
                    >
                      {m.name} vê <b>{quantas} tarefas</b> · para {m.age} anos costumam chegar {min} a {max}
                      {demais && " — ponham em pausa as que não são prioridade agora"}
                    </div>
                  );
                })()}
                <div className="flex items-center gap-2 flex-wrap mt-2">
                  <select
                    value={m.age}
                    onChange={(e) => mudarIdade(m.id, e.target.value)}
                    className="px-2 py-1 rounded-lg text-sm"
                    aria-label="Idade"
                    style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                  >
                    {Array.from({ length: 13 }, (_, i) => i + 5).map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => setEditandoAvatar(editandoAvatar === m.id ? null : m.id)}
                    className="px-2 py-1 rounded-lg text-xs"
                    style={{ border: `1px solid ${C.edge}`, color: C.dim }}
                  >
                    Avatar
                  </button>
                  <button
                    onClick={() => remover(m.id)}
                    className="px-2 py-1 rounded-lg text-xs"
                    style={{ border: `1px solid ${C.edge}`, color: C.dim }}
                  >
                    Remover
                  </button>
                </div>
                {editandoAvatar === m.id && (
                  <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${C.edge}` }}>
                    <EscolhaFigura
                      av={m.av}
                      emoji={m.emoji}
                      onAv={(novo) => mudarFigura(m.id, { av: novo, emoji: null })}
                      onEmoji={(ic) => mudarFigura(m.id, { emoji: ic, av: null })}
                      cor={m.color}
                    />
                    <button
                      onClick={() => setEditandoAvatar(null)}
                      className="w-full py-2 rounded-xl text-sm font-bold"
                      style={{ border: `2px solid ${C.edge}`, color: C.dim }}
                    >
                      Concluído
                    </button>
                  </div>
                )}
                {modo === "metas" && (
                  <div className="flex items-center gap-2 mt-2 text-xs flex-wrap" style={{ color: C.dim }}>
                    <span>conta os pontos</span>
                    {[["semana", "por semana"], ["dia", "por dia"]].map(([id, l]) => {
                      const ativo = ritmoDe(m) === id;
                      return (
                        <button
                          key={id}
                          onClick={() => mudarRitmo(m.id, id)}
                          className="px-2 py-1 rounded-full font-bold"
                          style={{
                            background: ativo ? m.color : "transparent",
                            color: ativo ? C.ink : C.dim,
                            border: `1px solid ${ativo ? m.color : C.edge}`,
                          }}
                        >
                          {l}
                        </button>
                      );
                    })}
                  </div>
                )}
                {modo === "metas" && (
                  <div className="flex items-center gap-2 mt-2 text-xs flex-wrap" style={{ color: C.dim }}>
                    <span>{ritmoDe(m) === "dia" ? "meta diária" : "meta semanal"}</span>
                    <input
                      type="number"
                      value={m.meta || ""}
                      placeholder="—"
                      onChange={(e) => mudarMeta(m.id, e.target.value)}
                      className="w-20 px-2 py-1 rounded-lg text-center"
                      style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                    />
                    <span>pontos</span>
                    <button
                      onClick={() => mudarMeta(m.id, ritmoDe(m) === "dia" ? sugerirMetaDia(data.events, m.id) : sugerirMeta(data.events, m.id))}
                      className="px-2 py-1 rounded-lg font-bold"
                      style={{ border: `1px solid ${C.sky}`, color: C.sky }}
                    >
                      Sugerir
                    </button>
                  </div>
                )}
                {modo === "metas" && (
                  <div className="flex items-center gap-2 mt-2 text-xs flex-wrap" style={{ color: C.dim }}>
                    <span className="shrink-0">prémio da meta</span>
                    <input
                      value={m.premioMeta || ""}
                      placeholder="Ex.: escolher o filme de sábado"
                      onChange={(e) => mudarPremioMeta(m.id, e.target.value)}
                      className="flex-1 min-w-0 px-2 py-1 rounded-lg"
                      style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
          {modo === "metas" && (
            <div
              className="flex items-center gap-2 mt-3 pt-3 text-xs flex-wrap"
              style={{ borderTop: `1px solid ${C.edge}`, color: C.dim }}
            >
              <span>bónus ao cumprir a meta</span>
              <input
                type="number"
                value={data.bonusMeta ?? 20}
                onChange={(e) => guardar({ ...data, bonusMeta: Math.max(0, Number(e.target.value) || 0) })}
                className="w-20 px-2 py-1 rounded-lg text-center"
                style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
              />
              <span>pontos, iguais para todos. Zero desliga o bónus.</span>
            </div>
          )}
          {modo === "metas" && (
            <p className="text-xs mt-3" style={{ color: C.dim }}>
              Até aos 7 anos os pontos contam-se por dia; a partir dos 8, por semana. Podem mudar
              este ritmo a qualquer momento, e a escolha que fizerem manda sobre a idade. A sugestão
              usa a média dos últimos dias ou das últimas semanas, conforme o caso, e acrescenta
              cerca de 10%.
            </p>
          )}
        </Panel>
      )}

      <Panel>
        <Titulo>Como se joga</Titulo>
        <div className="space-y-2">
          <button
            onClick={() => guardar({ ...data, modo: "metas" })}
            className="w-full text-left p-3 rounded-2xl"
            style={{
              background: modo === "metas" ? C.card : C.deep,
              border: `2px solid ${modo === "metas" ? C.lime : C.edge}`,
            }}
          >
            <div className="font-bold" style={{ color: modo === "metas" ? C.lime : C.lilac }}>
              Cada um contra a sua meta
            </div>
            <div className="text-xs mt-1" style={{ color: C.dim }}>
              Sem pódio. Cada criança tem um objetivo semanal próprio e compara-se com as suas
              próprias semanas anteriores.
            </div>
          </button>
          <button
            onClick={() => guardar({ ...data, modo: "ranking" })}
            className="w-full text-left p-3 rounded-2xl"
            style={{
              background: modo === "ranking" ? C.card : C.deep,
              border: `2px solid ${modo === "ranking" ? C.magenta : C.edge}`,
            }}
          >
            <div className="font-bold" style={{ color: modo === "ranking" ? C.magenta : C.lilac }}>
              Uns contra os outros
            </div>
            <div className="text-xs mt-1" style={{ color: C.dim }}>
              Pódio e classificação. Funciona melhor com idades próximas e listas de tarefas iguais.
            </div>
          </button>
        </div>
      </Panel>

      <div className="flex gap-2">
        <Chip active={secao === "tasks"} onClick={() => setSecao("tasks")} color={C.lime}>Tarefas</Chip>
        <Chip active={secao === "penalties"} onClick={() => setSecao("penalties")} color={C.magenta}>Penalizações</Chip>
        <Chip active={secao === "rewards"} onClick={() => setSecao("rewards")} color={C.tangerine}>Prémios</Chip>
      </div>

      <Editor data={data} guardar={guardar} secao={secao} />

      <FecharRonda data={data} fecharRonda={fecharRonda} />

      {(data.rounds || []).length > 0 && (
        <Panel>
          <Titulo nota="rondas já fechadas">Quadro de honra</Titulo>
          <ul className="space-y-3">
            {data.rounds.map((r) => {
              const campeao = r.resultados && r.resultados[0];
              return (
                <li key={r.id} className="rounded-2xl p-3" style={{ background: C.deep }}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{r.nome}</span>
                    <span className="text-xs" style={{ color: C.dim }}>
                      {dataCurta(r.inicio)} – {dataCurta(r.fim)}
                    </span>
                  </div>
                  {campeao && (
                    <div className="flex items-center gap-2 mt-2 text-sm">
                      <span className="text-xl">🥇</span>
                      <span className="rounded-full overflow-hidden"><Cara av={campeao.av} emoji={campeao.emoji} cor={campeao.color} size={28} /></span>
                      <b style={{ color: campeao.color }}>{campeao.name}</b>
                      <span style={{ color: C.dim }}>{campeao.pontos} pontos</span>
                    </div>
                  )}
                  {r.resultados && r.resultados.length > 1 && (
                    <div className="text-xs mt-1" style={{ color: C.dim }}>
                      {r.resultados.slice(1).map((p) => `${p.name} ${p.pontos}`).join(" · ")}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      <Sincronizacao
        codigo={codigo}
        ligarCodigo={ligarCodigo}
        desligarCodigo={desligarCodigo}
        puxar={puxar}
        ultimaSinc={ultimaSinc}
        semArmazenamento={semArmazenamento}
        temDados={data.members.length > 0}
      />
    </>
  );
}

/* ------------------------- fechar uma ronda ------------------------- */

function FecharRonda({ data, fecharRonda }) {
  const [nome, setNome] = useState("");
  const [zerarSaldos, setZerarSaldos] = useState(false);
  const [confirmar, setConfirmar] = useState(false);

  return (
    <Panel>
      <Titulo nota={`em curso desde ${dataCurta(data.roundStart)}`}>Fechar a ronda</Titulo>
      <p className="text-sm mb-3" style={{ color: C.dim }}>
        Guarda o pódio atual no quadro de honra e põe o placar a zero. Ninguém perde o histórico.
      </p>
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder={data.roundName || "Nome desta ronda"}
        className="w-full px-4 py-3 rounded-2xl mb-3"
        style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }}
      />
      <label className="flex items-start gap-2 text-sm mb-4" style={{ color: C.dim }}>
        <input
          type="checkbox"
          checked={zerarSaldos}
          onChange={(e) => setZerarSaldos(e.target.checked)}
          className="mt-1"
        />
        <span>
          Repor também a zero os saldos dos prémios. Sem esta opção, os pontos já poupados continuam a
          poder ser trocados na ronda seguinte.
        </span>
      </label>
      {!confirmar ? (
        <button
          onClick={() => setConfirmar(true)}
          className="w-full py-3 rounded-2xl font-bold"
          style={{ background: C.tangerine, color: C.ink }}
        >
          Fechar ronda e recomeçar
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => { fecharRonda(nome, zerarSaldos); setNome(""); setConfirmar(false); setZerarSaldos(false); }}
            className="flex-1 py-3 rounded-2xl font-bold"
            style={{ background: C.tangerine, color: C.ink }}
          >
            Confirmar
          </button>
          <button
            onClick={() => setConfirmar(false)}
            className="px-4 py-3 rounded-2xl font-bold"
            style={{ border: `2px solid ${C.edge}`, color: C.dim }}
          >
            Voltar atrás
          </button>
        </div>
      )}
    </Panel>
  );
}

/* -------------------------- sincronização -------------------------- */

function Sincronizacao({ codigo, ligarCodigo, desligarCodigo, puxar, ultimaSinc, semArmazenamento, temDados }) {
  const [valor, setValor] = useState("");
  const [aPuxar, setAPuxar] = useState(false);

  if (semArmazenamento) {
    return (
      <Panel>
        <Titulo>Guardar o placar</Titulo>
        <p className="text-sm" style={{ color: C.dim }}>
          Esta janela não tem armazenamento disponível, por isso os pontos ficam só nesta sessão.
          Abra a app pelo link publicado para os pontos ficarem guardados.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <Titulo nota={ultimaSinc ? `atualizado ${quandoFoi(ultimaSinc)}` : null}>
        Partilhar entre pais
      </Titulo>

      {codigo ? (
        <>
          <div className="rounded-2xl p-4 mb-3 text-center" style={{ background: C.deep }}>
            <div className="text-xs uppercase tracking-widest" style={{ color: C.dim }}>Código da família</div>
            <div className="text-2xl" style={{ fontFamily: DISPLAY, color: C.sky }}>{codigo}</div>
          </div>
          <p className="text-sm mb-3" style={{ color: C.dim }}>
            Quem abrir a app e escrever este código passa a ver e a atualizar o mesmo placar.
            A app procura novidades sempre que a abrirem.
          </p>
          <div className="flex gap-2">
            <button
              onClick={async () => { setAPuxar(true); await puxar(); setAPuxar(false); }}
              className="flex-1 py-3 rounded-2xl font-bold"
              style={{ background: C.sky, color: C.ink }}
            >
              {aPuxar ? "A atualizar…" : "Atualizar agora"}
            </button>
            <button
              onClick={desligarCodigo}
              className="px-4 py-3 rounded-2xl font-bold"
              style={{ border: `2px solid ${C.edge}`, color: C.dim }}
            >
              Desligar
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm mb-3" style={{ color: C.dim }}>
            Escreva aqui o código que receberam da psicóloga e o mesmo no telemóvel do outro adulto.
            É esse código que liga os dois placares. Quem o souber vê e altera os pontos, por isso
            guardem-no como guardam uma palavra-passe.
          </p>
          <input
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="codigo que recebeu"
            className="w-full px-4 py-3 rounded-2xl mb-3"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }}
          />
          <button
            onClick={() => { if (limparCodigo(valor)) { ligarCodigo(valor.trim(), false); setValor(""); } }}
            className="w-full py-3 rounded-2xl font-bold mb-2"
            style={{ background: C.sky, color: C.ink }}
          >
            Ligar a este código
          </button>
          {temDados && (
            <button
              onClick={() => { if (limparCodigo(valor)) { ligarCodigo(valor.trim(), true); setValor(""); } }}
              className="w-full py-3 rounded-2xl font-bold"
              style={{ border: `2px solid ${C.edge}`, color: C.dim }}
            >
              Ligar e enviar o placar deste telemóvel
            </button>
          )}
          <p className="text-xs mt-3" style={{ color: C.dim }}>
            O primeiro botão traz o placar que já existir nesse código. O segundo publica o placar
            deste telemóvel e substitui o que lá estiver.
          </p>
          <button
            onClick={() => setValor(gerarCodigo())}
            className="w-full mt-3 py-2 rounded-xl text-xs"
            style={{ border: `1px solid ${C.edge}`, color: C.steel }}
          >
            Gerar um código novo — uso da psicóloga
          </button>
        </>
      )}
    </Panel>
  );
}

function Editor({ data, guardar, secao }) {
  const [label, setLabel] = useState("");
  const [pontos, setPontos] = useState(10);
  const [emoji, setEmoji] = useState("⭐");
  const [min, setMin] = useState(6);
  const [max, setMax] = useState(14);

  const lista = data.catalog[secao];
  const ativos = lista.filter((i) => !i.arquivado);
  const emPausa = lista.filter((i) => i.arquivado);
  const membros = data.members;
  const titulos = {
    tasks: "Tarefas que somam",
    penalties: "O que faz perder pontos",
    rewards: "O que se pode trocar",
  };

  const adicionar = () => {
    const l = label.trim();
    if (!l) return;
    const novo = { id: uid(), emoji: emoji || "⭐", label: l, points: Math.abs(Number(pontos)) || 5 };
    if (secao === "tasks") {
      novo.min = Number(min);
      novo.max = Number(max);
    }
    guardar({ ...data, catalog: { ...data.catalog, [secao]: [...lista, novo] } });
    setLabel("");
  };

  const apagar = (id) =>
    guardar({ ...data, catalog: { ...data.catalog, [secao]: lista.filter((i) => i.id !== id) } });

  const mudarCampo = (id, campo, valor) =>
    guardar({
      ...data,
      catalog: {
        ...data.catalog,
        [secao]: lista.map((i) => (i.id === id ? { ...i, [campo]: valor } : i)),
      },
    });

  const mudarPontos = (id, v) => mudarCampo(id, "points", Math.abs(Number(v)) || 0);

  const alternarQuem = (i, mid) => {
    const atual = i.so || [];
    mudarCampo(i.id, "so", atual.includes(mid) ? atual.filter((x) => x !== mid) : [...atual, mid]);
  };

  return (
    <Panel>
      <Titulo nota={secao === "tasks" ? "idades" : null}>{titulos[secao]}</Titulo>

      <ul className="space-y-2 mb-4">
        {ativos.map((i) => (
          <li key={i.id} className="rounded-2xl p-2" style={{ background: C.deep }}>
            <div className="flex items-center gap-2">
              <input
                value={i.emoji}
                onChange={(e) => mudarCampo(i.id, "emoji", e.target.value.slice(0, 2))}
                className="w-10 shrink-0 px-1 py-1 rounded-lg text-center text-lg"
                style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
              />
              <input
                value={i.label}
                onChange={(e) => mudarCampo(i.id, "label", e.target.value)}
                className="flex-1 min-w-0 px-2 py-1 rounded-lg text-sm"
                style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap mt-1">
              <span className="text-xs" style={{ color: C.dim }}>pontos</span>
              <input
                type="number"
                value={i.points}
                onChange={(e) => mudarPontos(i.id, e.target.value)}
                className="w-16 px-2 py-1 rounded-lg text-sm text-center"
                style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
              />
              <button
                onClick={() => mudarCampo(i.id, "arquivado", true)}
                className="px-2 py-1 rounded-lg text-xs"
                style={{ border: `1px solid ${C.edge}`, color: C.dim }}
              >
                Pausa
              </button>
            </div>
            {secao === "tasks" && (
              <div className="flex items-center gap-2 mt-1 flex-wrap text-xs" style={{ color: C.dim }}>
                <span>idades</span>
                <input
                  type="number"
                  value={i.min}
                  onChange={(e) => mudarCampo(i.id, "min", Number(e.target.value) || 0)}
                  className="w-12 px-1 py-1 rounded-lg text-center"
                  style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                />
                <span>a</span>
                <input
                  type="number"
                  value={i.max}
                  onChange={(e) => mudarCampo(i.id, "max", Number(e.target.value) || 0)}
                  className="w-12 px-1 py-1 rounded-lg text-center"
                  style={{ background: C.card, border: `1px solid ${C.edge}`, color: C.lilac }}
                />
              </div>
            )}
            {membros.length > 1 && (
              <div className="flex items-center gap-1 flex-wrap mt-1">
                <button
                  onClick={() => mudarCampo(i.id, "so", [])}
                  className="px-2 py-1 rounded-full text-xs font-bold"
                  style={{
                    background: !i.so || i.so.length === 0 ? C.lilac : "transparent",
                    color: !i.so || i.so.length === 0 ? C.ink : C.dim,
                    border: `1px solid ${!i.so || i.so.length === 0 ? C.lilac : C.edge}`,
                  }}
                >
                  Todos
                </button>
                {membros.map((m) => {
                  const escolhido = (i.so || []).includes(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => alternarQuem(i, m.id)}
                      className="px-2 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: escolhido ? m.color : "transparent",
                        color: escolhido ? C.ink : C.dim,
                        border: `1px solid ${escolhido ? m.color : C.edge}`,
                      }}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>
            )}
          </li>
        ))}
      </ul>

      {emPausa.length > 0 && (
        <div className="mb-4">
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: C.dim }}>
            Em pausa · {emPausa.length}
          </div>
          <ul className="space-y-2">
            {emPausa.map((i) => (
              <li
                key={i.id}
                className="flex items-center gap-2 rounded-2xl p-2"
                style={{ background: C.deep, opacity: 0.6 }}
              >
                <span className="text-lg">{i.emoji}</span>
                <span className="flex-1 min-w-0 text-sm truncate">{i.label}</span>
                <span className="text-xs" style={{ color: C.dim }}>{i.points}</span>
                <button
                  onClick={() => mudarCampo(i.id, "arquivado", false)}
                  className="px-2 py-1 rounded-lg text-xs font-bold"
                  style={{ border: `1px solid ${C.lime}`, color: C.lime }}
                >
                  Retomar
                </button>
                <button
                  onClick={() => apagar(i.id)}
                  className="px-2 py-1 rounded-lg text-xs"
                  style={{ border: `1px solid ${C.edge}`, color: C.dim }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-2 rounded-2xl p-3" style={{ background: C.deep }}>
        <div className="flex gap-2">
          <input
            value={emoji}
            onChange={(e) => setEmoji(e.target.value.slice(0, 2))}
            className="w-14 px-2 py-3 rounded-xl text-center"
            style={{ background: C.card, border: `2px solid ${C.edge}`, color: C.lilac }}
          />
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder={secao === "penalties" ? "Ex.: interromper os adultos" : "Ex.: regar as plantas"}
            className="flex-1 px-3 py-3 rounded-xl"
            style={{ background: C.card, border: `2px solid ${C.edge}`, color: C.lilac }}
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <label className="text-sm" style={{ color: C.dim }}>Pontos</label>
          <input
            type="number"
            value={pontos}
            onChange={(e) => setPontos(e.target.value)}
            className="w-20 px-2 py-2 rounded-xl text-center"
            style={{ background: C.card, border: `2px solid ${C.edge}`, color: C.lilac }}
          />
          {secao === "tasks" && (
            <>
              <label className="text-sm" style={{ color: C.dim }}>Idades</label>
              <input
                type="number"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                className="w-16 px-2 py-2 rounded-xl text-center"
                style={{ background: C.card, border: `2px solid ${C.edge}`, color: C.lilac }}
              />
              <span style={{ color: C.dim }}>a</span>
              <input
                type="number"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                className="w-16 px-2 py-2 rounded-xl text-center"
                style={{ background: C.card, border: `2px solid ${C.edge}`, color: C.lilac }}
              />
            </>
          )}
        </div>
        <button
          onClick={adicionar}
          className="w-full py-3 rounded-xl font-bold"
          style={{ background: C.sky, color: C.ink }}
        >
          Adicionar
        </button>
      </div>
    </Panel>
  );
}
