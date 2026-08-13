import React, { useState, useEffect, useMemo, useRef } from "react";

/* ------------------------------------------------------------------ *
 *  ENTRE IRMÃOS — parar, contar, combinar
 *  Ricardina Correia · Psicologia Pediátrica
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

const emptyState = () => ({
  criancas: [],
  regras: REGRAS,
  motivos: MOTIVOS,
  reparacoes: REPARACOES,
  episodios: [],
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
  const [tab, setTab] = useState("agora");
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
          Parar, contar de um lado e do outro, e combinar como se resolve.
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
            <p className="mb-3">Comece por dizer quem são os irmãos. São precisos pelo menos dois.</p>
            <Botao largo cor={C.lime} onClick={() => setTab("casa")}>Configurar</Botao>
          </Panel>
        )}

        {tab === "agora" && !semCriancas && <Protocolo data={data} guardar={guardar} />}
        {tab === "regras" && <Regras data={data} />}
        {tab === "historico" && <Historico data={data} guardar={guardar} />}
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
          ["agora", "🕊️", "Agora"],
          ["regras", "📜", "Regras"],
          ["historico", "📋", "Registo"],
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

/* ---------------------------- PROTOCOLO ---------------------------- */

function Protocolo({ data, guardar }) {
  const [passo, setPasso] = useState(0);
  const [envolvidos, setEnvolvidos] = useState([]);
  const [vez, setVez] = useState(0);
  const [sentires, setSentires] = useState({});
  const [ideias, setIdeias] = useState([]);
  const [novaIdeia, setNovaIdeia] = useState("");
  const [escolhida, setEscolhida] = useState("");
  const [reparacao, setReparacao] = useState("");
  const [motivo, setMotivo] = useState("");
  const [desfecho, setDesfecho] = useState("");

  const pessoas = envolvidos.map((id) => data.criancas.find((c) => c.id === id)).filter(Boolean);

  const recomecar = () => {
    setPasso(0); setEnvolvidos([]); setVez(0); setSentires({});
    setIdeias([]); setNovaIdeia(""); setEscolhida(""); setReparacao("");
    setMotivo(""); setDesfecho("");
  };

  const gravar = () => {
    const ep = {
      id: uid(), ts: Date.now(), envolvidos,
      motivo: motivo || "Outra coisa",
      desfecho: desfecho || "adulto",
      solucao: escolhida, reparacao,
    };
    guardar({ ...data, episodios: [ep, ...data.episodios] });
    setPasso(7);
  };

  const cabecalho = (n, titulo, sub) => (
    <div className="mb-3">
      <div className="text-xs uppercase" style={{ letterSpacing: "0.18em", color: C.steel }}>Passo {n} de 6</div>
      <h3 className="text-xl mt-1" style={{ fontFamily: DISPLAY, fontWeight: 600 }}>{titulo}</h3>
      {sub && <p className="text-sm mt-1" style={{ color: C.dim }}>{sub}</p>}
    </div>
  );

  /* 0 — quem */
  if (passo === 0) {
    return (
      <Panel>
        {cabecalho(1, "Quem esteve nisto?", "Toquem nos nomes de quem esteve envolvido.")}
        <div className="flex gap-2 flex-wrap mb-4">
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
        <Botao largo cor={C.lime} disabled={envolvidos.length < 2} onClick={() => setPasso(1)}>
          {envolvidos.length < 2 ? "Escolham pelo menos duas pessoas" : "Continuar"}
        </Botao>
      </Panel>
    );
  }

  /* 1 — parar */
  if (passo === 1) {
    return (
      <Panel>
        {cabecalho(2, "Parar", "Cada um para o seu canto até o corpo acalmar. Ninguém fala nesta parte.")}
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
        {cabecalho(3, "Contar, à vez", "Um de cada vez, com o mesmo tempo. Quem ouve não interrompe.")}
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
            {ultimo ? "Já contaram os dois" : "Passar a vez"}
          </Botao>
        </div>
      </Panel>
    );
  }

  /* 3 — sentir e querer */
  if (passo === 3) {
    return (
      <Panel>
        {cabecalho(4, "O que senti", "Cada um escolhe como se sentiu e diz o que queria que tivesse acontecido.")}
        <div className="space-y-4">
          {pessoas.map((p) => (
            <div key={p.id} className="rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${p.color}` }}>
              <div className="flex items-center gap-2 mb-2">
                <Cara emoji={p.emoji} cor={p.color} size={30} />
                <span className="font-bold">{p.name}</span>
              </div>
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
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          <Botao contorno cor={C.dim} onClick={() => setPasso(2)}>Voltar</Botao>
          <Botao largo cor={C.lime} onClick={() => setPasso(4)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 4 — ideias */
  if (passo === 4) {
    const juntar = () => {
      const t = novaIdeia.trim();
      if (!t) return;
      setIdeias([...ideias, t]); setNovaIdeia("");
    };
    return (
      <Panel>
        {cabecalho(5, "Ideias para resolver", "Cada um dá pelo menos uma ideia. Ainda não se escolhe nenhuma.")}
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
          <Botao contorno cor={C.dim} onClick={() => setPasso(3)}>Voltar</Botao>
          <Botao largo cor={C.lime} disabled={ideias.length === 0} onClick={() => setPasso(5)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 5 — combinar */
  if (passo === 5) {
    return (
      <Panel>
        {cabecalho(6, "Combinar", "Escolham uma ideia e o que se faz para compor.")}
        <div className="space-y-2 mb-4">
          {ideias.map((i, n) => (
            <button key={n} onClick={() => setEscolhida(i)}
              className="w-full text-left rounded-2xl p-3 text-sm"
              style={{ background: escolhida === i ? C.deep : C.card, border: `2px solid ${escolhida === i ? C.lime : C.edge}` }}>
              {escolhida === i ? "✓ " : ""}{i}
            </button>
          ))}
        </div>
        <Titulo>Reparação</Titulo>
        <div className="flex gap-2 flex-wrap mb-4">
          {data.reparacoes.map((r) => (
            <button key={r} onClick={() => setReparacao(reparacao === r ? "" : r)}
              className="px-3 py-2 rounded-full text-xs font-bold"
              style={{ background: reparacao === r ? C.sky : "transparent", color: reparacao === r ? C.ink : C.dim, border: `1px solid ${reparacao === r ? C.sky : C.edge}` }}>
              {r}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Botao contorno cor={C.dim} onClick={() => setPasso(4)}>Voltar</Botao>
          <Botao largo cor={C.lime} disabled={!escolhida} onClick={() => setPasso(6)}>Continuar</Botao>
        </div>
      </Panel>
    );
  }

  /* 6 — registo */
  if (passo === 6) {
    return (
      <Panel>
        {cabecalho(6, "Antes de fechar", "Duas perguntas rápidas, para se perceber o que se repete.")}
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
          <Botao largo cor={C.lime} disabled={!motivo || !desfecho} onClick={gravar}>Guardar e fechar</Botao>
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
          {sozinhos ? "Resolveram sozinhos" : "Ficou combinado"}
        </h3>
        <p className="text-sm mt-2" style={{ color: C.dim }}>{escolhida}</p>
        {reparacao && <p className="text-sm mt-1" style={{ color: C.lime }}>{reparacao}</p>}
        {sozinhos && (
          <p className="text-xs mt-3" style={{ color: C.dim }}>
            Isto é o que se está a treinar. Vale a pena dizer-lhes que repararam.
          </p>
        )}
      </div>
      <Botao largo cor={C.lime} onClick={recomecar}>Terminar</Botao>
    </Panel>
  );
}

/* ------------------------------ REGRAS ------------------------------ */

function Regras({ data }) {
  return (
    <Panel>
      <Titulo nota="combinadas em conjunto">As regras cá de casa</Titulo>
      <ul className="space-y-2">
        {data.regras.map((r, n) => (
          <li key={n} className="flex items-start gap-3 rounded-2xl p-3" style={{ background: C.deep }}>
            <span style={{ fontFamily: DISPLAY, color: C.steel }}>{n + 1}</span>
            <span className="text-sm">{r}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs mt-3" style={{ color: C.dim }}>
        Este ecrã serve para ser mostrado na hora, sem discussão sobre o que estava combinado.
        Alteram-se em Casa.
      </p>
    </Panel>
  );
}

/* ----------------------------- HISTÓRICO ----------------------------- */

function Historico({ data, guardar }) {
  const [periodo, setPeriodo] = useState("semana");
  const [aberto, setAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const desde = periodo === "semana" ? inicioSemanaHa(0) : periodo === "mes" ? inicioSemanaHa(4) : 0;
  const lista = data.episodios.filter((e) => e.ts >= desde);
  const nome = (id) => (data.criancas.find((c) => c.id === id) || {}).name || "—";

  const contagem = (campo) => {
    const c = {};
    lista.forEach((e) => { c[e[campo]] = (c[e[campo]] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  };

  const horas = (() => {
    const c = {};
    lista.forEach((e) => { const f = faixaHoraria(e.ts); c[f] = (c[f] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  })();

  const sozinhos = lista.filter((e) => e.desfecho === "sozinhos").length;
  const pct = lista.length ? Math.round((sozinhos / lista.length) * 100) : 0;

  const texto = useMemo(() => {
    const etiqueta = periodo === "semana" ? "Esta semana" : periodo === "mes" ? "Últimas 5 semanas" : "Desde o início";
    const linhas = ["Entre Irmãos — resumo", `${etiqueta}, até ${dataCurta(Date.now())}`, ""];
    linhas.push(`Episódios registados: ${lista.length}`);
    if (lista.length) {
      linhas.push(`Resolvidos sem adulto: ${sozinhos} (${pct}%)`);
      const m = contagem("motivo").slice(0, 3).map(([k, n]) => `${k} ${n}x`).join(", ");
      if (m) linhas.push(`Motivos mais frequentes: ${m}`);
      const h = horas.slice(0, 2).map(([k, n]) => `${k} ${n}x`).join(", ");
      if (h) linhas.push(`Alturas do dia: ${h}`);
      const d = contagem("desfecho").map(([k, n]) => {
        const nomeD = (DESFECHOS.find((x) => x.id === k) || {}).nome || k;
        return `${nomeD} ${n}x`;
      }).join(", ");
      linhas.push(`Desfechos: ${d}`);
    } else {
      linhas.push("Sem episódios neste período.");
    }
    linhas.push("", "—", "Ricardina Correia · Psicologia Pediátrica");
    return linhas.join("\n");
  }, [lista, periodo]);

  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000); }
    catch (e) { setAberto(true); }
  };
  const partilhar = async () => {
    try { await navigator.share({ text: texto }); } catch (e) { copiar(); }
  };
  const podePartilhar = typeof navigator !== "undefined" && !!navigator.share;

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
        <Titulo nota={`${lista.length} episódios`}>O que se tem repetido</Titulo>
        {lista.length === 0 ? (
          <p className="text-sm" style={{ color: C.dim }}>Ainda não há episódios registados neste período.</p>
        ) : (
          <>
            <div className="rounded-2xl p-4 text-center mb-4" style={{ background: C.deep }}>
              <div className="text-xs uppercase tracking-widest" style={{ color: C.dim }}>Resolvidos sem adulto</div>
              <div className="text-5xl" style={{ fontFamily: DISPLAY, fontWeight: 600, color: C.lime }}>{pct}%</div>
              <div className="text-xs" style={{ color: C.dim }}>{sozinhos} de {lista.length}</div>
            </div>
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
          </>
        )}
      </Panel>

      <Panel>
        <Titulo nota="com base no período escolhido">Resumo</Titulo>
        <p className="text-sm mb-3" style={{ color: C.dim }}>
          Junta o que se repetiu, em texto. Não sai daqui sozinho — se acharem útil, podem enviá-lo à
          psicóloga que acompanha o caso.
        </p>
        <div className="flex gap-2 mb-3">
          <Botao largo cor={C.sky} onClick={podePartilhar ? partilhar : copiar}>
            {copiado ? "Copiado" : podePartilhar ? "Enviar resumo" : "Copiar resumo"}
          </Botao>
          <Botao contorno cor={C.dim} onClick={() => setAberto(!aberto)}>{aberto ? "Fechar" : "Ver"}</Botao>
        </div>
        {aberto && (
          <textarea readOnly value={texto} rows={Math.min(16, texto.split("\n").length + 1)}
            onFocus={(e) => e.target.select()}
            className="w-full p-3 rounded-2xl text-xs"
            style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac, fontFamily: "ui-monospace, Menlo, Consolas, monospace", whiteSpace: "pre" }} />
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
  const [emoji, setEmoji] = useState(ICONES[0]);
  const [novaRegra, setNovaRegra] = useState("");
  const [novoMotivo, setNovoMotivo] = useState("");
  const [copia, setCopia] = useState(false);
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("");

  const juntar = () => {
    const n = nome.trim();
    if (!n) return;
    const cor = CORES.find((c) => !data.criancas.some((k) => k.color === c)) || CORES[data.criancas.length % CORES.length];
    guardar({ ...data, criancas: [...data.criancas, { id: uid(), name: n, emoji, color: cor }] });
    setNome("");
  };

  const exportar = async () => {
    const pacote = JSON.stringify({ app: "entre-irmaos", versao: 1, data });
    try { await navigator.clipboard.writeText(pacote); setEstado("Cópia copiada."); }
    catch (e) { setTexto(pacote); setEstado("Selecionem o texto e copiem."); }
  };
  const importar = () => {
    try {
      const lido = JSON.parse(texto);
      const novo = lido && lido.data ? lido.data : lido;
      if (!novo || !novo.criancas) throw new Error("formato");
      guardar({ ...novo }); setEstado("Restaurado neste aparelho."); setTexto("");
    } catch (e) { setEstado("Não consegui ler essa cópia."); }
  };

  return (
    <>
      <Panel>
        <Titulo>Quem vive cá em casa</Titulo>
        <ul className="space-y-2 mb-4">
          {data.criancas.map((c) => (
            <li key={c.id} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: C.deep, borderLeft: `6px solid ${c.color}` }}>
              <Cara emoji={c.emoji} cor={c.color} />
              <span className="flex-1 font-bold">{c.name}</span>
              <button onClick={() => guardar({ ...data, criancas: data.criancas.filter((x) => x.id !== c.id) })}
                className="px-2 py-1 rounded-lg text-xs" style={{ border: `1px solid ${C.edge}`, color: C.dim }}>Remover</button>
            </li>
          ))}
        </ul>
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome"
          className="w-full px-4 py-3 rounded-2xl mb-3" style={{ background: C.deep, border: `2px solid ${C.edge}`, color: C.lilac }} />
        <div className="flex flex-wrap gap-2 mb-3">
          {ICONES.map((i) => (
            <button key={i} onClick={() => setEmoji(i)} className="w-11 h-11 rounded-2xl text-xl"
              style={{ background: emoji === i ? C.deep : C.card, border: `2px solid ${emoji === i ? C.lilac : C.edge}` }}>{i}</button>
          ))}
        </div>
        <Botao largo cor={C.lime} onClick={juntar}>Juntar</Botao>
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
