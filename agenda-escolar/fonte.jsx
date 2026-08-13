/* ===========================================================================
   AGENDA ESCOLAR E MOCHILA — versão 1.0
   Ricardina Correia · Psicologia Pediátrica

   Ferramenta clínica. Os dados ficam no aparelho do jovem, através da camada
   window.storage (localStorage). Não há servidor, contas, envio automático
   nem notificações.

   Este ficheiro é a fonte legível. O index.html é a compilação autónoma.
   =========================================================================== */

const { useState, useEffect, useMemo, useRef } = React;

const VERSAO = "1.1";
const CHAVE = "agenda-escolar:v1";

/* --------------------------------------------------------------------------
   ASSINATURA
   O logótipo abaixo é um marcador de posição no sistema visual do projeto.
   Para trocar pelo logótipo real, substituir apenas o conteúdo de LOGOTIPO
   por um SVG com traço em currentColor. O azul #9FB6D0 fica reservado à autoria.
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
    <div className={"flex items-center gap-2 text-rot " + className}>
      {LOGOTIPO}
      <span className="text-[11px] leading-tight">{AUTORIA}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   DIAS E DATAS
   O dia lógico vira às 04:00. Quem prepara a mochila à 00:30 continua a ver
   a mesma mochila que via às 23:00.
   -------------------------------------------------------------------------- */
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const DIAS_UTEIS = ["seg", "ter", "qua", "qui", "sex"];
const NOME_DIA = {
  dom: "domingo", seg: "segunda", ter: "terça", qua: "quarta",
  qui: "quinta", sex: "sexta", sab: "sábado",
};
const DIA_CURTO = { seg: "Seg", ter: "Ter", qua: "Qua", qui: "Qui", sex: "Sex" };
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

function iso(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dia}`;
}
function daIso(s) {
  const [a, m, d] = s.split("-").map(Number);
  return new Date(a, m - 1, d);
}
function hojeLogico() {
  const d = new Date();
  if (d.getHours() < 4) d.setDate(d.getDate() - 1);
  return iso(d);
}
function somaDias(s, n) {
  const d = daIso(s);
  d.setDate(d.getDate() + n);
  return iso(d);
}
function diaSemana(s) {
  return DIAS[daIso(s).getDay()];
}
function distanciaDias(de, ate) {
  return Math.round((daIso(ate) - daIso(de)) / 86400000);
}
function dataPorExtenso(s) {
  const d = daIso(s);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}
function dataCurta(s) {
  const d = daIso(s);
  return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
}

/* Contagem decrescente em dias, só dentro de catorze dias. */
function contagem(hoje, data) {
  const n = distanciaDias(hoje, data);
  if (n === 0) return { texto: "é hoje", tom: "urgente", n };
  if (n === 1) return { texto: "é amanhã", tom: "urgente", n };
  if (n < 0) return { texto: n === -1 ? "foi ontem" : `há ${-n} dias`, tom: "passado", n };
  if (n <= 14) return { texto: `faltam ${n} dias`, tom: n <= 3 ? "urgente" : "normal", n };
  return { texto: dataCurta(data), tom: "normal", n };
}

function agoraMinutos() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}
function horaEmMinutos(hhmm) {
  const [h, m] = (hhmm || "20:00").split(":").map(Number);
  return h * 60 + m;
}

/* --------------------------------------------------------------------------
   CORES DAS DISCIPLINAS
   Nenhuma coincide com o azul da autoria.
   -------------------------------------------------------------------------- */
const CORES = [
  "#E24B78", "#12A594", "#D97008", "#7B5BD6",
  "#2E6FB7", "#4D8B31", "#A4553A", "#5B6B87",
];

/* --------------------------------------------------------------------------
   TIPOS DE MARCAÇÃO
   Só teste, trabalho de grupo e apresentação povoam o horizonte longo.
   O trabalho de casa vive no dia e na mochila.
   -------------------------------------------------------------------------- */
const TIPOS = {
  tpc: { nome: "Trabalho de casa", curto: "TPC", horizonte: false },
  teste: { nome: "Teste", curto: "Teste", horizonte: true },
  grupo: { nome: "Trabalho de grupo", curto: "Grupo", horizonte: true },
  apresentacao: { nome: "Apresentação", curto: "Apresentação", horizonte: true },
};

/* --------------------------------------------------------------------------
   PALAVRA QUE ABRE O MÓDULO DE NOTAS
   Dada em consulta. Não aparece escrita em lado nenhum da interface.
   -------------------------------------------------------------------------- */
const PALAVRA_NOTAS = "bussola";
function normaliza(t) {
  return (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

/* --------------------------------------------------------------------------
   ESTADO INICIAL
   -------------------------------------------------------------------------- */
function estadoInicial() {
  return {
    versao: 1,
    criadoEm: hojeLogico(),
    config: {
      nome: "",
      horaRitual: "20:00",
      moduloNotas: false,
      escala: "0-20",
      periodos: "3",
      diasAteNota: 7,
      arranqueVisto: false,
      ecraLargo: false,
    },
    disciplinas: [],
    horario: { seg: [], ter: [], qua: [], qui: [], sex: [] },
    extras: [],        // { id, dia, texto, ativo }
    tarefas: [],       // ver adicionarTarefa
    ritual: {},        // "AAAA-MM-DD": { tpc, mochilaItens[], pronta }
    aberturas: {},     // "AAAA-MM-DD": true — serve de denominador honesto no Resumo
    notasFinais: [],   // { id, disciplinaId, periodo, valor, escala }
  };
}

function novoId() {
  return Math.random().toString(36).slice(2, 10);
}

/* --------------------------------------------------------------------------
   ARQUIVO — leitura e escrita através de window.storage
   -------------------------------------------------------------------------- */
async function lerArquivo() {
  try {
    const r = await window.storage.get(CHAVE);
    if (!r || !r.value) return estadoInicial();
    const d = JSON.parse(r.value);
    const base = estadoInicial();
    return {
      ...base, ...d,
      config: { ...base.config, ...(d.config || {}) },
      horario: { ...base.horario, ...(d.horario || {}) },
    };
  } catch (e) {
    return estadoInicial();
  }
}
async function escreverArquivo(dados) {
  try {
    await window.storage.set(CHAVE, JSON.stringify(dados));
    return true;
  } catch (e) {
    return false;
  }
}

/* --------------------------------------------------------------------------
   CÁLCULOS SOBRE OS DADOS
   -------------------------------------------------------------------------- */

function disciplinaPorId(dados, id) {
  return dados.disciplinas.find((d) => d.id === id) || null;
}
function disciplinasAtivas(dados) {
  return dados.disciplinas.filter((d) => !d.pausada);
}

/* Aulas de um dado dia do calendário, pela ordem em que estão no horário. */
function aulasDoDia(dados, data) {
  const chave = diaSemana(data);
  return (dados.horario[chave] || []).map((a) => ({
    ...a, disciplina: disciplinaPorId(dados, a.disciplinaId),
  })).filter((a) => a.disciplina && !a.disciplina.pausada);
}

function temAulas(dados, data) {
  return aulasDoDia(dados, data).length > 0;
}

/* Próxima aula de uma disciplina, a partir do dia seguinte a `desde`. */
function proximaAula(dados, disciplinaId, desde) {
  for (let i = 1; i <= 14; i++) {
    const data = somaDias(desde, i);
    const chave = diaSemana(data);
    if ((dados.horario[chave] || []).some((a) => a.disciplinaId === disciplinaId)) return data;
  }
  return null;
}

function tarefasAbertas(dados) {
  return dados.tarefas.filter((t) => t.estado === "aberta");
}

/* Trabalhos que têm de estar prontos para as aulas de amanhã. */
function paraEntregarEm(dados, data) {
  return tarefasAbertas(dados).filter((t) => t.data === data);
}

/* O que se aproxima: só o que povoa o horizonte longo. */
function horizonte(dados, hoje, limite) {
  return tarefasAbertas(dados)
    .filter((t) => TIPOS[t.tipo].horizonte && distanciaDias(hoje, t.data) >= 0)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(0, limite || 99);
}

/* Itens da mochila para um dia. Cada item tem chave estável para a marcação. */
function montarMochila(dados, data) {
  const grupos = [];

  const entregas = paraEntregarEm(dados, data).filter((t) => t.tipo !== "teste");
  if (entregas.length) {
    grupos.push({
      titulo: "Tem de estar pronto",
      tom: "destaque",
      itens: entregas.map((t) => {
        const d = disciplinaPorId(dados, t.disciplinaId);
        return {
          chave: "t:" + t.id,
          texto: t.descricao ? t.descricao : TIPOS[t.tipo].nome,
          nota: d ? d.nome : "",
          cor: d ? d.cor : "#9FB6D0",
        };
      }),
    });
  }

  const aulas = aulasDoDia(dados, data);
  const vistas = new Set();
  const material = [];
  aulas.forEach((a) => {
    if (vistas.has(a.disciplinaId)) return;
    vistas.add(a.disciplinaId);
    const lista = a.disciplina.material || [];
    if (!lista.length) return;
    lista.forEach((m, i) => {
      material.push({
        chave: `m:${a.disciplinaId}:${i}`,
        texto: m,
        nota: a.disciplina.nome,
        cor: a.disciplina.cor,
      });
    });
  });
  if (material.length) grupos.push({ titulo: "Material", itens: material });

  const chaveDia = diaSemana(data);
  const extras = dados.extras.filter((e) => e.dia === chaveDia && e.ativo !== false);
  if (extras.length) {
    grupos.push({
      titulo: "Extras",
      itens: extras.map((e) => ({ chave: "e:" + e.id, texto: e.texto, nota: "", cor: "#9FB6D0" })),
    });
  }

  return grupos;
}

function totalItens(grupos) {
  return grupos.reduce((n, g) => n + g.itens.length, 0);
}

function registoDoDia(dados, data) {
  return dados.ritual[data] || { tpc: null, mochilaItens: [], pronta: false };
}

/* --------------------------------------------------------------------------
   PEÇAS DE INTERFACE
   -------------------------------------------------------------------------- */

function Rotulo({ children, className = "" }) {
  return (
    <div className={"text-[11px] uppercase tracking-[0.18em] text-rot " + className}>
      {children}
    </div>
  );
}

function Cartao({ children, className = "", ...resto }) {
  return (
    <div className={"rounded-2xl bg-sup border border-contorno " + className} {...resto}>
      {children}
    </div>
  );
}

function Botao({ children, tom = "neutro", className = "", ...resto }) {
  const tons = {
    neutro: "bg-sup2 text-texto border border-contorno active:bg-contorno",
    forte: "bg-roxo text-white border border-roxo active:opacity-90",
    linha: "bg-transparent text-sec border border-contorno active:bg-sup2",
    perigo: "bg-transparent text-magenta border border-magenta/40 active:bg-magenta/5",
  };
  return (
    <button
      className={`rounded-xl px-3.5 py-2.5 text-[14px] font-medium transicao ${tons[tom]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  );
}

function Campo({ etiqueta, className = "", ...resto }) {
  return (
    <label className={"block " + className}>
      {etiqueta && <div className="mb-1 text-[12px] text-sec">{etiqueta}</div>}
      <input
        className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto placeholder:text-rot outline-none focus:border-roxo"
        {...resto}
      />
    </label>
  );
}

function Ponto({ cor, className = "" }) {
  return (
    <span
      className={"inline-block h-2.5 w-2.5 shrink-0 rounded-full " + className}
      style={{ background: cor }}
    />
  );
}

function Vazio({ children }) {
  return <div className="py-6 text-center text-[14px] text-rot">{children}</div>;
}

/* Secção que abre e fecha, para o ecrã Escola. */
function Seccao({ titulo, resumo, children, aberta, aoAlternar }) {
  return (
    <Cartao className="overflow-hidden">
      <button
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
        onClick={aoAlternar}
        aria-expanded={aberta}
      >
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

/* Folha que sobe a partir do fundo. */
function Folha({ titulo, aoFechar, children }) {
  useEffect(() => {
    const esc = (e) => { if (e.key === "Escape") aoFechar(); };
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [aoFechar]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-texto/30" onClick={aoFechar} />
      <div className="relative max-h-[88vh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-fundo sm:rounded-3xl subir">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
          <div className="text-[15px] font-semibold text-texto">{titulo}</div>
          <button className="px-2 py-1 text-[14px] text-sec" onClick={aoFechar}>Fechar</button>
        </div>
        <div className="px-4 py-4">{children}</div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   ECRÃ HOJE
   -------------------------------------------------------------------------- */

function CartaoRitual({ dados, hoje, atualizar }) {
  const amanha = somaDias(hoje, 1);
  const haAulasHoje = temAulas(dados, hoje);
  const haAulasAmanha = temAulas(dados, amanha);
  const reg = registoDoDia(dados, hoje);

  const passoTPC = haAulasHoje && !reg.tpc;
  const passoMochila = haAulasAmanha;

  const [aberto, setAberto] = useState(false);
  const [escolhidas, setEscolhidas] = useState({});

  if (!passoTPC && !passoMochila) return null;

  const horaChegou = agoraMinutos() >= horaEmMinutos(dados.config.horaRitual);
  const mostrar = aberto || horaChegou;

  const grupos = passoMochila ? montarMochila(dados, amanha) : [];
  const testesAmanha = paraEntregarEm(dados, amanha).filter((t) => t.tipo === "teste");
  const total = totalItens(grupos);
  const marcados = (reg.mochilaItens || []).length;
  const tudoMarcado = total > 0 && marcados >= total;

  /* ---- estado discreto, antes da hora combinada ---- */
  if (!mostrar) {
    return (
      <Cartao className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="text-[13px] text-sec">
          Às {dados.config.horaRitual}, preparar a mochila para amanhã.
        </div>
        <button className="shrink-0 text-[13px] font-medium text-roxo" onClick={() => setAberto(true)}>
          Fazer agora
        </button>
      </Cartao>
    );
  }

  const aulasHoje = aulasDoDia(dados, hoje);
  const disciplinasHoje = [];
  aulasHoje.forEach((a) => {
    if (!disciplinasHoje.some((d) => d.id === a.disciplinaId)) disciplinasHoje.push(a.disciplina);
  });

  function alternarDisciplina(id) {
    setEscolhidas((e) => {
      const n = { ...e };
      if (n[id]) delete n[id];
      else n[id] = { descricao: "", data: proximaAula(dados, id, hoje) || somaDias(hoje, 1) };
      return n;
    });
  }

  function guardarTPC() {
    atualizar((d) => {
      const novas = Object.keys(escolhidas).map((disciplinaId) => ({
        id: novoId(),
        tipo: "tpc",
        disciplinaId,
        data: escolhidas[disciplinaId].data,
        descricao: escolhidas[disciplinaId].descricao.trim(),
        estado: "aberta",
        criadaEm: hoje,
      }));
      d.tarefas = [...d.tarefas, ...novas];
      d.ritual = { ...d.ritual, [hoje]: { ...registoDoDia(d, hoje), tpc: "respondida" } };
    });
    setEscolhidas({});
  }

  function responderTPC(valor) {
    atualizar((d) => {
      d.ritual = { ...d.ritual, [hoje]: { ...registoDoDia(d, hoje), tpc: valor } };
    });
    setEscolhidas({});
  }

  function alternarItem(chave) {
    atualizar((d) => {
      const r = registoDoDia(d, hoje);
      const lista = r.mochilaItens || [];
      const nova = lista.includes(chave) ? lista.filter((c) => c !== chave) : [...lista, chave];
      d.ritual = { ...d.ritual, [hoje]: { ...r, mochilaItens: nova } };
    });
  }

  function marcarPronta() {
    atualizar((d) => {
      const r = registoDoDia(d, hoje);
      d.ritual = { ...d.ritual, [hoje]: { ...r, pronta: true } };
    });
  }

  return (
    <Cartao className="overflow-hidden border-roxo/30">
      <div className="bg-roxo/5 px-4 py-3">
        <Rotulo className="text-roxo/70">O momento de hoje</Rotulo>
      </div>

      {/* Passo 1 — que aulas deixaram trabalho */}
      {passoTPC && (
        <div className="border-b border-contorno px-4 py-4">
          <div className="text-[15px] font-semibold text-texto">Que aulas deixaram trabalho?</div>
          <div className="mt-1 text-[13px] text-sec">Toca nas disciplinas que têm trabalho para fazer.</div>

          <div className="mt-3 flex flex-wrap gap-2">
            {disciplinasHoje.map((d) => (
              <button
                key={d.id}
                onClick={() => alternarDisciplina(d.id)}
                className={"flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] transicao " +
                  (escolhidas[d.id] ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                style={escolhidas[d.id] ? { background: d.cor } : {}}
              >
                <Ponto cor={escolhidas[d.id] ? "#fff" : d.cor} />
                {d.nome}
              </button>
            ))}
          </div>

          {Object.keys(escolhidas).map((id) => {
            const d = disciplinaPorId(dados, id);
            const e = escolhidas[id];
            return (
              <div key={id} className="mt-3 rounded-xl bg-sup2 p-3">
                <div className="mb-2 flex items-center gap-2 text-[13px] font-medium text-texto">
                  <Ponto cor={d.cor} /> {d.nome}
                </div>
                <input
                  className="w-full rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
                  placeholder="O que é (opcional)"
                  value={e.descricao}
                  onChange={(ev) => setEscolhidas((s) => ({ ...s, [id]: { ...s[id], descricao: ev.target.value } }))}
                />
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[12px] text-sec">Para</span>
                  <input
                    type="date"
                    className="rounded-lg border border-contorno bg-sup px-2 py-1.5 text-[13px] text-texto outline-none focus:border-roxo"
                    value={e.data}
                    onChange={(ev) => setEscolhidas((s) => ({ ...s, [id]: { ...s[id], data: ev.target.value } }))}
                  />
                  <span className="text-[12px] text-rot">próxima aula</span>
                </div>
              </div>
            );
          })}

          <div className="mt-3 flex flex-wrap gap-2">
            {Object.keys(escolhidas).length > 0 ? (
              <Botao tom="forte" onClick={guardarTPC}>Guardar</Botao>
            ) : (
              <Botao onClick={() => responderTPC("nenhuma")}>Nenhuma</Botao>
            )}
            <Botao tom="linha" onClick={() => responderTPC("recusada")}>Prefiro não dizer</Botao>
          </div>
        </div>
      )}

      {/* Passo 2 — mochila para amanhã */}
      {passoMochila && (
        <div className="px-4 py-4">
          {testesAmanha.length > 0 && (
            <div className="mb-3 rounded-xl bg-laranja/10 px-3 py-2.5 text-[13px] text-laranja">
              Amanhã tens teste de {testesAmanha.map((t) => {
                const d = disciplinaPorId(dados, t.disciplinaId);
                return d ? d.nome : "—";
              }).join(" e ")}.
            </div>
          )}
          <div className="flex items-baseline justify-between gap-3">
            <div className="text-[15px] font-semibold text-texto">
              Mochila para {NOME_DIA[diaSemana(amanha)]}
            </div>
            {total > 0 && (
              <div className="shrink-0 text-[13px] text-sec">{marcados} de {total}</div>
            )}
          </div>

          {total === 0 ? (
            <div className="mt-2 text-[13px] text-sec">
              Ainda não há material definido para as aulas de amanhã. Podes acrescentar em Escola.
            </div>
          ) : (
            grupos.map((g) => (
              <div key={g.titulo} className="mt-3">
                <Rotulo className={g.tom === "destaque" ? "text-laranja" : ""}>{g.titulo}</Rotulo>
                <div className="mt-1.5 space-y-1">
                  {g.itens.map((it) => {
                    const feito = (reg.mochilaItens || []).includes(it.chave);
                    return (
                      <button
                        key={it.chave}
                        onClick={() => alternarItem(it.chave)}
                        className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transicao active:bg-sup2"
                      >
                        <span
                          className={"flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white transicao " +
                            (feito ? "border-transparent" : "border-contorno")}
                          style={feito ? { background: it.cor } : {}}
                        >
                          {feito ? "✓" : ""}
                        </span>
                        <span className={"text-[14px] " + (feito ? "text-rot line-through" : "text-texto")}>
                          {it.texto}
                        </span>
                        {it.nota && <span className="ml-auto shrink-0 text-[11px] text-rot">{it.nota}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}

          {total > 0 && !reg.pronta && (
            <Botao tom={tudoMarcado ? "forte" : "neutro"} className="mt-4 w-full" onClick={marcarPronta}>
              A mochila está pronta
            </Botao>
          )}
          {reg.pronta && (
            <div className="mt-4 rounded-xl bg-turquesa/10 px-3 py-2.5 text-center text-[13px] text-turquesa">
              Mochila pronta.
            </div>
          )}
        </div>
      )}
    </Cartao>
  );
}

/* --------------------------------------------------------------------------
   MÓDULO DE NOTAS — perguntas
   -------------------------------------------------------------------------- */

function valoresDaEscala(escala) {
  if (escala === "1-5") return [1, 2, 3, 4, 5];
  return Array.from({ length: 21 }, (_, i) => i);
}

function EscolhaValor({ escala, valor, aoEscolher }) {
  const valores = valoresDaEscala(escala);
  const colunas = escala === "1-5" ? "grid-cols-5" : "grid-cols-7";
  return (
    <div className={"mt-3 grid gap-1.5 " + colunas}>
      {valores.map((v) => (
        <button
          key={v}
          onClick={() => aoEscolher(v)}
          className={"rounded-lg border py-2 text-[14px] transicao " +
            (valor === v ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function CartaoPrevisao({ dados, tarefa, atualizar }) {
  const [valor, setValor] = useState(null);
  const d = disciplinaPorId(dados, tarefa.disciplinaId);

  function guardar() {
    if (valor === null) return;
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id
        ? { ...t, previsao: { valor, escala: dd.config.escala, escritaEm: hojeLogico() } } : t);
    });
  }
  function recusar() {
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id ? { ...t, previsaoRecusada: true } : t);
    });
  }

  return (
    <Cartao className="px-4 py-4">
      <Rotulo>Antes do teste</Rotulo>
      <div className="mt-1.5 flex items-center gap-2 text-[15px] font-semibold text-texto">
        <Ponto cor={d ? d.cor : "#9FB6D0"} />
        Que nota achas que vais ter em {d ? d.nome : "—"}?
      </div>
      <EscolhaValor escala={dados.config.escala} valor={valor} aoEscolher={setValor} />
      <div className="mt-3 rounded-xl bg-sup2 px-3 py-2.5 text-[12px] leading-relaxed text-sec">
        Depois de guardares, esta resposta fica fechada e já não se muda. É de propósito:
        só assim, quando a nota chegar, podes ver o que estavas mesmo à espera.
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Botao tom="forte" onClick={guardar} disabled={valor === null}
               className={valor === null ? "opacity-40" : ""}>Guardar</Botao>
        <Botao tom="linha" onClick={recusar}>Prefiro não dizer</Botao>
      </div>
    </Cartao>
  );
}

function CartaoNotaReal({ dados, tarefa, atualizar }) {
  const [valor, setValor] = useState(null);
  const d = disciplinaPorId(dados, tarefa.disciplinaId);

  function guardar() {
    if (valor === null) return;
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id
        ? { ...t, notaReal: { valor, escala: dd.config.escala, escritaEm: hojeLogico() } } : t);
    });
  }
  function adiar() {
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id
        ? { ...t, adiadaNota: somaDias(hojeLogico(), 7) } : t);
    });
  }
  function recusar() {
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id ? { ...t, notaRecusada: true } : t);
    });
  }

  return (
    <Cartao className="px-4 py-4">
      <Rotulo>Depois do teste</Rotulo>
      <div className="mt-1.5 flex items-center gap-2 text-[15px] font-semibold text-texto">
        <Ponto cor={d ? d.cor : "#9FB6D0"} />
        Já sabes a nota de {d ? d.nome : "—"}?
      </div>
      <div className="mt-0.5 text-[12px] text-sec">Teste de {dataCurta(tarefa.data)}.</div>
      <EscolhaValor escala={dados.config.escala} valor={valor} aoEscolher={setValor} />
      <div className="mt-3 flex flex-wrap gap-2">
        <Botao tom="forte" onClick={guardar} disabled={valor === null}
               className={valor === null ? "opacity-40" : ""}>Guardar</Botao>
        <Botao onClick={adiar}>Ainda não</Botao>
        <Botao tom="linha" onClick={recusar}>Prefiro não dizer</Botao>
      </div>
    </Cartao>
  );
}

function perguntasDeNotas(dados, hoje) {
  if (!dados.config.moduloNotas) return { previsoes: [], reais: [] };
  const amanha = somaDias(hoje, 1);
  const espera = Number(dados.config.diasAteNota) || 7;

  const previsoes = dados.tarefas.filter((t) =>
    t.tipo === "teste" && t.estado !== "anulada" && t.data === amanha &&
    !t.previsao && !t.previsaoRecusada);

  const reais = dados.tarefas.filter((t) =>
    t.tipo === "teste" && t.estado !== "anulada" && t.previsao && !t.notaReal &&
    !t.notaRecusada &&
    distanciaDias(t.data, hoje) >= espera &&
    (!t.adiadaNota || distanciaDias(t.adiadaNota, hoje) >= 0));

  return { previsoes, reais };
}

/* --------------------------------------------------------------------------
   ECRÃ HOJE — montagem
   -------------------------------------------------------------------------- */

function EcraHoje({ dados, hoje, atualizar, irPara }) {
  const aulas = aulasDoDia(dados, hoje);
  const proximos = horizonte(dados, hoje, 3);
  const { previsoes, reais } = perguntasDeNotas(dados, hoje);
  const semNada = dados.disciplinas.length === 0;

  if (semNada) {
    return (
      <div className="space-y-3">
        <Cartao className="px-4 py-5">
          <Rotulo>Para começar</Rotulo>
          <div className="mt-2 text-[15px] text-texto">
            Falta o horário e as disciplinas. É a parte chata, e é para fazer uma vez só —
            de preferência na consulta, com ajuda.
          </div>
          <Botao tom="forte" className="mt-4 w-full" onClick={() => irPara("escola")}>
            Escrever as disciplinas
          </Botao>
        </Cartao>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <Rotulo>{NOME_DIA[diaSemana(hoje)]}, {dataPorExtenso(hoje)}</Rotulo>
      </div>

      <CartaoRitual dados={dados} hoje={hoje} atualizar={atualizar} />

      {reais.map((t) => <CartaoNotaReal key={t.id} dados={dados} tarefa={t} atualizar={atualizar} />)}
      {previsoes.map((t) => <CartaoPrevisao key={t.id} dados={dados} tarefa={t} atualizar={atualizar} />)}

      {aulas.length > 0 && (
        <Cartao className="px-4 py-3.5">
          <Rotulo>Aulas de hoje</Rotulo>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {aulas.map((a) => (
              <span key={a.id} className="flex items-center gap-1.5 rounded-full bg-sup2 px-2.5 py-1 text-[13px] text-texto">
                <Ponto cor={a.disciplina.cor} />
                {a.disciplina.nome}
                {a.hora && <span className="text-rot">{a.hora}</span>}
              </span>
            ))}
          </div>
        </Cartao>
      )}

      <Cartao className="px-4 py-3.5">
        <div className="flex items-center justify-between">
          <Rotulo>O que se aproxima</Rotulo>
          <button className="text-[12px] text-roxo" onClick={() => irPara("semana")}>Ver tudo</button>
        </div>
        {proximos.length === 0 ? (
          <Vazio>Nada marcado para os próximos dias.</Vazio>
        ) : (
          <div className="mt-2 space-y-2">
            {proximos.map((t) => <LinhaTarefa key={t.id} dados={dados} tarefa={t} hoje={hoje} simples />)}
          </div>
        )}
      </Cartao>
    </div>
  );
}

/* --------------------------------------------------------------------------
   TAREFAS — linha e ações
   -------------------------------------------------------------------------- */

function LinhaTarefa({ dados, tarefa, hoje, aoTocar, simples }) {
  const d = disciplinaPorId(dados, tarefa.disciplinaId);
  const c = contagem(hoje, tarefa.data);
  const tomCor = c.tom === "urgente" ? "text-laranja" : c.tom === "passado" ? "text-magenta" : "text-sec";

  const conteudo = (
    <div className="flex items-start gap-2.5">
      <Ponto cor={d ? d.cor : "#9FB6D0"} className="mt-1.5" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[14px] font-medium text-texto">{d ? d.nome : "—"}</span>
          <span className="text-[11px] uppercase tracking-wider text-rot">{TIPOS[tarefa.tipo].curto}</span>
        </div>
        {tarefa.descricao && (
          <div className="mt-0.5 truncate text-[13px] text-sec">{tarefa.descricao}</div>
        )}
      </div>
      <div className={"shrink-0 text-right text-[12px] " + tomCor}>
        <div>{c.texto}</div>
        {!simples && <div className="text-rot">{dataCurta(tarefa.data)}</div>}
      </div>
    </div>
  );

  if (!aoTocar) return <div className="px-1 py-1">{conteudo}</div>;
  return (
    <button className="w-full rounded-xl px-2 py-2 text-left transicao active:bg-sup2" onClick={aoTocar}>
      {conteudo}
    </button>
  );
}

function FolhaTarefa({ dados, tarefa, atualizar, aoFechar }) {
  const d = disciplinaPorId(dados, tarefa.disciplinaId);
  const [novaData, setNovaData] = useState(tarefa.data);

  function fechar(estado) {
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id
        ? { ...t, estado, fechadaEm: hojeLogico() } : t);
    });
    aoFechar();
  }
  function adiar() {
    atualizar((dd) => {
      dd.tarefas = dd.tarefas.map((t) => t.id === tarefa.id
        ? { ...t, data: novaData, adiamentos: (t.adiamentos || 0) + 1 } : t);
    });
    aoFechar();
  }

  return (
    <Folha titulo={TIPOS[tarefa.tipo].nome} aoFechar={aoFechar}>
      <div className="flex items-center gap-2 text-[15px] font-semibold text-texto">
        <Ponto cor={d ? d.cor : "#9FB6D0"} /> {d ? d.nome : "—"}
      </div>
      {tarefa.descricao && <div className="mt-1 text-[14px] text-sec">{tarefa.descricao}</div>}
      <div className="mt-1 text-[13px] text-rot">{dataPorExtenso(tarefa.data)}</div>

      <div className="mt-5 space-y-2">
        <Botao tom="forte" className="w-full" onClick={() => fechar("feita")}>Feito</Botao>

        <div className="rounded-xl border border-contorno bg-sup p-3">
          <div className="text-[13px] text-sec">Adiar para outra data</div>
          <div className="mt-2 flex gap-2">
            <input
              type="date"
              className="flex-1 rounded-lg border border-contorno bg-sup px-2 py-2 text-[14px] text-texto outline-none focus:border-roxo"
              value={novaData}
              onChange={(e) => setNovaData(e.target.value)}
            />
            <Botao onClick={adiar}>Adiar</Botao>
          </div>
        </div>

        <Botao tom="linha" className="w-full" onClick={() => fechar("anulada")}>
          Já não conta
        </Botao>
        <div className="px-1 text-[12px] leading-relaxed text-rot">
          «Já não conta» é para quando o professor cancelou, a data mudou ou deixou de fazer
          sentido. Não fica registado como coisa por fazer.
        </div>
      </div>
    </Folha>
  );
}

/* --------------------------------------------------------------------------
   ECRÃ SEMANA
   Lista única por data. «Já passou» só aparece se houver alguma coisa lá.
   -------------------------------------------------------------------------- */

function EcraSemana({ dados, hoje, atualizar }) {
  const [escolhida, setEscolhida] = useState(null);
  const abertas = tarefasAbertas(dados).slice().sort((a, b) => a.data.localeCompare(b.data));

  const passadas = abertas.filter((t) => distanciaDias(hoje, t.data) < 0);
  const estaSemana = abertas.filter((t) => {
    const n = distanciaDias(hoje, t.data);
    return n >= 0 && n <= 7;
  });
  const depois = abertas.filter((t) => distanciaDias(hoje, t.data) > 7 && TIPOS[t.tipo].horizonte);

  const nada = passadas.length + estaSemana.length + depois.length === 0;

  const porDia = {};
  estaSemana.forEach((t) => { (porDia[t.data] = porDia[t.data] || []).push(t); });

  return (
    <div className="space-y-3">
      {nada && (
        <Cartao className="px-4 py-6 text-center">
          <div className="text-[15px] text-texto">Não há nada marcado.</div>
          <div className="mt-1 text-[13px] text-sec">Toca em «Marcar» quando aparecer alguma coisa.</div>
        </Cartao>
      )}

      {passadas.length > 0 && (
        <Cartao className="px-4 py-3.5">
          <Rotulo className="text-magenta">Já passou</Rotulo>
          <div className="mt-2 space-y-1">
            {passadas.map((t) => (
              <LinhaTarefa key={t.id} dados={dados} tarefa={t} hoje={hoje} aoTocar={() => setEscolhida(t)} />
            ))}
          </div>
        </Cartao>
      )}

      {estaSemana.length > 0 && (
        <Cartao className="px-4 py-3.5">
          <Rotulo>Esta semana</Rotulo>
          <div className="mt-2 space-y-3">
            {Object.keys(porDia).sort().map((data) => (
              <div key={data}>
                <div className="mb-1 text-[12px] font-medium text-sec">
                  {NOME_DIA[diaSemana(data)]}, {dataCurta(data)}
                </div>
                <div className="space-y-1">
                  {porDia[data].map((t) => (
                    <LinhaTarefa key={t.id} dados={dados} tarefa={t} hoje={hoje} aoTocar={() => setEscolhida(t)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Cartao>
      )}

      {depois.length > 0 && (
        <Cartao className="px-4 py-3.5">
          <Rotulo>Depois</Rotulo>
          <div className="mt-2 space-y-1">
            {depois.map((t) => (
              <LinhaTarefa key={t.id} dados={dados} tarefa={t} hoje={hoje} aoTocar={() => setEscolhida(t)} />
            ))}
          </div>
          <div className="mt-2 px-1 text-[11px] text-rot">
            Os trabalhos de casa não aparecem aqui: vivem no dia e na mochila.
          </div>
        </Cartao>
      )}

      {escolhida && (
        <FolhaTarefa dados={dados} tarefa={escolhida} atualizar={atualizar}
                     aoFechar={() => setEscolhida(null)} />
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   ECRÃ HORÁRIO
   Em telemóvel: fita de dias e lista vertical. Em ecrã largo: grelha completa.
   -------------------------------------------------------------------------- */

function ListaDoDia({ dados, dia, atualizar }) {
  const [aAcrescentar, setAAcrescentar] = useState(false);
  const [disciplinaId, setDisciplinaId] = useState("");
  const [hora, setHora] = useState("");
  const [extra, setExtra] = useState("");

  const aulas = dados.horario[dia] || [];
  const extras = dados.extras.filter((e) => e.dia === dia);
  const ativas = disciplinasAtivas(dados);

  function acrescentar() {
    if (!disciplinaId) return;
    atualizar((d) => {
      d.horario = { ...d.horario, [dia]: [...(d.horario[dia] || []), { id: novoId(), disciplinaId, hora: hora.trim() }] };
    });
    setDisciplinaId(""); setHora(""); setAAcrescentar(false);
  }
  function remover(id) {
    atualizar((d) => { d.horario = { ...d.horario, [dia]: d.horario[dia].filter((a) => a.id !== id) }; });
  }
  function mover(i, delta) {
    atualizar((d) => {
      const lista = [...d.horario[dia]];
      const j = i + delta;
      if (j < 0 || j >= lista.length) return;
      [lista[i], lista[j]] = [lista[j], lista[i]];
      d.horario = { ...d.horario, [dia]: lista };
    });
  }
  function acrescentarExtra() {
    if (!extra.trim()) return;
    atualizar((d) => { d.extras = [...d.extras, { id: novoId(), dia, texto: extra.trim(), ativo: true }]; });
    setExtra("");
  }
  function alternarExtra(id) {
    atualizar((d) => { d.extras = d.extras.map((e) => e.id === id ? { ...e, ativo: e.ativo === false } : e); });
  }
  function removerExtra(id) {
    atualizar((d) => { d.extras = d.extras.filter((e) => e.id !== id); });
  }

  return (
    <div>
      {aulas.length === 0 ? (
        <Vazio>Sem aulas neste dia.</Vazio>
      ) : (
        <div className="space-y-1">
          {aulas.map((a, i) => {
            const d = disciplinaPorId(dados, a.disciplinaId);
            return (
              <div key={a.id} className="flex items-center gap-2 rounded-xl bg-sup2 px-3 py-2">
                <Ponto cor={d ? d.cor : "#9FB6D0"} />
                <span className="flex-1 text-[14px] text-texto">{d ? d.nome : "disciplina apagada"}</span>
                {a.hora && <span className="text-[12px] text-rot">{a.hora}</span>}
                <button className="px-1 text-[13px] text-rot" onClick={() => mover(i, -1)} aria-label="subir">↑</button>
                <button className="px-1 text-[13px] text-rot" onClick={() => mover(i, 1)} aria-label="descer">↓</button>
                <button className="px-1 text-[13px] text-magenta" onClick={() => remover(a.id)} aria-label="remover">×</button>
              </div>
            );
          })}
        </div>
      )}

      {aAcrescentar ? (
        <div className="mt-2 rounded-xl border border-contorno p-3">
          <div className="flex flex-wrap gap-1.5">
            {ativas.map((d) => (
              <button key={d.id} onClick={() => setDisciplinaId(d.id)}
                className={"flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[13px] " +
                  (disciplinaId === d.id ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                style={disciplinaId === d.id ? { background: d.cor } : {}}>
                <Ponto cor={disciplinaId === d.id ? "#fff" : d.cor} /> {d.nome}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <input className="w-24 rounded-lg border border-contorno bg-sup px-2 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
                   placeholder="hora" value={hora} onChange={(e) => setHora(e.target.value)} />
            <Botao tom="forte" onClick={acrescentar}>Juntar</Botao>
            <Botao tom="linha" onClick={() => setAAcrescentar(false)}>Cancelar</Botao>
          </div>
        </div>
      ) : (
        <button className="mt-2 w-full rounded-xl border border-dashed border-contorno py-2 text-[13px] text-sec"
                onClick={() => setAAcrescentar(true)}>
          + Juntar aula
        </button>
      )}

      <div className="mt-4">
        <Rotulo>Extras deste dia</Rotulo>
        <div className="mt-1.5 space-y-1">
          {extras.map((e) => (
            <div key={e.id} className="flex items-center gap-2 rounded-xl bg-sup2 px-3 py-2">
              <span className={"flex-1 text-[14px] " + (e.ativo === false ? "text-rot line-through" : "text-texto")}>
                {e.texto}
              </span>
              <button className="text-[12px] text-sec" onClick={() => alternarExtra(e.id)}>
                {e.ativo === false ? "Retomar" : "Pausar"}
              </button>
              <button className="px-1 text-[13px] text-magenta" onClick={() => removerExtra(e.id)}>×</button>
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
                 placeholder="equipamento, autorização, instrumento…"
                 value={extra} onChange={(e) => setExtra(e.target.value)} />
          <Botao onClick={acrescentarExtra}>Juntar</Botao>
        </div>
      </div>
    </div>
  );
}

function EcraHorario({ dados, hoje, atualizar, largo }) {
  const diaHoje = diaSemana(hoje);
  const inicial = DIAS_UTEIS.includes(diaHoje) ? diaHoje : "seg";
  const [dia, setDia] = useState(inicial);

  if (dados.disciplinas.length === 0) {
    return (
      <Cartao className="px-4 py-6 text-center">
        <div className="text-[15px] text-texto">Primeiro as disciplinas, depois o horário.</div>
        <div className="mt-1 text-[13px] text-sec">Escreve-as no ecrã Escola.</div>
      </Cartao>
    );
  }

  if (largo) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {DIAS_UTEIS.map((d) => (
          <Cartao key={d} className="px-4 py-3.5">
            <Rotulo>{NOME_DIA[d]}</Rotulo>
            <div className="mt-2">
              <ListaDoDia dados={dados} dia={d} atualizar={atualizar} />
            </div>
          </Cartao>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {DIAS_UTEIS.map((d) => (
          <button key={d} onClick={() => setDia(d)}
            className={"flex-1 rounded-xl py-2 text-[13px] font-medium transicao " +
              (dia === d ? "bg-roxo text-white" : "border border-contorno bg-sup text-sec")}>
            {DIA_CURTO[d]}
          </button>
        ))}
      </div>
      <Cartao className="px-4 py-3.5">
        <Rotulo>{NOME_DIA[dia]}</Rotulo>
        <div className="mt-2">
          <ListaDoDia dados={dados} dia={dia} atualizar={atualizar} />
        </div>
      </Cartao>
    </div>
  );
}

/* --------------------------------------------------------------------------
   FOLHA MARCAR
   -------------------------------------------------------------------------- */

function FolhaMarcar({ dados, hoje, atualizar, aoFechar }) {
  const [tipo, setTipo] = useState("teste");
  const [disciplinaId, setDisciplinaId] = useState("");
  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const ativas = disciplinasAtivas(dados);

  const proxima = disciplinaId ? proximaAula(dados, disciplinaId, hoje) : null;

  function guardar() {
    if (!disciplinaId || !data) return;
    atualizar((d) => {
      d.tarefas = [...d.tarefas, {
        id: novoId(), tipo, disciplinaId, data,
        descricao: descricao.trim(), estado: "aberta", criadaEm: hoje,
      }];
    });
    aoFechar();
  }

  return (
    <Folha titulo="Marcar" aoFechar={aoFechar}>
      <Rotulo>O que é</Rotulo>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {Object.keys(TIPOS).map((k) => (
          <button key={k} onClick={() => setTipo(k)}
            className={"rounded-xl border py-2.5 text-[13px] transicao " +
              (tipo === k ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}>
            {TIPOS[k].nome}
          </button>
        ))}
      </div>

      <Rotulo className="mt-5">Disciplina</Rotulo>
      {ativas.length === 0 ? (
        <Vazio>Ainda não há disciplinas escritas.</Vazio>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ativas.map((d) => (
            <button key={d.id} onClick={() => setDisciplinaId(d.id)}
              className={"flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] transicao " +
                (disciplinaId === d.id ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
              style={disciplinaId === d.id ? { background: d.cor } : {}}>
              <Ponto cor={disciplinaId === d.id ? "#fff" : d.cor} /> {d.nome}
            </button>
          ))}
        </div>
      )}

      <Rotulo className="mt-5">Para quando</Rotulo>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {proxima && (
          <button onClick={() => setData(proxima)}
            className={"rounded-full border px-3 py-1.5 text-[13px] " +
              (data === proxima ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}>
            Próxima aula · {dataCurta(proxima)}
          </button>
        )}
        <button onClick={() => setData(somaDias(hoje, 1))}
          className={"rounded-full border px-3 py-1.5 text-[13px] " +
            (data === somaDias(hoje, 1) ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}>
          Amanhã
        </button>
      </div>
      <input type="date" value={data} onChange={(e) => setData(e.target.value)}
        className="mt-2 w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto outline-none focus:border-roxo" />

      <Campo etiqueta="Descrição curta (opcional)" className="mt-5"
        placeholder="páginas 42 e 43, capítulo 3…"
        value={descricao} onChange={(e) => setDescricao(e.target.value)} />

      <Botao tom="forte" onClick={guardar} disabled={!disciplinaId || !data}
        className={"mt-6 w-full " + (!disciplinaId || !data ? "opacity-40" : "")}>
        Guardar
      </Botao>
    </Folha>
  );
}

/* --------------------------------------------------------------------------
   GRÁFICO DA CALIBRAÇÃO
   O eixo central é o acerto. Acima, esperou mais do que teve; abaixo, menos.
   Não mostra a nota: mostra a distância.
   -------------------------------------------------------------------------- */

function pontosDeCalibracao(dados) {
  return dados.tarefas
    .filter((t) => t.previsao && t.notaReal && t.previsao.escala === t.notaReal.escala)
    .sort((a, b) => a.data.localeCompare(b.data));
}

function Grafico({ dados }) {
  const escala = dados.config.escala;
  const todos = pontosDeCalibracao(dados);
  const pontos = todos.filter((t) => t.previsao.escala === escala);
  const noutraEscala = todos.length - pontos.length;

  if (pontos.length === 0) {
    return (
      <Vazio>Ainda não há testes com previsão e nota registadas.</Vazio>
    );
  }

  const L = 320, A = 190, mE = 34, mD = 10, mT = 22, mB = 26;
  const maxAbs = Math.max(3, ...pontos.map((t) => Math.abs(t.previsao.valor - t.notaReal.valor)));
  const meio = mT + (A - mT - mB) / 2;
  const passo = pontos.length > 1 ? (L - mE - mD) / (pontos.length - 1) : 0;
  const escY = ((A - mT - mB) / 2) / maxAbs;

  return (
    <div>
      <svg viewBox={`0 0 ${L} ${A}`} className="w-full" role="img"
           aria-label="Distância entre a nota que esperava e a nota que teve, ao longo do tempo">
        <line x1={mE} y1={mT} x2={mE} y2={A - mB} stroke="#E2E7EF" strokeWidth="1" />
        <line x1={mE} y1={meio} x2={L - mD} y2={meio} stroke="#9FB6D0" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="4" y={mT + 8} fontSize="9" fill="#9FB6D0">esperava</text>
        <text x="4" y={mT + 18} fontSize="9" fill="#9FB6D0">mais</text>
        <text x="4" y={meio + 3} fontSize="9" fill="#9FB6D0">acertou</text>
        <text x="4" y={A - mB - 10} fontSize="9" fill="#9FB6D0">esperava</text>
        <text x="4" y={A - mB} fontSize="9" fill="#9FB6D0">menos</text>

        {pontos.map((t, i) => {
          const d = disciplinaPorId(dados, t.disciplinaId);
          const dif = t.previsao.valor - t.notaReal.valor;
          const x = pontos.length === 1 ? (mE + L - mD) / 2 : mE + i * passo;
          const y = meio - dif * escY;
          return (
            <g key={t.id}>
              <line x1={x} y1={meio} x2={x} y2={y} stroke={d ? d.cor : "#9FB6D0"} strokeWidth="1" opacity="0.35" />
              <circle cx={x} cy={y} r="5" fill={d ? d.cor : "#9FB6D0"} />
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
        {[...new Set(pontos.map((t) => t.disciplinaId))].map((id) => {
          const d = disciplinaPorId(dados, id);
          if (!d) return null;
          return (
            <span key={id} className="flex items-center gap-1.5 text-[11px] text-sec">
              <Ponto cor={d.cor} /> {d.nome}
            </span>
          );
        })}
      </div>
      {noutraEscala > 0 && (
        <div className="mt-2 text-[11px] text-rot">
          {noutraEscala} {noutraEscala === 1 ? "registo ficou" : "registos ficaram"} noutra escala e não aparece{noutraEscala === 1 ? "" : "m"} neste gráfico.
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   RESUMO
   Texto corrido, com denominadores explícitos. Sem índices, sem percentagens,
   sem comentários sobre desempenho. Nunca enviado pela app.
   -------------------------------------------------------------------------- */

function conta(n, singular, plural) {
  return n === 1 ? `1 ${singular}` : `${n} ${plural}`;
}

function mediana(lista) {
  if (!lista.length) return null;
  const s = [...lista].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function gerarResumo(dados, hoje, incluirDescricoes) {
  const L = [];
  const nome = (dados.config.nome || "").trim();
  const desde = dados.criadoEm || hoje;

  L.push("AGENDA ESCOLAR E MOCHILA — RESUMO");
  L.push(nome ? `De ${nome}.` : "");
  L.push(`Gerado a ${dataPorExtenso(hoje)}. Registos desde ${dataPorExtenso(desde)}.`);
  L.push("");

  /* --- por fazer --- */
  const abertas = tarefasAbertas(dados).slice().sort((a, b) => a.data.localeCompare(b.data));
  const passadas = abertas.filter((t) => distanciaDias(hoje, t.data) < 0);
  L.push("POR FAZER");
  if (!passadas.length) {
    L.push("Nada com data já passada.");
  } else {
    passadas.forEach((t) => {
      const d = disciplinaPorId(dados, t.disciplinaId);
      const desc = incluirDescricoes && t.descricao ? ` — ${t.descricao}` : "";
      L.push(`· ${d ? d.nome : "—"}, ${TIPOS[t.tipo].nome.toLowerCase()} de ${dataCurta(t.data)}${desc}`);
    });
  }
  L.push("");

  /* --- o que se aproxima --- */
  const proximos = horizonte(dados, hoje).filter((t) => distanciaDias(hoje, t.data) <= 21);
  L.push("O QUE SE APROXIMA (próximas três semanas)");
  if (!proximos.length) {
    L.push("Nada marcado.");
  } else {
    proximos.forEach((t) => {
      const d = disciplinaPorId(dados, t.disciplinaId);
      const desc = incluirDescricoes && t.descricao ? ` — ${t.descricao}` : "";
      L.push(`· ${TIPOS[t.tipo].nome}, ${d ? d.nome : "—"}, ${dataCurta(t.data)} (${contagem(hoje, t.data).texto})${desc}`);
    });
  }
  L.push("");

  /* --- marcações --- */
  const todas = dados.tarefas;
  const feitas = todas.filter((t) => t.estado === "feita").length;
  const anuladas = todas.filter((t) => t.estado === "anulada").length;
  L.push("MARCAÇÕES");
  L.push(`Ao todo foram marcadas ${conta(todas.length, "coisa", "coisas")}. ` +
    `${conta(feitas, "ficou fechada como feita", "ficaram fechadas como feitas")}, ` +
    `${conta(anuladas, "deixou de contar", "deixaram de contar")} e ` +
    `${conta(abertas.length, "continua aberta", "continuam abertas")}.`);

  const contaPorDisciplina = {};
  todas.forEach((t) => { contaPorDisciplina[t.disciplinaId] = (contaPorDisciplina[t.disciplinaId] || 0) + 1; });
  const ordenadas = Object.keys(contaPorDisciplina)
    .map((id) => ({ id, n: contaPorDisciplina[id], d: disciplinaPorId(dados, id) }))
    .filter((x) => x.d).sort((a, b) => b.n - a.n).slice(0, 3);
  if (ordenadas.length) {
    L.push("Onde se acumula mais: " + ordenadas.map((x) => `${x.d.nome} (${x.n})`).join(", ") + ".");
  }

  const antecedencias = todas
    .filter((t) => TIPOS[t.tipo].horizonte && t.criadaEm)
    .map((t) => distanciaDias(t.criadaEm, t.data)).filter((n) => n >= 0);
  if (antecedencias.length) {
    L.push(`Das ${antecedencias.length} marcações de testes e trabalhos, a antecedência mediana entre escrever e a data foi de ${mediana(antecedencias)} dias.`);
    L.push("(Isto mede quando foi escrito na app, não a antecipação real: em muitas escolas o telemóvel está guardado durante o dia.)");
  }
  L.push("");

  /* --- ritual --- */
  const aberturas = Object.keys(dados.aberturas || {});
  const diasComAulas = aberturas
    .filter((data) => data < hoje)
    .filter((data) => temAulas(dados, somaDias(data, 1)));
  const prontas = diasComAulas.filter((data) => (dados.ritual[data] || {}).pronta).length;
  L.push("RITUAL DA MOCHILA");
  if (!diasComAulas.length) {
    L.push("Ainda não há dias registados.");
  } else {
    L.push(`Preparou a mochila em ${prontas} dos ${diasComAulas.length} dias em que abriu a app e havia aulas no dia seguinte.`);
  }

  const perguntas = aberturas.filter((data) => data < hoje && (dados.ritual[data] || {}).tpc);
  const recusadas = perguntas.filter((data) => dados.ritual[data].tpc === "recusada").length;
  if (perguntas.length) {
    L.push(`Respondeu à pergunta sobre trabalhos de casa em ${conta(perguntas.length, "dia", "dias")}` +
      `${recusadas ? `, ${recusadas === 1 ? "um deles" : `${recusadas} deles`} com «prefiro não dizer»` : ""}.`);
  }
  L.push("");

  /* --- calibração --- */
  if (dados.config.moduloNotas) {
    const pontos = pontosDeCalibracao(dados);
    const testes = todas.filter((t) => t.tipo === "teste" && t.estado !== "anulada").length;
    L.push("CALIBRAÇÃO ENTRE ESPERADO E OBTIDO");
    if (!pontos.length) {
      L.push(`Dos ${testes} testes marcados, nenhum tem ainda previsão e nota registadas.`);
    } else {
      const mais = pontos.filter((t) => t.previsao.valor > t.notaReal.valor).length;
      const menos = pontos.filter((t) => t.previsao.valor < t.notaReal.valor).length;
      const igual = pontos.length - mais - menos;
      L.push(`Em ${pontos.length} dos ${testes} testes marcados registou previsão e nota.`);
      L.push(`Nesses, esperou mais do que teve em ${mais}, esperou menos do que teve em ${menos} e acertou em ${igual}.`);
      const ultimos = pontos.slice(-5);
      if (ultimos.length >= 3) {
        const maisR = ultimos.filter((t) => t.previsao.valor > t.notaReal.valor).length;
        const menosR = ultimos.filter((t) => t.previsao.valor < t.notaReal.valor).length;
        L.push(`Nos últimos ${ultimos.length}: esperou mais em ${maisR}, esperou menos em ${menosR}.`);
      }
    }
    L.push("");

    const finais = (dados.notasFinais || []).filter((n) => n.valor !== "" && n.valor != null);
    if (finais.length) {
      L.push("NOTAS DE FINAL DE PERÍODO");
      const nP = dados.config.periodos === "2" ? 2 : 3;
      const rotulo = nP === 2 ? "semestre" : "período";
      for (let p = 1; p <= nP; p++) {
        const doP = finais.filter((n) => n.periodo === p);
        if (!doP.length) continue;
        L.push(`${p}.º ${rotulo}: ` + doP.map((n) => {
          const d = disciplinaPorId(dados, n.disciplinaId);
          return `${d ? d.nome : "—"} ${n.valor}`;
        }).join("; ") + ".");
      }
      L.push("");
    }
  }

  if (!incluirDescricoes) {
    L.push("(O que foi escrito na descrição de cada trabalho não está incluído.)");
    L.push("");
  }

  L.push("—");
  L.push("Agenda escolar e mochila · " + AUTORIA);
  return L.filter((x, i) => !(x === "" && L[i - 1] === "")).join("\n");
}

/* --------------------------------------------------------------------------
   ECRÃ ESCOLA
   -------------------------------------------------------------------------- */

function EditorDisciplina({ dados, disciplina, atualizar, aoFechar }) {
  const [nome, setNome] = useState(disciplina.nome);
  const [material, setMaterial] = useState("");

  function mudar(campos) {
    atualizar((d) => {
      d.disciplinas = d.disciplinas.map((x) => x.id === disciplina.id ? { ...x, ...campos } : x);
    });
  }
  function juntarMaterial() {
    if (!material.trim()) return;
    mudar({ material: [...(disciplina.material || []), material.trim()] });
    setMaterial("");
  }
  function tirarMaterial(i) {
    mudar({ material: disciplina.material.filter((_, j) => j !== i) });
  }
  function apagar() {
    const usada = dados.tarefas.some((t) => t.disciplinaId === disciplina.id) ||
      DIAS_UTEIS.some((d) => (dados.horario[d] || []).some((a) => a.disciplinaId === disciplina.id));
    if (usada) {
      mudar({ pausada: true });
    } else {
      atualizar((d) => { d.disciplinas = d.disciplinas.filter((x) => x.id !== disciplina.id); });
    }
    aoFechar();
  }

  return (
    <Folha titulo={disciplina.nome} aoFechar={aoFechar}>
      <Campo etiqueta="Nome" value={nome}
        onChange={(e) => { setNome(e.target.value); mudar({ nome: e.target.value }); }} />

      <Rotulo className="mt-5">Cor</Rotulo>
      <div className="mt-2 flex flex-wrap gap-2">
        {CORES.map((c) => (
          <button key={c} onClick={() => mudar({ cor: c })}
            className={"h-8 w-8 rounded-full transicao " + (disciplina.cor === c ? "ring-2 ring-offset-2 ring-texto" : "")}
            style={{ background: c }} aria-label={"cor " + c} />
        ))}
      </div>

      <Rotulo className="mt-5">Material que vem sempre a esta aula</Rotulo>
      <div className="mt-2 space-y-1">
        {(disciplina.material || []).map((m, i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl bg-sup2 px-3 py-2">
            <span className="flex-1 text-[14px] text-texto">{m}</span>
            <button className="px-1 text-[13px] text-magenta" onClick={() => tirarMaterial(i)}>×</button>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
          placeholder="manual, caderno, calculadora…"
          value={material} onChange={(e) => setMaterial(e.target.value)} />
        <Botao onClick={juntarMaterial}>Juntar</Botao>
      </div>

      <div className="mt-6 space-y-2">
        {disciplina.pausada ? (
          <Botao className="w-full" onClick={() => { mudar({ pausada: false }); aoFechar(); }}>
            Retomar esta disciplina
          </Botao>
        ) : (
          <Botao tom="perigo" className="w-full" onClick={apagar}>
            Pausar esta disciplina
          </Botao>
        )}
        <div className="px-1 text-[12px] leading-relaxed text-rot">
          Pausar tira-a das listas mas não apaga o que já ficou registado. Se nunca foi usada,
          desaparece de vez.
        </div>
      </div>
    </Folha>
  );
}

function SeccaoDisciplinas({ dados, atualizar }) {
  const [aEditar, setAEditar] = useState(null);
  const [nova, setNova] = useState("");

  function juntar() {
    if (!nova.trim()) return;
    atualizar((d) => {
      d.disciplinas = [...d.disciplinas, {
        id: novoId(), nome: nova.trim(),
        cor: CORES[d.disciplinas.length % CORES.length], material: [],
      }];
    });
    setNova("");
  }

  const atual = aEditar ? dados.disciplinas.find((d) => d.id === aEditar) : null;

  return (
    <div>
      <div className="space-y-1">
        {dados.disciplinas.map((d) => (
          <button key={d.id} onClick={() => setAEditar(d.id)}
            className="flex w-full items-center gap-2.5 rounded-xl bg-sup2 px-3 py-2.5 text-left transicao active:bg-contorno">
            <Ponto cor={d.cor} />
            <span className={"flex-1 text-[14px] " + (d.pausada ? "text-rot line-through" : "text-texto")}>
              {d.nome}
            </span>
            <span className="text-[11px] text-rot">
              {(d.material || []).length ? `${d.material.length} itens` : "sem material"}
            </span>
            <span className="text-rot">›</span>
          </button>
        ))}
        {dados.disciplinas.length === 0 && <Vazio>Ainda não há disciplinas.</Vazio>}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
          placeholder="Matemática, Português…"
          value={nova} onChange={(e) => setNova(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") juntar(); }} />
        <Botao tom="forte" onClick={juntar}>Juntar</Botao>
      </div>
      {atual && <EditorDisciplina dados={dados} disciplina={atual} atualizar={atualizar} aoFechar={() => setAEditar(null)} />}
    </div>
  );
}

function SeccaoNotas({ dados, atualizar }) {
  const [palavra, setPalavra] = useState("");
  const [erro, setErro] = useState(false);
  const cfg = dados.config;

  function tentar() {
    if (normaliza(palavra) === PALAVRA_NOTAS) {
      atualizar((d) => { d.config = { ...d.config, moduloNotas: true }; });
      setPalavra(""); setErro(false);
    } else { setErro(true); }
  }
  function mudar(campos) {
    atualizar((d) => { d.config = { ...d.config, ...campos } });
  }

  if (!cfg.moduloNotas) {
    return (
      <div>
        <div className="text-[13px] leading-relaxed text-sec">
          Há uma parte desta app que só se abre com uma palavra combinada em consulta.
          Se não a tens, não te falta nada: a app funciona toda sem ela.
        </div>
        <div className="mt-3 flex gap-2">
          <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo"
            placeholder="palavra" value={palavra}
            onChange={(e) => { setPalavra(e.target.value); setErro(false); }}
            onKeyDown={(e) => { if (e.key === "Enter") tentar(); }} />
          <Botao onClick={tentar}>Abrir</Botao>
        </div>
        {erro && <div className="mt-2 text-[12px] text-magenta">Não é essa. Pergunta na consulta.</div>}
      </div>
    );
  }

  const nP = cfg.periodos === "2" ? 2 : 3;
  const rotulo = cfg.periodos === "2" ? "Semestre" : "Período";

  function valorFinal(disciplinaId, periodo) {
    const n = (dados.notasFinais || []).find((x) => x.disciplinaId === disciplinaId && x.periodo === periodo);
    return n ? n.valor : "";
  }
  function porFinal(disciplinaId, periodo, valor) {
    atualizar((d) => {
      const resto = (d.notasFinais || []).filter((x) => !(x.disciplinaId === disciplinaId && x.periodo === periodo));
      d.notasFinais = valor === "" ? resto
        : [...resto, { id: novoId(), disciplinaId, periodo, valor, escala: d.config.escala }];
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <Rotulo>Escala</Rotulo>
        <div className="mt-2 flex gap-2">
          {[["1-5", "1 a 5"], ["0-20", "0 a 20"]].map(([v, t]) => (
            <button key={v} onClick={() => mudar({ escala: v })}
              className={"flex-1 rounded-xl border py-2 text-[13px] " +
                (cfg.escala === v ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] text-rot">
          Cada registo guarda a escala que valia na altura. Mudar aqui não reescreve o passado.
        </div>
      </div>

      <div>
        <Rotulo>A escola funciona por</Rotulo>
        <div className="mt-2 flex gap-2">
          {[["3", "Três períodos"], ["2", "Dois semestres"]].map(([v, t]) => (
            <button key={v} onClick={() => mudar({ periodos: v })}
              className={"flex-1 rounded-xl border py-2 text-[13px] " +
                (cfg.periodos === v ? "border-transparent bg-roxo text-white" : "border-contorno bg-sup text-texto")}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Rotulo>Quanto tempo até perguntar a nota</Rotulo>
        <div className="mt-2 flex items-center gap-2">
          <input type="number" min="1" max="60" value={cfg.diasAteNota}
            onChange={(e) => mudar({ diasAteNota: Number(e.target.value) || 7 })}
            className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-roxo" />
          <span className="text-[13px] text-sec">dias depois do teste</span>
        </div>
      </div>

      <div>
        <Rotulo>Esperado e obtido</Rotulo>
        <div className="mt-2"><Grafico dados={dados} /></div>
      </div>

      <div>
        <Rotulo>Notas de final de {rotulo.toLowerCase()}</Rotulo>
        <div className="mt-2 space-y-1">
          {disciplinasAtivas(dados).map((d) => (
            <div key={d.id} className="flex items-center gap-2 rounded-xl bg-sup2 px-3 py-2">
              <Ponto cor={d.cor} />
              <span className="flex-1 truncate text-[14px] text-texto">{d.nome}</span>
              {Array.from({ length: nP }, (_, i) => i + 1).map((p) => (
                <input key={p} inputMode="numeric" placeholder={String(p)}
                  value={valorFinal(d.id, p)}
                  onChange={(e) => porFinal(d.id, p, e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
                  className="w-10 rounded-lg border border-contorno bg-sup px-1 py-1.5 text-center text-[14px] text-texto placeholder:text-rot outline-none focus:border-roxo" />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] text-rot">
          Uma coluna por {rotulo.toLowerCase()}. Sem médias e sem ordenação por valor: isto não é
          uma caderneta.
        </div>
      </div>

      <Botao tom="linha" className="w-full" onClick={() => mudar({ moduloNotas: false })}>
        Fechar esta parte
      </Botao>
      <div className="px-1 text-[12px] text-rot">Fechar não apaga nada do que já ficou escrito.</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   CÓPIA DE SEGURANÇA
   -------------------------------------------------------------------------- */

function SeccaoCopia({ dados, atualizar, recarregar }) {
  const [colado, setColado] = useState("");
  const [aviso, setAviso] = useState("");

  function exportar() {
    const texto = JSON.stringify(dados, null, 2);
    const b = new Blob([texto], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `agenda-escolar-${hojeLogico()}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setAviso("Ficheiro guardado.");
  }

  async function restaurar(texto) {
    try {
      const d = JSON.parse(texto);
      if (!d || typeof d !== "object" || !("disciplinas" in d)) throw new Error();
      await escreverArquivo(d);
      recarregar();
      setAviso("Restaurado.");
      setColado("");
    } catch (e) {
      setAviso("Esse texto não é uma cópia desta app.");
    }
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
        Tudo o que escreves fica só neste aparelho. Se o telemóvel se perder ou for trocado,
        perde-se. Guardar uma cópia de vez em quando resolve isso.
      </div>
      <Botao className="w-full" onClick={exportar}>Guardar uma cópia</Botao>

      <div>
        <Rotulo>Restaurar</Rotulo>
        <input type="file" accept="application/json,.json" onChange={ficheiro}
          className="mt-2 w-full text-[13px] text-sec file:mr-3 file:rounded-lg file:border file:border-contorno file:bg-sup2 file:px-3 file:py-2 file:text-[13px] file:text-texto" />
        <textarea rows="3" value={colado} onChange={(e) => setColado(e.target.value)}
          placeholder="ou cola aqui o conteúdo da cópia"
          className="mt-2 w-full rounded-xl border border-contorno bg-sup px-3 py-2 text-[13px] text-texto placeholder:text-rot outline-none focus:border-roxo" />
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

/* --------------------------------------------------------------------------
   FOLHA RESUMO
   -------------------------------------------------------------------------- */

function FolhaResumo({ dados, hoje, aoFechar }) {
  const [incluir, setIncluir] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const texto = useMemo(() => gerarResumo(dados, hoje, incluir), [dados, hoje, incluir]);

  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); }
    catch (e) { setCopiado(false); }
  }

  return (
    <Folha titulo="Resumo" aoFechar={aoFechar}>
      <div className="text-[13px] leading-relaxed text-sec">
        Isto é teu. A app não envia nada nem sabe o contacto de ninguém: lês primeiro e
        decides depois se mostras ou envias.
      </div>

      <button onClick={() => setIncluir(!incluir)}
        className="mt-3 flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
        <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
          (incluir ? "border-transparent bg-roxo" : "border-contorno")}>
          {incluir ? "✓" : ""}
        </span>
        <span className="text-[13px] text-texto">
          Incluir o que escrevi na descrição de cada trabalho
          <span className="block text-[12px] text-rot">Por omissão fica de fora. O que escreveste é teu.</span>
        </span>
      </button>

      <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-contorno bg-sup p-3 text-[12.5px] leading-relaxed text-texto">
{texto}
      </pre>

      <Botao tom="forte" className="mt-3 w-full" onClick={copiar}>
        {copiado ? "Copiado" : "Copiar o texto"}
      </Botao>
      <Assinatura className="mt-4 justify-center" />
    </Folha>
  );
}

/* --------------------------------------------------------------------------
   ECRÃ ESCOLA — montagem
   -------------------------------------------------------------------------- */

function EcraEscola({ dados, hoje, atualizar, recarregar }) {
  const [aberta, setAberta] = useState("disciplinas");
  const [resumo, setResumo] = useState(false);
  const alternar = (k) => setAberta((a) => (a === k ? null : k));

  const nAtivas = disciplinasAtivas(dados).length;

  return (
    <div className="space-y-2.5">
      <Seccao titulo="Disciplinas e material"
        resumo={nAtivas ? `${nAtivas} disciplinas` : "por escrever"}
        aberta={aberta === "disciplinas"} aoAlternar={() => alternar("disciplinas")}>
        <SeccaoDisciplinas dados={dados} atualizar={atualizar} />
      </Seccao>

      <Seccao titulo="O momento do dia" resumo={`às ${dados.config.horaRitual}`}
        aberta={aberta === "ritual"} aoAlternar={() => alternar("ritual")}>
        <div className="space-y-4">
          <Campo etiqueta="Como te chamas (opcional, aparece no resumo)"
            value={dados.config.nome}
            onChange={(e) => atualizar((d) => { d.config = { ...d.config, nome: e.target.value }; })} />
          <div>
            <div className="mb-1 text-[12px] text-sec">Hora combinada para preparar a mochila</div>
            <input type="time" value={dados.config.horaRitual}
              onChange={(e) => atualizar((d) => { d.config = { ...d.config, horaRitual: e.target.value }; })}
              className="rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto outline-none focus:border-roxo" />
          </div>
          <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
            Esta app não manda notificações — não as tem. O lembrete aparece aqui dentro, à hora
            combinada. Para funcionar mesmo, vale a pena pôr um alarme no telemóvel à mesma hora.
          </div>
        </div>
      </Seccao>

      <Seccao titulo="Notas"
        resumo={dados.config.moduloNotas ? "aberto" : "fechado"}
        aberta={aberta === "notas"} aoAlternar={() => alternar("notas")}>
        <SeccaoNotas dados={dados} atualizar={atualizar} />
      </Seccao>

      <Seccao titulo="Cópia de segurança" resumo="guardar e restaurar"
        aberta={aberta === "copia"} aoAlternar={() => alternar("copia")}>
        <SeccaoCopia dados={dados} atualizar={atualizar} recarregar={recarregar} />
      </Seccao>

      <Cartao className="px-4 py-4">
        <Rotulo>Para a consulta</Rotulo>
        <div className="mt-1.5 text-[13px] text-sec">
          Um texto com o que está por fazer, o que aí vem e como têm corrido as últimas semanas.
        </div>
        <Botao tom="forte" className="mt-3 w-full" onClick={() => setResumo(true)}>Fazer o resumo</Botao>
      </Cartao>

      {resumo && <FolhaResumo dados={dados} hoje={hoje} aoFechar={() => setResumo(false)} />}
    </div>
  );
}

/* --------------------------------------------------------------------------
   ÍCONE DA APP
   Quadrado branco, cantos a 22% da largura, traço a cerca de 11%.
   Símbolo: uma mochila reduzida ao corpo e à asa. Legível a 60 píxeis.
   -------------------------------------------------------------------------- */

function Icone({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="22" fill="#FFFFFF" />
      {/* O desenho à mão da autora, vetorizado. Ver icone.py. */}
      <g transform="translate(22.14 12.00) scale(0.18269)" fill="#7B5BD6" fillRule="evenodd">
        <path d="M136.0 412.0C129.7 411.0 122.3 409.7 119.5 409.1C116.8 408.4 113.6 408.1 112.4 408.4C111.3 408.7 108.9 408.5 107.1 408.0C105.3 407.5 99.3 406.6 93.9 406.0C88.5 405.4 82.1 404.1 79.8 403.1C77.4 402.1 73.2 400.5 70.5 399.5C64.2 397.2 53.6 387.3 51.9 382.1C51.2 380.1 50.7 373.3 50.7 366.5C50.8 352.8 50.6 352.4 44.1 355.2C36.4 358.6 23.5 356.2 16.6 350.1C12.4 346.4 8.2 332.0 4.1 306.7C2.3 295.8 1.7 257.6 2.9 228.5C5.5 165.2 14.4 131.4 34.5 108.5C44.0 97.7 64.5 86.9 72.7 88.5C76.2 89.1 76.5 88.9 85.9 79.0C91.1 73.4 96.6 68.2 98.0 67.5C99.5 66.7 102.5 64.6 104.8 62.7C107.1 60.7 113.9 56.4 119.9 53.0C132.3 46.0 133.2 45.2 134.9 39.0C141.9 14.6 159.2 2.7 188.0 2.7C209.5 2.7 219.0 7.4 226.2 22.0C228.9 27.2 231.0 32.7 231.0 34.1C231.0 37.4 232.4 38.5 237.5 39.5C258.5 43.2 279.5 55.7 287.8 69.3C298.1 86.1 304.6 116.7 302.5 138.9C301.5 149.8 299.8 172.6 299.5 180.0C299.3 184.1 298.7 197.4 298.1 209.5C297.4 222.6 297.2 246.8 297.6 269.5C298.2 311.7 297.1 330.6 292.9 349.0C292.2 352.0 291.8 357.9 291.9 362.0C292.9 396.5 284.2 405.2 247.6 407.0C230.8 407.9 218.7 409.0 189.5 412.5C173.5 414.5 150.5 414.2 136.0 412.0ZM195.5 399.5C204.8 398.6 218.9 397.3 226.7 396.5C234.5 395.7 244.9 395.0 249.7 395.0C262.5 395.0 274.0 388.7 274.0 381.8C274.0 380.7 274.9 376.0 276.0 371.4C277.6 364.7 278.0 360.4 277.8 349.8C277.6 341.4 278.2 331.0 279.3 321.5C280.7 309.9 281.3 297.2 281.6 266.0C281.9 227.0 282.7 205.1 285.1 162.7C285.8 151.1 286.0 137.1 285.6 128.7C285.2 120.9 284.8 113.4 284.8 112.0C284.8 106.8 282.6 97.3 280.3 92.8C279.1 90.2 278.0 86.8 278.0 85.1C278.0 77.5 260.2 61.0 252.0 61.0C250.8 61.0 248.7 60.4 247.2 59.6C245.7 58.9 242.9 58.0 240.9 57.6C238.9 57.2 234.4 55.8 231.0 54.4C221.9 50.7 187.2 50.7 165.0 54.5C160.3 55.3 153.4 56.2 149.5 56.6C143.0 57.2 142.2 57.6 136.8 62.3C124.4 73.3 114.2 89.1 110.9 102.5C110.2 105.3 108.6 110.7 107.4 114.6C102.6 129.0 99.5 166.8 97.6 231.0C97.3 240.6 96.5 251.6 95.9 255.3C95.0 260.6 95.1 263.2 96.0 266.6C96.8 269.5 97.0 272.6 96.5 275.8C96.0 278.4 95.6 284.6 95.5 289.5C95.4 294.4 95.0 302.3 94.6 307.0C91.8 341.3 92.2 377.7 95.6 384.2C97.0 386.9 105.6 392.6 109.5 393.4C110.6 393.7 115.0 394.6 119.2 395.5C123.5 396.5 127.7 396.9 128.6 396.6C129.5 396.2 131.5 396.7 132.9 397.7C135.7 399.5 165.1 402.2 174.0 401.4C176.5 401.2 186.2 400.3 195.5 399.5ZM79.7 376.2C79.9 360.1 80.8 314.8 81.3 295.0C81.5 285.4 82.2 276.4 82.7 275.0C83.5 273.2 83.4 269.7 82.7 263.7C81.9 257.1 81.9 253.2 82.9 247.5C83.6 243.3 83.9 237.6 83.5 234.7C83.1 231.9 83.5 221.4 84.3 211.5C85.1 201.6 85.8 188.8 85.9 183.0C86.4 155.4 90.2 120.3 94.2 108.0C97.0 99.3 100.8 89.4 103.2 84.7C106.2 78.6 104.8 78.2 99.1 83.5C88.4 93.6 80.8 107.8 77.6 124.0C76.6 128.7 75.5 134.1 74.9 136.1C74.4 138.1 74.0 147.8 73.9 157.6C73.8 180.7 72.5 215.5 71.1 229.5C68.9 253.0 65.2 364.5 66.4 372.4C67.0 376.3 68.1 378.3 71.7 382.1C78.7 389.6 79.5 389.1 79.7 376.2ZM120.5 359.5C112.2 355.8 105.4 345.9 102.9 334.2C101.4 326.8 102.3 302.4 104.5 295.5C105.3 292.8 106.5 286.9 107.1 282.5C107.6 278.1 108.8 272.0 109.6 269.1C110.5 266.1 110.9 262.3 110.6 260.8C109.9 257.2 112.6 254.3 117.2 253.6C119.0 253.3 124.1 252.5 128.5 251.8C153.4 247.7 233.8 251.7 244.9 257.5C263.3 267.2 267.5 303.4 253.6 332.6C243.7 353.4 229.7 359.7 192.0 360.6C128.3 362.0 125.9 362.0 120.5 359.5ZM218.5 345.8C232.0 342.1 235.1 339.8 240.0 329.4C251.2 305.9 249.9 275.6 237.3 269.2C223.6 262.2 132.1 260.7 125.4 267.4C123.7 269.1 122.0 277.2 122.0 283.5C122.0 286.9 121.0 291.9 119.5 296.3C115.7 307.0 115.7 325.5 119.4 335.4C124.7 349.4 123.2 349.0 171.0 348.6C208.1 348.2 209.8 348.1 218.5 345.8ZM42.0 342.9C51.5 339.8 51.5 339.8 51.8 334.6C52.2 328.5 50.9 326.9 46.7 328.1C42.8 329.2 37.8 328.4 32.8 325.9C21.8 320.3 18.1 298.5 21.8 260.0C22.5 252.6 23.7 238.6 24.5 229.0C29.7 164.3 37.1 143.0 54.4 143.0C59.0 143.0 59.7 141.8 61.6 130.9C62.5 125.7 64.5 117.7 66.0 113.0C67.6 108.3 68.5 104.2 68.2 103.8C65.7 101.3 51.2 109.8 42.9 118.7C28.5 134.0 19.8 163.7 16.5 209.0C15.1 228.6 14.3 294.1 15.5 296.0C15.8 296.5 16.7 301.7 17.5 307.7C20.9 332.3 24.6 342.9 30.5 344.3C34.2 345.2 35.5 345.0 42.0 342.9ZM159.4 337.1C149.9 330.8 146.6 328.0 143.6 323.7C130.9 305.3 147.5 282.8 165.2 294.5C169.3 297.2 169.3 297.2 174.3 295.6C183.7 292.5 194.5 294.6 198.4 300.1C201.7 304.9 198.8 321.5 194.1 324.4C193.5 324.8 191.5 327.5 189.6 330.3C185.2 337.2 176.7 345.0 173.7 345.0C172.4 345.0 166.0 341.4 159.4 337.1ZM174.7 324.2C183.8 313.2 185.5 310.1 183.7 308.3C182.1 306.7 181.6 306.8 175.1 309.9C167.1 313.8 166.3 313.7 162.4 307.9C158.4 302.1 156.8 301.2 153.6 303.3C148.0 307.0 151.5 316.2 161.5 324.1C169.0 330.1 169.9 330.1 174.7 324.2ZM51.6 312.9C52.3 312.3 52.9 303.9 53.3 289.8C54.0 266.1 56.2 230.4 57.9 215.5C59.5 201.0 60.3 159.3 59.0 158.5C55.0 156.0 45.0 178.0 45.0 189.1C45.0 190.6 44.4 194.7 43.6 198.2C41.0 209.5 35.9 270.8 36.0 290.1C36.0 310.6 42.4 320.0 51.6 312.9ZM217.4 298.6C214.8 296.0 214.0 294.3 214.0 291.7C214.0 287.0 212.8 286.4 203.0 285.6C198.3 285.3 189.3 284.6 183.0 284.1C176.7 283.5 163.0 283.1 152.7 283.1C132.8 283.0 129.3 282.3 127.0 278.1C125.6 275.4 126.7 273.2 130.2 271.4C134.4 269.2 175.7 269.4 198.1 271.6C207.1 272.5 216.3 273.0 218.6 272.6C227.2 271.5 236.8 278.6 235.5 285.2C232.4 300.9 225.1 306.3 217.4 298.6ZM159.0 35.5C167.1 20.3 191.6 17.0 201.2 29.8C205.9 35.9 213.1 38.5 214.6 34.6C215.8 31.5 208.8 20.8 204.1 18.4C186.9 9.8 157.2 19.6 152.9 35.2C150.9 42.8 155.0 43.0 159.0 35.5Z" />
      </g>
    </svg>
  );
}

/* --------------------------------------------------------------------------
   ARRANQUE
   -------------------------------------------------------------------------- */

function Arranque({ aoComecar }) {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-[420px] flex-col justify-center px-5 py-10">
      <div className="flex items-center gap-3">
        <Icone className="h-14 w-14 shrink-0 rounded-[14px] border border-contorno" />
        <div>
          <div className="text-[20px] font-semibold leading-tight text-texto">Agenda escolar<br />e mochila</div>
        </div>
      </div>

      <div className="mt-7 space-y-4 text-[14px] leading-relaxed text-texto">
        <p>
          Isto serve para saberes o que tens de levar amanhã e o que aí vem, sem ninguém
          ter de te perguntar.
        </p>
        <p>
          <span className="font-semibold">Não manda notificações.</span> Não as tem. O lembrete
          aparece aqui dentro, à hora combinada — por isso vale a pena combinarmos um alarme no
          telemóvel à mesma hora, para te lembrares de abrir.
        </p>
        <p>
          Tudo o que escreves fica <span className="font-semibold">só neste telemóvel</span>.
          Ninguém recolhe nada e nada é enviado. Junta a app ao ecrã principal do telemóvel:
          além de ser mais fácil de abrir, é assim que os dados ficam seguros.
        </p>
        <p className="text-sec">
          Não há área de pais. O resumo para a consulta é feito por ti, quando quiseres, e és
          tu que decides a quem o mostras.
        </p>
      </div>

      <Botao tom="forte" className="mt-8 w-full" onClick={aoComecar}>Começar</Botao>
      <Assinatura className="mt-8 justify-center" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   NAVEGAÇÃO
   -------------------------------------------------------------------------- */

const ECRAS = [
  { id: "hoje", nome: "Hoje" },
  { id: "semana", nome: "Semana" },
  { id: "horario", nome: "Horário" },
  { id: "escola", nome: "Escola" },
];

function Barra({ ecra, irPara, aoMarcar }) {
  const esquerda = ECRAS.slice(0, 2), direita = ECRAS.slice(2);
  const item = (e) => (
    <button key={e.id} onClick={() => irPara(e.id)}
      className={"flex-1 py-2.5 text-[12px] font-medium transicao " +
        (ecra === e.id ? "text-roxo" : "text-rot")}>
      {e.nome}
    </button>
  );
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-contorno bg-sup/95 backdrop-blur"
         style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="mx-auto flex max-w-[520px] items-center px-2">
        {esquerda.map(item)}
        <button onClick={aoMarcar}
          className="-mt-5 mx-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-roxo text-[22px] leading-none text-white shadow-lg transicao active:scale-95"
          aria-label="Marcar">+</button>
        {direita.map(item)}
      </div>
    </nav>
  );
}

/* --------------------------------------------------------------------------
   APLICAÇÃO
   -------------------------------------------------------------------------- */

function App() {
  const [dados, setDados] = useState(null);
  const [ecra, setEcra] = useState("hoje");
  const [marcar, setMarcar] = useState(false);
  const [janela, setJanela] = useState(typeof window !== "undefined" ? window.innerWidth : 360);
  const hoje = hojeLogico();
  const carregado = useRef(false);

  useEffect(() => {
    (async () => {
      const d = await lerArquivo();
      d.aberturas = { ...(d.aberturas || {}), [hoje]: true };
      setDados(d);
      carregado.current = true;
      await escreverArquivo(d);
    })();
  }, []);

  useEffect(() => {
    const r = () => setJanela(window.innerWidth);
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);

  function atualizar(mutador) {
    setDados((anterior) => {
      const d = { ...anterior };
      mutador(d);
      escreverArquivo(d);
      return d;
    });
  }

  async function recarregar() {
    const d = await lerArquivo();
    setDados(d);
  }

  if (!dados) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-[14px] text-rot">A abrir…</div>;
  }

  if (!dados.config.arranqueVisto) {
    return <Arranque aoComecar={() => atualizar((d) => { d.config = { ...d.config, arranqueVisto: true }; })} />;
  }

  const podeLargo = janela >= 900;
  const largo = podeLargo && dados.config.ecraLargo;

  const conteudo = {
    hoje: <EcraHoje dados={dados} hoje={hoje} atualizar={atualizar} irPara={setEcra} />,
    semana: <EcraSemana dados={dados} hoje={hoje} atualizar={atualizar} />,
    horario: <EcraHorario dados={dados} hoje={hoje} atualizar={atualizar} largo={largo} />,
    escola: <EcraEscola dados={dados} hoje={hoje} atualizar={atualizar} recarregar={recarregar} />,
  }[ecra];

  const duasColunas = largo && (ecra === "hoje" || ecra === "semana" || ecra === "escola");

  return (
    <div className="min-h-[100dvh] bg-fundo pb-24">
      <header className="border-b border-contorno bg-sup">
        <div className={"mx-auto flex items-center gap-3 px-4 py-3 " + (largo ? "max-w-[1100px]" : "max-w-[520px]")}>
          <Icone className="h-9 w-9 shrink-0 rounded-[9px] border border-contorno" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-texto">Agenda escolar e mochila</div>
            <Assinatura />
          </div>
          {podeLargo && (
            <button
              onClick={() => atualizar((d) => { d.config = { ...d.config, ecraLargo: !d.config.ecraLargo }; })}
              className="shrink-0 rounded-lg border border-contorno px-2.5 py-1.5 text-[12px] text-sec">
              {largo ? "Ecrã estreito" : "Ecrã largo"}
            </button>
          )}
        </div>
      </header>

      <main className={"mx-auto px-4 py-4 " + (largo ? "max-w-[1100px]" : "max-w-[520px]")}>
        <div className={duasColunas ? "colunas" : ""}>{conteudo}</div>
      </main>

      <footer className={"mx-auto px-4 pb-6 " + (largo ? "max-w-[1100px]" : "max-w-[520px]")}>
        <Assinatura className="justify-center" />
        <div className="mt-1 text-center text-[11px] text-rot">versão {VERSAO}</div>
      </footer>

      <Barra ecra={ecra} irPara={setEcra} aoMarcar={() => setMarcar(true)} />

      {marcar && (
        <FolhaMarcar dados={dados} hoje={hoje} atualizar={atualizar} aoFechar={() => setMarcar(false)} />
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);
