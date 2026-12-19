/* =============================================================================
   O meu espaço seguro — Ricardina Correia, Psicologia Pediátrica
   Ferramenta (não instrumento): os dados ficam no aparelho; nada é enviado
   automaticamente; a partilha é um texto legível, escolhido e enviado pela jovem.
   Ver README.md para as decisões que não se revertem.
   ============================================================================= */

const { useState, useEffect, useRef } = React;

const CHAVE = {
  plano: "espaco-seguro:plano",
  eps: "espaco-seguro:episodios",
  rasc: "espaco-seguro:rascunho",
  largo: "espaco-seguro:largo",
};
const ASSINATURA = "O meu espaço seguro · Ricardina Correia · Psicologia Pediátrica";
const SENTIDOS = ["5 coisas que consigo ver", "4 coisas que consigo ouvir", "3 coisas que consigo cheirar"];
const GATILHOS = [
  { v: "Crítica pessoal", t: "Critiquei-me" },
  { v: "Crítica externa", t: "Senti-me criticada" },
  { v: "Outro / não sei", t: "Outro / não sei" },
];
const RESULTADOS = [
  "Não me magoei e consegui gerir a vontade.",
  "Não me magoei, mas continuo com vontade.",
  "Acabei por me magoar.",
  "Ainda não sei / prefiro não responder.",
];
const INCLUIR_BASE = { onde: true, sinais: true, gat: true, sit: false, passos: true, res: true, aju: false };

/* ------------------------------------------------------------------ plano base
   Ponto de partida: pode ser mudado em «Editar o meu plano».
   {nome} é substituído pelo nome do contacto. */
const PLANO_BASE = () => ({
  versao: 1,
  contacto: "Ricardina",
  mensagem:
    "Olá {nome}. Estou a ter vontade de me magoar e preciso de apoio. Já tentei algumas estratégias do meu plano de segurança.",
  gatilho: "É mais provável quando me critico ou sinto que alguém me critica.",
  sinais: [
    { id: "s1", t: "Sinto que não tenho valor" },
    { id: "s2", t: "Sinto vontade de me castigar" },
    { id: "s3", t: "Sinto que está tudo a pesar muito" },
  ],
  home: [
    { id: "c1", i: "🎧", t: "Ouvir música poderosa", d: "Escolho música que me dá energia e me ajuda a mudar a vibe." },
    {
      id: "c2", i: "🤝", t: "Ir para junto de alguém ou ligar a alguém",
      d: "Vou para a companhia de alguém, como a minha irmã. Se estiver sozinha em casa, ligo ao pai ou à mãe. Não preciso de explicar tudo para pedir companhia.",
    },
    {
      id: "c3", i: "💬", t: "Enviar um WhatsApp à {nome}", tipo: "msg",
      d: "Se a vontade continuar, digo-lhe que preciso de ajuda. Se estiver em perigo, procuro ajuda imediata sem esperar pela resposta.",
    },
  ],
  school: [
    { id: "e1", i: "👁️", t: "Fazer a técnica 5–4–3", tipo: "sentidos", d: "Volto a focar a atenção no que me rodeia." },
    { id: "e2", i: "🚪", t: "Pedir para sair da sala", d: "Peço ao professor para sair da sala e ir para um local seguro, onde esteja um adulto." },
    {
      id: "e3", i: "🤝", t: "Contactar alguém",
      d: "Procuro um adulto de confiança na escola ou contacto alguém que me possa ajudar. Fico acompanhada se a vontade continuar.",
    },
  ],
});

/* ------------------------------------------------------------------ utilitários */
const cx = (...a) => a.filter(Boolean).join(" ");
const uid = () => "n" + Math.random().toString(36).slice(2, 8);
const subst = (txt, nome) => String(txt || "").split("{nome}").join((nome || "").trim() || "a minha psicóloga");
const LOCAIS = { home: "Em casa", school: "Na escola", other: "Noutro local" };

const arm = {
  async ler(k, def) {
    try {
      const r = await window.storage.get(k);
      return r && r.value != null ? JSON.parse(r.value) : def;
    } catch (e) { return def; }
  },
  async gravar(k, v) {
    try { await window.storage.set(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  },
  async apagar(k) { try { await window.storage.delete(k); } catch (e) {} },
};

/* aceita só planos com a forma certa; o resto repõe-se a partir da base */
function normalizarPlano(p) {
  const b = PLANO_BASE();
  if (!p || typeof p !== "object") return b;
  const lista = (x, base) =>
    Array.isArray(x)
      ? x.filter((o) => o && typeof o === "object").map((o) => ({
          id: String(o.id || uid()), i: String(o.i || "✨"), t: String(o.t || ""), d: String(o.d || ""),
          tipo: o.tipo === "msg" || o.tipo === "sentidos" ? o.tipo : undefined, p: !!o.p,
        }))
      : base;
  return {
    versao: 1,
    contacto: typeof p.contacto === "string" ? p.contacto : b.contacto,
    mensagem: typeof p.mensagem === "string" ? p.mensagem : b.mensagem,
    gatilho: typeof p.gatilho === "string" ? p.gatilho : b.gatilho,
    sinais: Array.isArray(p.sinais)
      ? p.sinais.filter((o) => o && typeof o === "object").map((o) => ({ id: String(o.id || uid()), t: String(o.t || ""), p: !!o.p }))
      : b.sinais,
    home: lista(p.home, b.home),
    school: lista(p.school, b.school),
  };
}

function textoResumo(r) {
  const i = r.inc;
  const L = [`Olá ${r.contacto || "psicóloga"}, partilho o registo de um episódio.`, `Data e hora: ${r.date}`];
  if (i.onde) L.push("Local: " + r.onde);
  if (i.sinais) L.push("Sinais: " + (r.sinais.join("; ") || "Não indicado"));
  if (i.gat) L.push("Possíveis desencadeantes: " + (r.gat.join("; ") || "Não indicado"));
  if (i.sit && r.sit) L.push("O que estava a acontecer: " + r.sit);
  if (i.passos && r.total > 0) {
    L.push(`Passos do plano que usei: ${r.feitos.length} de ${r.total}` + (r.feitos.length ? " (" + r.feitos.join("; ") + ")" : ""));
    if (r.sentidos.length) L.push("Técnica 5–4–3: " + r.sentidos.join("; "));
  }
  if (i.res) L.push("Como ficou a vontade de me magoar: " + r.res);
  if (i.aju && r.aju) L.push("O que ajudou / de que preciso: " + r.aju);
  L.push("", "Escrevi este texto e só inclui o que escolhi partilhar. Os passos assinalados mostram o que usei, não o que devia ter feito.", ASSINATURA);
  return L.join("\n");
}

function abrirWhatsApp(t) {
  window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener,noreferrer");
}

/* ------------------------------------------------------------------ peças pequenas */
function Rotulo({ children, className }) {
  return (
    <div className={cx("text-[11px] font-bold uppercase tracking-[0.18em] text-rot", className)}>{children}</div>
  );
}

function Botao({ children, onClick, tom = "base", className, tipo = "button", disabled }) {
  const tons = {
    base: "bg-viol text-white",
    suave: "bg-lav text-viol",
    verde: "bg-[#19765d] text-white",
    neutro: "bg-[#EEF0F5] text-sec",
    perigo: "bg-perigobtn text-white",
  };
  return (
    <button
      type={tipo} onClick={onClick} disabled={disabled}
      className={cx("transicao min-h-[46px] rounded-xl px-4 py-2.5 text-[15px] font-bold hover:brightness-95 disabled:opacity-50", tons[tom], className)}
    >
      {children}
    </button>
  );
}

function Campo({ id, rotulo, children }) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold text-texto">{rotulo}</label>
      {children}
    </div>
  );
}

const entrada = "w-full rounded-xl border border-contorno bg-[#FCFCFE] p-3 text-[16px] text-texto";

function Cabecalho({ vista, ir, largo, setLargo }) {
  return (
    <header className="mb-4 flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-center gap-3">
        <img src={LOGO} alt="" width="48" height="38" className="h-[38px] w-[48px] rounded-xl bg-white object-contain p-1 shadow-sm" />
        <div className="leading-tight">
          <div className="text-[15px] font-bold tracking-[0.015em] text-[#40336b]">O meu espaço seguro</div>
          <div className="text-[12px] text-sec">Ricardina Correia · Psicologia Pediátrica</div>
        </div>
        <button
          type="button" onClick={() => setLargo(!largo)} aria-pressed={largo}
          className="transicao ml-auto hidden rounded-lg border border-contorno bg-white px-2.5 py-1.5 text-[12px] font-bold text-sec acima:inline-flex"
        >
          {largo ? "Ecrã normal" : "Ecrã largo"}
        </button>
      </div>
      <nav aria-label="Navegação" className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-[#e6e2f0] bg-white/70 p-1.5">
        {[["ajuda", "Preciso de ajuda"], ["registo", "O meu registo"]].map(([v, t]) => (
          <button
            key={v} type="button" onClick={() => ir(v)} aria-current={vista === v ? "page" : undefined}
            className={cx("transicao min-h-[45px] rounded-xl px-2 text-[15px] font-bold", vista === v ? "bg-viol text-white shadow" : "text-[#5e5770]")}
          >
            {t}
          </button>
        ))}
      </nav>
    </header>
  );
}

function Rodape() {
  return (
    <footer className="mt-5 px-3 text-center text-[13px] text-sec">
      <div className="mb-2 flex items-center justify-center gap-2">
        <img src={LOGO} alt="" width="34" height="27" className="h-[27px] w-[34px] object-contain opacity-90" />
        <span className="font-semibold">Ricardina Correia · Psicologia Pediátrica</span>
      </div>
      O plano é um apoio; em perigo imediato, procuro ajuda de emergência (112).
    </footer>
  );
}

/* ------------------------------------------------------------------ passo do plano */
function Passo({ passo, n, feito, atual, nome, sentidos, setSentido, alternar }) {
  const caixa = cx(
    "rounded-[19px] border p-4 transicao",
    feito ? "border-[#bfdfd1] bg-[#eef8f3]" : atual ? "border-2 border-[#9481cd] bg-[#f7f3ff]" : "border-[#e4e0ed] bg-[#fbfaff]"
  );
  return (
    <div className={caixa}>
      <label className="grid cursor-pointer grid-cols-[44px_1fr_28px] items-center gap-3 max-[520px]:grid-cols-[36px_1fr_24px] max-[520px]:gap-2.5">
        <span aria-hidden="true" className={cx("grid h-11 w-11 place-items-center rounded-[14px] text-[24px] max-[520px]:h-9 max-[520px]:w-9 max-[520px]:text-[20px]", feito ? "bg-[#d7ede2]" : "bg-lav")}>{passo.i || "✨"}</span>
        <span>
          <b className="block text-[19px] leading-[1.23] tracking-[-0.02em] max-[520px]:text-[17px]">{n}. {subst(passo.t, nome)}</b>
          {passo.d && <span className="mt-1.5 block text-[16px] leading-[1.46] text-[#515e72] max-[520px]:text-[15px]">{subst(passo.d, nome)}</span>}
        </span>
        <input type="checkbox" checked={feito} onChange={(e) => alternar(passo.id, e.target.checked)} className="h-[25px] w-[25px] accent-[#237c65]" aria-label={"Feito: " + subst(passo.t, nome)} />
      </label>
      {passo.tipo === "sentidos" && (
        <div className="mt-3 grid gap-2 pl-[56px] max-[520px]:pl-[45px]">
          {SENTIDOS.map((s, j) => (
            <label key={s} className="flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[#e4e1ee] bg-white px-3 py-2.5 text-[16px] max-[520px]:text-[14px]">
              <input type="checkbox" checked={!!sentidos[j]} onChange={(e) => setSentido(j, e.target.checked, passo.id)} className="h-[21px] w-[21px] accent-[#237c65]" />
              {s}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ vista: ajuda */
function VistaAjuda({ plano, local, escolher, checks, setChecks, sentidos, setSentidos, largo, ir, rascunho, guardarRascunho, recomecar, msgRascunho }) {
  const passos = local === "home" || local === "school" ? plano[local].filter((p) => !p.p && p.t.trim()) : [];
  const feitos = passos.filter((p) => checks[p.id]).length;
  const prox = passos.findIndex((p) => !checks[p.id]);
  const nome = plano.contacto;
  const sinais = plano.sinais.filter((s) => !s.p && s.t.trim());

  const alternar = (id, v) => setChecks({ ...checks, [id]: v });
  const setSentido = (j, v, id) => {
    const novos = sentidos.map((x, k) => (k === j ? v : x));
    setSentidos(novos);
    setChecks({ ...checks, [id]: novos.every(Boolean) });
  };

  const cartaoEsq = "acima:col-start-1";
  const duas = largo ? "acima:grid acima:grid-cols-2 acima:gap-x-6 acima:items-start" : "";

  return (
    <main>
      <article className="overflow-hidden rounded-[29px] border border-[#e5e0ee] bg-white shadow-[0_15px_44px_#39335d13]">
        <section className="flex min-h-[149px] items-center justify-between gap-1 bg-gradient-to-br from-[#5b4aa4] via-[#7564b6] to-[#8373bf] px-[19px] py-[22px] text-white min-[521px]:min-h-[175px] min-[521px]:gap-5 min-[521px]:p-7">
          <div>
            <p className="m-0 text-[13px] font-semibold text-[#ede8ff] min-[521px]:text-[14px]">O meu cartão de segurança</p>
            <h1 className="my-1 mb-2.5 text-[30px] font-bold leading-[1.13] tracking-[-0.04em] min-[521px]:text-[39px]">Um passo de cada vez.</h1>
            <p className="m-0 max-w-[450px] text-[15px] leading-[1.45] text-[#f5f1ff] min-[521px]:text-[16px]">Não tenho de enfrentar isto sozinha. Posso pedir ajuda, agora.</p>
          </div>
          <div aria-hidden="true" className="relative grid h-[83px] w-[76px] flex-none place-items-center min-[521px]:h-[126px] min-[521px]:w-[126px]">
            <span className="absolute -right-3 -top-2 h-[95px] w-[95px] rounded-full bg-white/15 min-[521px]:-right-[18px] min-[521px]:-top-4 min-[521px]:h-[145px] min-[521px]:w-[145px]" />
            <span className="absolute -bottom-0.5 -left-2.5 h-[66px] w-[66px] rounded-full bg-[#c9e9d26c] min-[521px]:-bottom-1 min-[521px]:-left-2 min-[521px]:h-[94px] min-[521px]:w-[94px]" />
            <span className="relative -rotate-[9deg] text-[46px] leading-none text-[#f9f1ff] drop-shadow min-[521px]:text-[61px]">♥</span>
          </div>
        </section>

        <div className={cx("px-[15px] pb-[19px] pt-[18px] min-[521px]:px-[26px] min-[521px]:pb-[26px] min-[521px]:pt-6", duas)}>
          <div className={cartaoEsq}>
            <h2 className="m-0 text-[21px] font-bold tracking-[-0.03em] min-[521px]:text-[23px]">Onde estou agora?</h2>
            <p className="mb-4 mt-1 text-[15px] text-sec">Escolho o meu plano.</p>
            <div role="group" aria-label="Local do episódio" className="my-3.5 grid grid-cols-2 gap-3">
              {[["home", "🏠", "Em casa", "Música e companhia", "bg-lav2 text-[#4b378b]", "outline-[#765fc1]"], ["school", "🎒", "Na escola", "5–4–3 e pedir ajuda", "bg-menta text-mentaesc", "outline-[#247d6b]"]].map(([v, e, t, s, cor, out]) => (
                <button
                  key={v} type="button" aria-pressed={local === v} onClick={() => escolher(v)}
                  className={cx("transicao flex min-h-[117px] flex-col items-start gap-0.5 rounded-[20px] border-2 border-transparent p-3.5 text-left min-[521px]:min-h-[132px] min-[521px]:p-[17px]", cor, local === v && "border-white outline outline-2 outline-offset-2 " + out)}
                >
                  <span aria-hidden="true" className="mb-1.5 text-[27px] leading-none min-[521px]:text-[33px]">{e}</span>
                  <b className="text-[18px] tracking-[-0.025em] min-[521px]:text-[21px]">{t}</b>
                  <small className="text-[13px] opacity-90 min-[521px]:text-[14px]">{s}</small>
                </button>
              ))}
            </div>

            <aside id="emergencia" className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-perigobg p-3.5">
              <div>
                <strong className="block text-[15px] text-perigo min-[521px]:text-[16px]">Se não me sinto em segurança</strong>
                <p className="my-1 text-[13px] text-[#70424b] min-[521px]:text-[14px]">Procuro já um adulto de confiança, fico acompanhada e afasto-me de objetos que me possam magoar. Em perigo imediato ou lesão grave, ligo 112. Não espero pelo WhatsApp.</p>
              </div>
              <a href="tel:112" className="inline-flex flex-none items-center gap-2 whitespace-nowrap rounded-xl bg-perigobtn px-3 py-2.5 text-[14px] font-bold text-white no-underline">☎ 112</a>
            </aside>
          </div>

          {passos.length > 0 && (
            <div id="plano" className={cx("subir", largo && "acima:col-start-2 acima:row-span-3 acima:row-start-1")}>
              <div className="mb-2 mt-1 flex items-center justify-between gap-2.5">
                <h3 className="m-0 text-[19px] font-bold tracking-[-0.025em] min-[521px]:text-[22px]">{local === "home" ? "O meu plano em casa" : "O meu plano na escola"}</h3>
                <span aria-live="polite" className="text-[14px] font-semibold text-[#64528e]">{feitos} de {passos.length} passos</span>
              </div>
              <div className="mb-[18px] h-1.5 overflow-hidden rounded-full bg-[#e8e4f1]">
                <div className="h-full rounded-full bg-[#7d68c5] transition-[width] duration-200" style={{ width: (feitos / passos.length) * 100 + "%" }} />
              </div>
              <div className="grid gap-3">
                {passos.map((p, i) => (
                  <div key={p.id}>
                    <Passo passo={p} n={i + 1} feito={!!checks[p.id]} atual={i === prox} nome={nome} sentidos={sentidos} setSentido={setSentido} alternar={alternar} />
                    {p.tipo === "msg" && (
                      <button type="button" onClick={() => abrirWhatsApp(subst(plano.mensagem, nome))} className="transicao ml-[56px] mt-3 min-h-[44px] rounded-[11px] border border-[#c7e4d6] bg-[#e7f4ed] px-3.5 py-2.5 text-[15px] font-bold text-[#176d51] max-[520px]:ml-[45px]">
                        Abrir mensagem no WhatsApp
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-3.5 rounded-[13px] bg-[#f0ecf9] px-[15px] py-[13px] text-[15px] text-[#50436f]">Posso pedir ajuda em qualquer momento, sem fazer todos os passos. Se a vontade de me magoar continuar forte, procuro um adulto e não fico sozinha.</p>
              <button type="button" onClick={guardarRascunho} className="transicao mt-3 min-h-[45px] w-full rounded-xl border border-[#d6c9ef] bg-[#f5f1fc] px-3 py-2.5 text-[14px] font-bold text-[#51408e]">Guardar os passos para mais tarde</button>
              {msgRascunho && <p role="status" className="mb-0 mt-1.5 text-center text-[14px] text-[#21694f]">{msgRascunho}</p>}
              <p className="mt-2 text-center text-[13px] text-sec">Só num dispositivo pessoal. <button type="button" onClick={recomecar} className="p-1 text-[13px] font-bold text-viol underline">Começar de novo</button></p>
            </div>
          )}

          <details className={cx("mt-5 rounded-2xl border border-[#ebe7f2] bg-lav3 px-4 py-3.5 text-[#453d60]", cartaoEsq)}>
            <summary className="cursor-pointer font-bold">Os meus sinais de aviso</summary>
            <div className="mt-3 grid gap-1">
              {sinais.map((s) => (
                <div key={s.id} className="flex items-center gap-2.5 py-1 text-[15px]"><span className="h-2 w-2 flex-none rounded-full bg-[#ac9bd6]" />{s.t}.</div>
              ))}
            </div>
            {plano.gatilho.trim() && <p className="mb-0 mt-2 text-[14px] text-sec">{plano.gatilho}</p>}
          </details>
        </div>
      </article>

      <section className="mt-[18px] flex flex-col items-stretch justify-between gap-2 rounded-[20px] border border-[#e8e5ee] bg-white/80 p-[15px] min-[521px]:flex-row min-[521px]:items-center min-[521px]:gap-3 min-[521px]:px-[18px] min-[521px]:py-4">
        <div>
          <strong className="block text-[16px] text-[#42385c]">Quando me sentir mais tranquila…</strong>
          <p className="m-0 mt-0.5 text-[14px] text-sec">Posso voltar aqui e registar o que aconteceu.</p>
        </div>
        <Botao tom="suave" onClick={() => ir("registo")} className="whitespace-nowrap">O meu registo</Botao>
      </section>
      <p className="mt-3 text-center">
        <button type="button" onClick={() => ir("plano")} className="p-2 text-[14px] font-bold text-viol underline">Editar o meu plano</button>
      </p>
    </main>
  );
}

/* ------------------------------------------------------------------ vista: registo */
function VistaRegisto({ plano, local, escolher, f, setF, feitosAtuais, registos, lembrar, setLembrar, gravarRegistos, largo, ir, novo }) {
  const [estado, setEstado] = useState("");
  const [previa, setPrevia] = useState("");
  const sinais = plano.sinais.filter((s) => !s.p && s.t.trim());

  const alternarLista = (campo, v, ligado) =>
    setF({ ...f, [campo]: ligado ? [...f[campo], v] : f[campo].filter((x) => x !== v) });

  const construir = () => {
    const passos = local === "home" || local === "school" ? plano[local].filter((p) => !p.p && p.t.trim()) : [];
    return {
      id: f.id, date: f.inicio, contacto: plano.contacto.trim(),
      onde: LOCAIS[local] || "Não indicado",
      sinais: f.sinais, gat: f.gat, sit: f.sit.trim(), res: f.res || "Não indicado", aju: f.aju.trim(),
      feitos: passos.filter((p) => feitosAtuais.checks[p.id]).map((p) => subst(p.t, plano.contacto)),
      total: passos.length,
      sentidos: passos.some((p) => p.tipo === "sentidos") ? SENTIDOS.filter((s, i) => feitosAtuais.sentidos[i]) : [],
      inc: { ...f.inc },
    };
  };
  const suficiente = (r) => r.onde !== "Não indicado" || r.sinais.length || r.gat.length || r.sit || r.feitos.length || r.aju || r.res !== "Não indicado";

  const guardar = async () => {
    const r = construir();
    if (!suficiente(r)) return setEstado("Regista pelo menos um elemento para guardar.");
    const novos = [r, ...registos.filter((x) => x.id !== r.id)];
    const ok = await gravarRegistos(novos, lembrar);
    setEstado(ok ? "Episódio guardado." : "Não foi possível guardar no dispositivo. Podes copiar o resumo.");
  };
  const ver = () => {
    const r = construir();
    if (!suficiente(r)) return setEstado("Regista pelo menos um elemento para ver o resumo.");
    setPrevia(textoResumo(r)); setEstado("Leio o resumo. Só sai daqui se eu o copiar ou abrir o WhatsApp.");
  };
  const copiar = async (t) => {
    try { await navigator.clipboard.writeText(t); setEstado("Resumo copiado. Posso colá-lo numa mensagem."); }
    catch (e) {
      const a = document.createElement("textarea"); a.value = t; document.body.append(a); a.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} a.remove();
      setEstado(ok ? "Resumo copiado." : "Seleciono e copio o texto apresentado.");
    }
  };

  const linhas = [
    ["onde", "Local"], ["sinais", "Sinais"], ["gat", "O que poderá ter contribuído"],
    ["sit", "O que estava a acontecer (o que escrevi)"], ["passos", "Os passos do plano que usei"],
    ["res", "Como ficou a vontade de me magoar"], ["aju", "O que ajudou ou de que preciso (o que escrevi)"],
  ];
  const duas = largo ? "acima:grid acima:grid-cols-2 acima:gap-5 acima:items-start" : "";

  return (
    <main>
      <div className="mb-3.5 rounded-[20px] border border-[#cae5d6] bg-[#e4f2e9] p-[18px] min-[521px]:px-[23px] min-[521px]:py-5">
        <h1 className="m-0 mb-1 text-[28px] font-bold leading-[1.2] tracking-[-0.03em] text-[#2f604f]">O meu registo</h1>
        <p className="m-0 text-[16px] text-[#446a5e]">Agora que estou em segurança, posso recordar o que aconteceu, sem me julgar.</p>
      </div>

      <div className={duas}>
        <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
          <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">O que aconteceu?</h2>
          <p className="mb-0 mt-1.5 text-[15px] text-sec">Preencho apenas o que me sentir confortável a partilhar.</p>

          <Campo id="onde" rotulo="Onde estava?">
            <select id="onde" value={local} onChange={(e) => escolher(e.target.value)} className={entrada}>
              <option value="">Escolher local</option>
              <option value="home">Em casa</option>
              <option value="school">Na escola</option>
              <option value="other">Noutro local</option>
            </select>
          </Campo>

          <div className="mt-5">
            <div className="mb-1.5 text-[15px] font-bold">O que estava a sentir?</div>
            <div className="flex flex-wrap gap-2">
              {sinais.map((s) => (
                <label key={s.id} className="transicao flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#dfe1e9] bg-white px-2.5 py-2 text-[14px] has-[:checked]:border-[#ab9bdc] has-[:checked]:bg-[#eee9fb]">
                  <input type="checkbox" checked={f.sinais.includes(s.t)} onChange={(e) => alternarLista("sinais", s.t, e.target.checked)} className="m-0 h-[17px] w-[17px] accent-[#6550b1]" />{s.t}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-1.5 text-[15px] font-bold">O que poderá ter contribuído?</div>
            <div className="flex flex-wrap gap-2">
              {GATILHOS.map((g) => (
                <label key={g.v} className="transicao flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#dfe1e9] bg-white px-2.5 py-2 text-[14px] has-[:checked]:border-[#ab9bdc] has-[:checked]:bg-[#eee9fb]">
                  <input type="checkbox" checked={f.gat.includes(g.v)} onChange={(e) => alternarLista("gat", g.v, e.target.checked)} className="m-0 h-[17px] w-[17px] accent-[#6550b1]" />{g.t}
                </label>
              ))}
            </div>
          </div>

          <Campo id="sit" rotulo="O que estava a acontecer?">
            <textarea id="sit" value={f.sit} onChange={(e) => setF({ ...f, sit: e.target.value })} placeholder="O que aconteceu antes de sentir esta vontade? (Opcional)" className={cx(entrada, "min-h-[90px] resize-y")} />
          </Campo>

          <div className="mt-5">
            <div className="mb-1.5 text-[15px] font-bold">Como ficou a vontade de me magoar?</div>
            <div className="grid gap-2">
              {RESULTADOS.map((o) => (
                <label key={o} className="transicao flex cursor-pointer items-center gap-2 rounded-[10px] border border-contorno p-2.5 text-[15px] has-[:checked]:border-[#b1a3e0] has-[:checked]:bg-lav">
                  <input type="radio" name="resultado" checked={f.res === o} onChange={() => setF({ ...f, res: o })} className="h-[18px] w-[18px] accent-viol" />{o}
                </label>
              ))}
            </div>
            {(f.res === RESULTADOS[1] || f.res === RESULTADOS[2]) && (
              <div role="status" className="my-2.5 rounded-[9px] border border-[#edc2c8] bg-perigobg p-3 text-[14px] text-[#792b3b]">
                Não tens de lidar com isto sozinha. Procura agora um adulto de confiança. Se te magoaste, conta-lhe para que possas receber os cuidados necessários. Em caso de perigo imediato ou lesão grave, liga 112.
              </div>
            )}
          </div>

          <Campo id="aju" rotulo="O que ajudou ou de que preciso agora?">
            <textarea id="aju" value={f.aju} onChange={(e) => setF({ ...f, aju: e.target.value })} placeholder="Posso escrever apenas algumas palavras. (Opcional)" className={cx(entrada, "min-h-[90px] resize-y")} />
          </Campo>
        </section>

        <div>
          <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
            <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">O que quero partilhar?</h2>
            <p className="mb-2 mt-1.5 text-[15px] text-sec">Só entra no resumo o que eu marcar. O que escrevi com as minhas palavras fica de fora, a menos que eu o escolha.</p>
            <div className="grid gap-1">
              {linhas.map(([k, t]) => (
                <label key={k} className="flex min-h-[44px] items-center gap-2.5 text-[15px]">
                  <input type="checkbox" checked={!!f.inc[k]} onChange={(e) => setF({ ...f, inc: { ...f.inc, [k]: e.target.checked } })} className="h-5 w-5 accent-viol" />{t}
                </label>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Botao className="flex-1" onClick={guardar}>Guardar episódio</Botao>
              <Botao tom="suave" className="flex-1" onClick={ver}>Ver o resumo</Botao>
            </div>
            <p className="mb-0 mt-2.5 text-[13px] text-sec">Nada é enviado automaticamente. Só escolho a {plano.contacto.trim() || "psicóloga"} no WhatsApp e confirmo o envio depois de ler o resumo. O WhatsApp não é um contacto de emergência.</p>
            <p role="status" aria-live="polite" className="mb-0 mt-2.5 min-h-[23px] text-[14px] text-teal-800">{estado}</p>
            {previa && (
              <div className="mt-2.5">
                <pre tabIndex={0} className="m-0 max-h-[260px] overflow-auto whitespace-pre-wrap break-words rounded-[10px] border border-contorno bg-[#f6f7fa] p-3 font-[inherit] text-[14px]">{previa}</pre>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Botao tom="suave" className="flex-1" onClick={() => copiar(previa)}>Copiar resumo</Botao>
                  <Botao tom="verde" className="flex-1" onClick={() => abrirWhatsApp(previa)}>Abrir WhatsApp</Botao>
                </div>
              </div>
            )}
          </section>

          <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
            <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">Os meus episódios</h2>
            <p className="mb-3 mt-1.5 text-[15px] text-sec">Posso consultar e voltar a copiar os registos.</p>
            <label className="flex items-start gap-2.5 text-[14px] text-sec">
              <input type="checkbox" checked={lembrar} onChange={(e) => { setLembrar(e.target.checked); gravarRegistos(registos, e.target.checked).then((ok) => setEstado(!ok ? "Não foi possível guardar no dispositivo." : e.target.checked ? "Os registos ficam guardados neste dispositivo." : "A cópia guardada foi removida deste dispositivo.")); }} className="h-[19px] w-[19px] flex-none accent-viol" />
              Guardar neste dispositivo mesmo depois de fechar a página (não usar num dispositivo partilhado).
            </label>
            <p className="my-2.5 text-[13px] text-sec">Sem esta opção, os episódios ficam apenas nesta sessão. Não existe base de dados nem envio para a psicóloga pela aplicação.</p>
            <div>
              {registos.length === 0 && <p className="text-[13px] text-sec">Ainda não há episódios guardados.</p>}
              {registos.map((r) => (
                <div key={r.id} className="border-t border-contorno py-3 text-[14px]">
                  <b className="block text-[16px]">{r.date} · {r.onde}</b>
                  <p className="my-1 text-sec">{r.res}</p>
                  <div className="flex flex-wrap gap-2">
                    <Botao tom="suave" className="!min-h-[34px] !px-2.5 !py-1.5 !text-[13px]" onClick={() => copiar(textoResumo(r))}>Copiar</Botao>
                    <Botao tom="verde" className="!min-h-[34px] !px-2.5 !py-1.5 !text-[13px]" onClick={() => abrirWhatsApp(textoResumo(r))}>WhatsApp</Botao>
                    <Botao tom="neutro" className="!min-h-[34px] !px-2.5 !py-1.5 !text-[13px]" onClick={() => { if (window.confirm("Apagar este episódio?")) gravarRegistos(registos.filter((x) => x.id !== r.id), lembrar); }}>Apagar</Botao>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <Botao tom="neutro" onClick={() => { if (!suficiente(construir()) || window.confirm("Limpar o registo atual e começar um novo episódio? Guarda-o primeiro, se quiseres manter o registo.")) { setPrevia(""); setEstado(""); novo(); } }}>Novo episódio</Botao>
              <Botao tom="neutro" onClick={() => { if (window.confirm("Apagar todos os episódios guardados?")) { gravarRegistos([], lembrar); setEstado("Registos apagados."); } }}>Apagar registos</Botao>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ vista: editar o plano */
function ListaPassos({ titulo, lista, mudar }) {
  const alterar = (id, campo, v) => mudar(lista.map((p) => (p.id === id ? { ...p, [campo]: v } : p)));
  const mover = (i, d) => {
    const j = i + d; if (j < 0 || j >= lista.length) return;
    const c = [...lista]; [c[i], c[j]] = [c[j], c[i]]; mudar(c);
  };
  return (
    <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
      <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">{titulo}</h2>
      <p className="mb-3 mt-1 text-[14px] text-sec">Em pausa, o passo deixa de aparecer no plano, mas não se perde.</p>
      <div className="grid gap-3">
        {lista.map((p, i) => (
          <div key={p.id} className={cx("rounded-2xl border p-3", p.p ? "border-dashed border-contorno bg-[#f6f7fa] opacity-80" : "border-[#e4e0ed] bg-lav3")}>
            <label className="sr-only" htmlFor={"t" + p.id}>Título do passo {i + 1}</label>
            <input id={"t" + p.id} value={p.t} onChange={(e) => alterar(p.id, "t", e.target.value)} className={cx(entrada, "font-bold")} />
            <label className="sr-only" htmlFor={"d" + p.id}>Descrição do passo {i + 1}</label>
            <textarea id={"d" + p.id} value={p.d} onChange={(e) => alterar(p.id, "d", e.target.value)} className={cx(entrada, "mt-2 min-h-[72px] resize-y text-[15px]")} />
            {p.tipo === "msg" && <p className="mb-0 mt-1.5 text-[13px] text-sec">Este passo tem o botão que abre o WhatsApp com a mensagem escrita em baixo.</p>}
            {p.tipo === "sentidos" && <p className="mb-0 mt-1.5 text-[13px] text-sec">Este passo tem as três caixas da técnica 5–4–3.</p>}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <label className="mr-auto flex min-h-[40px] items-center gap-2 text-[14px]">
                <input type="checkbox" checked={!!p.p} onChange={(e) => alterar(p.id, "p", e.target.checked)} className="h-5 w-5 accent-viol" />Em pausa
              </label>
              <Botao tom="neutro" className="!min-h-[40px] !px-3" onClick={() => mover(i, -1)} disabled={i === 0}>↑</Botao>
              <Botao tom="neutro" className="!min-h-[40px] !px-3" onClick={() => mover(i, 1)} disabled={i === lista.length - 1}>↓</Botao>
            </div>
          </div>
        ))}
      </div>
      <Botao tom="suave" className="mt-3 w-full" onClick={() => mudar([...lista, { id: uid(), i: "✨", t: "", d: "" }])}>Acrescentar um passo</Botao>
    </section>
  );
}

function VistaPlano({ plano, setPlano, ir, exportar, restaurar, repor, aviso }) {
  const ficheiro = useRef(null);
  const sinais = plano.sinais;
  const altSinal = (id, campo, v) => setPlano({ ...plano, sinais: sinais.map((s) => (s.id === id ? { ...s, [campo]: v } : s)) });
  return (
    <main>
      <div className="mb-3.5 rounded-[20px] border border-[#e0d9f3] bg-lav p-[18px] min-[521px]:px-[23px] min-[521px]:py-5">
        <h1 className="m-0 mb-1 text-[26px] font-bold leading-[1.2] tracking-[-0.03em] text-[#40336b]">Editar o meu plano</h1>
        <p className="m-0 text-[16px] text-[#50436f]">Posso mudar isto quando quiser. Pode ser útil fazê-lo com {plano.contacto.trim() || "a minha psicóloga"}. O que já registei não muda.</p>
      </div>

      <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
        <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">A quem peço ajuda</h2>
        <Campo id="contacto" rotulo="Nome">
          <input id="contacto" value={plano.contacto} onChange={(e) => setPlano({ ...plano, contacto: e.target.value })} className={entrada} />
        </Campo>
        <Campo id="mensagem" rotulo="Mensagem pronta">
          <textarea id="mensagem" value={plano.mensagem} onChange={(e) => setPlano({ ...plano, mensagem: e.target.value })} className={cx(entrada, "min-h-[90px] resize-y")} />
        </Campo>
        <p className="mb-0 mt-1.5 text-[13px] text-sec">Onde estiver {"{nome}"}, aparece o nome escolhido acima. A app não guarda nem conhece o número de telefone: escolho o contacto no WhatsApp.</p>
      </section>

      <section className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] shadow-[0_6px_24px_#29314c0b] min-[521px]:p-[22px]">
        <h2 className="m-0 text-[21px] font-bold tracking-[-0.025em]">Os meus sinais de aviso</h2>
        <div className="mt-3 grid gap-2.5">
          {sinais.map((s) => (
            <div key={s.id} className="flex items-center gap-2">
              <label className="sr-only" htmlFor={"s" + s.id}>Sinal de aviso</label>
              <input id={"s" + s.id} value={s.t} onChange={(e) => altSinal(s.id, "t", e.target.value)} className={cx(entrada, "flex-1", s.p && "opacity-60")} />
              <label className="flex min-h-[44px] flex-none items-center gap-1.5 text-[13px]"><input type="checkbox" checked={!!s.p} onChange={(e) => altSinal(s.id, "p", e.target.checked)} className="h-5 w-5 accent-viol" />Pausa</label>
            </div>
          ))}
        </div>
        <Botao tom="suave" className="mt-3 w-full" onClick={() => setPlano({ ...plano, sinais: [...sinais, { id: uid(), t: "" }] })}>Acrescentar um sinal</Botao>
        <Campo id="gatilho" rotulo="Quando é mais provável">
          <textarea id="gatilho" value={plano.gatilho} onChange={(e) => setPlano({ ...plano, gatilho: e.target.value })} className={cx(entrada, "min-h-[72px] resize-y")} />
        </Campo>
      </section>

      <ListaPassos titulo="Passos em casa" lista={plano.home} mudar={(l) => setPlano({ ...plano, home: l })} />
      <ListaPassos titulo="Passos na escola" lista={plano.school} mudar={(l) => setPlano({ ...plano, school: l })} />

      <details className="mb-4 rounded-[20px] border border-contorno bg-white p-[17px] text-[14px] text-sec">
        <summary className="cursor-pointer font-bold text-texto">Cópia de segurança</summary>
        <p className="mb-3 mt-2.5">Serve para guardar o plano, ou mudar de telemóvel. O ficheiro inclui os episódios que estiverem guardados neste aparelho, por isso guardo-o num sítio só meu.</p>
        <div className="flex flex-wrap gap-2">
          <Botao tom="neutro" onClick={exportar}>Exportar</Botao>
          <Botao tom="neutro" onClick={() => ficheiro.current && ficheiro.current.click()}>Restaurar</Botao>
          <Botao tom="neutro" onClick={repor}>Repor o plano original</Botao>
        </div>
        <input ref={ficheiro} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) restaurar(f); e.target.value = ""; }} />
        {aviso && <p role="status" className="mb-0 mt-3 text-[14px] text-[#21694f]">{aviso}</p>}
      </details>

      <Botao className="w-full" onClick={() => ir("ajuda")}>Voltar ao meu cartão</Botao>
    </main>
  );
}

/* ------------------------------------------------------------------ aplicação */
function vazioForm() {
  return { id: String(Date.now()), inicio: new Date().toLocaleString("pt-PT"), sinais: [], gat: [], sit: "", res: "", aju: "", inc: { ...INCLUIR_BASE } };
}

function App() {
  const [pronto, setPronto] = useState(false);
  const [vista, setVista] = useState("ajuda");
  const [largo, setLargoEstado] = useState(false);
  const [plano, setPlanoEstado] = useState(PLANO_BASE());
  const [local, setLocal] = useState("");
  const [checks, setChecks] = useState({});
  const [sentidos, setSentidos] = useState([false, false, false]);
  const [f, setF] = useState(vazioForm());
  const [registos, setRegistos] = useState([]);
  const [lembrar, setLembrar] = useState(false);
  const [msgRascunho, setMsgRascunho] = useState("");
  const [aviso, setAviso] = useState("");
  const rascunhoGuardado = useRef(false);

  /* arranque: ler o que existe no aparelho */
  useEffect(() => {
    (async () => {
      setPlanoEstado(normalizarPlano(await arm.ler(CHAVE.plano, null)));
      setLargoEstado((await arm.ler(CHAVE.largo, false)) === true);
      const eps = await arm.ler(CHAVE.eps, null);
      if (Array.isArray(eps)) { setRegistos(eps); setLembrar(true); }
      const d = await arm.ler(CHAVE.rasc, null);
      if (d && (d.local === "home" || d.local === "school") && d.checks && Array.isArray(d.sentidos)) {
        setLocal(d.local); setChecks(d.checks); setSentidos(d.sentidos);
        setF((x) => ({ ...x, id: String(d.id || x.id), inicio: d.inicio || x.inicio }));
        rascunhoGuardado.current = true;
        setMsgRascunho("Tens passos guardados neste dispositivo. Podes continuar ou fazer o registo mais tarde.");
      }
      setPronto(true);
    })();
  }, []);

  const setPlano = (p) => { setPlanoEstado(p); arm.gravar(CHAVE.plano, p); };
  const setLargo = (v) => { setLargoEstado(v); arm.gravar(CHAVE.largo, v); };

  /* se o rascunho existir, mantém-se atualizado */
  useEffect(() => {
    if (pronto && rascunhoGuardado.current) arm.gravar(CHAVE.rasc, { local, checks, sentidos, inicio: f.inicio, id: f.id });
  }, [local, checks, sentidos]);

  const ir = (v) => { setVista(v); window.scrollTo(0, 0); };
  const escolher = (v) => {
    setLocal(v);
    if (v === "home" || v === "school") setTimeout(() => { const el = document.getElementById("emergencia"); if (el) el.scrollIntoView({ block: "start" }); }, 0);
  };
  const guardarRascunho = async () => {
    const ok = await arm.gravar(CHAVE.rasc, { local, checks, sentidos, inicio: f.inicio, id: f.id });
    rascunhoGuardado.current = ok;
    setMsgRascunho(ok ? "Passos guardados apenas neste dispositivo. Posso retomar mais tarde." : "Não foi possível guardar. Os passos continuam disponíveis enquanto esta página estiver aberta.");
  };
  const novo = () => {
    arm.apagar(CHAVE.rasc); rascunhoGuardado.current = false; setMsgRascunho("");
    setLocal(""); setChecks({}); setSentidos([false, false, false]); setF(vazioForm()); ir("ajuda");
  };
  const gravarRegistos = async (lista, guardar) => {
    setRegistos(lista);
    if (guardar) return arm.gravar(CHAVE.eps, lista);
    await arm.apagar(CHAVE.eps); return true;
  };

  /* cópia de segurança */
  const exportar = () => {
    const dados = { ferramenta: "espaco-seguro", versao: 1, exportado: new Date().toISOString(), plano, episodios: registos };
    const url = URL.createObjectURL(new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = "espaco-seguro-copia-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    setAviso("Cópia criada. Guardo o ficheiro num sítio só meu.");
  };
  const restaurar = (ficheiro) => {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(String(rd.result));
        if (!d || d.ferramenta !== "espaco-seguro" || !d.plano || !Array.isArray(d.plano.home) || !Array.isArray(d.plano.school)) throw new Error("forma");
        if (!window.confirm("Restaurar esta cópia? O plano atual (e os episódios guardados, se a cópia os tiver) serão substituídos.")) return;
        setPlano(normalizarPlano(d.plano));
        if (Array.isArray(d.episodios) && d.episodios.length) { gravarRegistos(d.episodios, true); setLembrar(true); }
        setAviso("Cópia restaurada.");
      } catch (e) { setAviso("Este ficheiro não é uma cópia desta ferramenta."); }
    };
    rd.readAsText(ficheiro);
  };
  const repor = () => { if (window.confirm("Repor o plano original? As alterações que fiz ao plano perdem-se (os episódios não).")) { setPlano(PLANO_BASE()); setAviso("Plano original reposto."); } };

  if (!pronto) return <div className="min-h-screen" />;

  const feitosAtuais = { checks, sentidos };
  return (
    <div className="min-h-screen" style={{ background: "radial-gradient(ellipse at 0% 0%,#e7e1fa 0,transparent 46%),radial-gradient(ellipse at 100% 32%,#e1f3eb 0,transparent 48%),#f7f7fb" }}>
      <div className={cx("mx-auto max-w-[760px] px-3 pb-8 pt-3 min-[521px]:px-5 min-[521px]:pb-11 min-[521px]:pt-5", largo && "acima:max-w-[1080px]")}>
        <Cabecalho vista={vista} ir={ir} largo={largo} setLargo={setLargo} />
        {vista === "ajuda" && (
          <VistaAjuda plano={plano} local={local} escolher={escolher} checks={checks} setChecks={setChecks} sentidos={sentidos} setSentidos={setSentidos} largo={largo} ir={ir} guardarRascunho={guardarRascunho} recomecar={novo} msgRascunho={msgRascunho} />
        )}
        {vista === "registo" && (
          <VistaRegisto plano={plano} local={local} escolher={escolher} f={f} setF={setF} feitosAtuais={feitosAtuais} registos={registos} lembrar={lembrar} setLembrar={setLembrar} gravarRegistos={gravarRegistos} largo={largo} ir={ir} novo={novo} />
        )}
        {vista === "plano" && <VistaPlano plano={plano} setPlano={setPlano} ir={ir} exportar={exportar} restaurar={restaurar} repor={repor} aviso={aviso} />}
        <Rodape />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);

/* logótipo da autora, embebido (sem pedidos externos) */
const LOGO = "data:image/png;base64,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";
