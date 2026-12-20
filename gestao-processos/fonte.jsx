const { useState, useEffect, useRef, useMemo } = React;

/* =============================================================================
   Gestão de processos — Ricardina Correia, Psicologia Pediátrica
   Uso profissional, só da autora. Os dados ficam neste aparelho: não há
   servidor, contas nem envio automático. Tudo o que sai é copiado, partilhado
   ou enviado por um gesto da autora.
   ============================================================================= */

const LOGO = "data:image/png;base64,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";
const ICONE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAAwFBMVEVVZ2zdmFrkr4ihqavuy6mopnB5j5/ihyCVd2OBq8vJeyPf3dmpczUuXID+/Po1WHMpS2YAAADrlTHVjHX///98q8/n6enchyadsn1HZHodQV1wiJjafRTR19lYdImWp7LcgRpNbIMeQ2H459OGmabFzNAhQ16cs4KuusOms7y7xcvc4eThiif///97kqHU3OFjfI7///8YPVqluYbqpFP01bPz2cf///+GstY9YHvvxJP////////////stnjoq2iAwCkCAAAAQHRSTlP///////////////////7//wD//wX///////////////////////////////+S////rv//////zv///ypQav//iyM04QAADLZJREFUeNrdnYd64roSgE1J2WSvrXU4Zt0NNoQe4EJyQkne/63uSKbIFdkYx7rz7aYQyvyeGWk0kiXhT6K0Wi38dbubLj4+xNLl42Mx3W1bJ0USREhWH3/ZT39A9QDGdN86apMFAL+gtV+IlZAFZkhCEJLU307FCsl0m4QQB1A59U8ITAAA2qqc+gShFWcEIeby78WKyj7GCEJE/9ZCrKwsWhECIew+O7HSsgu7kRDSfy9WXPYhAiHo/lOx8jINBoLAi/snBYJApz4fIhfyQSdHAuX/C5ETWVBxcAbgwf/PcRAB4Ep/mkA46r8TuZLdkUA4NkAiZ3Jsig4ArQVvAIsWBcCdA1FOJPg9gMih+L2BwF8LFGyJBGyArcilbLEJMMCfBZ8Aiz8EgFsD+CYQeI2AYxQIHPZhgd5M4GAQljo8E7gN4UMYCzx7EPYhgccsgs4nBH7bIL8dEngZCCcNj4WtyLVshR3fADthzzfAXljwDbAQssew8hYUMyhvY6XMKM4GoAxmVke6JJ+WNyoPIMOTzftPiVWsXkkE7ABjXcokdsUABlJGQXalAGwps6BBhQBsJOWQcWUABlIusaoCMJZyil4RAD2n/p+SZVYBoCddIfc95ccBdOkqUWsrWmr/paXxLy2NWh2k6RYLML5K/c//PMqyPJGxTPC3u7+U3P0TkMaLL/XnIgFim6DPT9a0Qn2Qaam90gCvAf1/vZyk/l4cwCz+yrICPMopAI0AgP1CSbMwAOu6CAjqL98FAOwAgPeSnYABoHMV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";
const VERSAO_APP = "1.10";
const CHAVE = "gp:v1";
const NOME_APP = "Gestão de processos";
const NOME_AUTORIA = "Ricardina Correia · Psicologia Pediátrica";

const TEMAS_PADRAO = "foco do acompanhamento, atenção e impulsividade, regulação emocional, comportamento e estratégias, família, escola e aprendizagens, evolução global, a seguir";
const PEDIDO_ATUALIZACAO =
  "Pedido: atualização do caso, em duas fases.\n" +
  "Fase 1 (rascunho). Refazer tudo a partir da ficha completa, e não só do que mudou, e assinalar o que mudou desde a atualização anterior. Apresentar: (1) revisão dos objetivos de trabalho, com a fundamentação de cada alteração (abordagens TCC, ACT, neuropsicológica e sistémica, conforme se aplique, sem inventar referências); (2) organização da próxima consulta: objetivos gerais e específicos, estratégias, atividades em consulta e sugestões de reforço em casa para a criança e para os pais, mantendo o plano de qualquer consulta que não se tenha realizado; (3) plano para a família atualizar o Caderno de Bordo, em rascunho; (4) síntese clínica por temas, atualizada, no formato \"Tema — observação (evolução)\"; (5) se a ficha o justificar, propor ajustes às notas para materiais, sem as dar por alteradas: quem decide sou eu. Só escrever o que consta na ficha; sem dados, indicar \"sem dados suficientes\". Descrever comportamentos, sem rotular a criança.\n" +
  "Fase 2 (fecho). Antes de fechar, perguntar-me se há informação nova dos pais ou de outros entre consultas e ajustar o plano. Só depois do meu \"pode fechar\", gerar o bloco final de atualização do caso, no formato das instruções do projeto, sem texto fora do bloco.\n" +
  "Se faltar informação, perguntar antes de assumir.";
const PEDIDO_SINTESE =
  "Pedido: síntese clínica por temas para {DEST}, a enviar por mim. Refazer a partir da ficha completa, e não da síntese anterior. Período: {DESDE}. Formato: uma linha por tema, \"Tema — observação (evolução: melhor / estável / mais instável / sem dados suficientes)\", sem texto corrido. Em cada tema, indicar as datas relevantes da observação (por exemplo, \"desde novembro\", \"na consulta de 02/12\") e acabar com uma linha \"Cronologia\" com os marcos datados, por ordem: consultas realizadas e não realizadas, mudanças de objetivos, medicação comunicada e informação recebida de terceiros. Temas possíveis: {TEMAS}. Incluir só os temas que interessam a esta pessoa.{MED} Só o que consta na ficha; descrever comportamentos, sem rotular a criança; sem hipóteses diagnósticas por confirmar. Não fechar a versão final sem a minha validação.";
const NOTAS_CAMPOS = [
  ["gosta", "Do que gosta", "Interesses e temas que a motivam"],
  ["evitar", "O que evitar", "O que não gosta ou lhe custa"],
  ["reage", "Como reage melhor", "Por exemplo, com tempo, com escolha entre duas opções, com exemplo, com humor"],
  ["trabalho", "Tipo de trabalho preferido", "Jogo, desenho, movimento, conversa, tarefas curtas…"],
  ["leitura", "Leitura e escrita", "Se lê, se precisa de apoio, se funciona melhor com imagens, tamanho da letra"],
  ["dificuldades", "Dificuldades específicas a ter em conta", "Descreva o que se observa, sem rotular"],
  ["layout", "Layout e apresentação a reforçar", "Poucas cores, ecrãs curtos, instruções visuais, tempo por atividade"],
  ["consulta", "Gestão da consulta", "Estrutura da sessão, pausas, transições, reforços"],
  ["outras", "Outras notas", ""],
];
const notasPreenchidas = (c) => NOTAS_CAMPOS.filter(([k]) => c.notas && c.notas.campos && (c.notas.campos[k] || "").trim());
const pedidoDe = (s, tipo) => (s.config.pedidos && s.config.pedidos[tipo]) || (tipo === "sintese" ? PEDIDO_SINTESE : PEDIDO_ATUALIZACAO);
const temasDe = (s) => s.config.temas || TEMAS_PADRAO;

const ORIGENS = [
  { k: "consulta", t: "Fim de consulta" },
  { k: "eu", t: "Nota minha" },
  { k: "familia", t: "Família (Resumo)" },
  { k: "email", t: "Email dos pais" },
  { k: "escola", t: "Escola ou professor" },
  { k: "sintese", t: "Síntese final" },
];
const TIPOS = { med: "Medicação", refor: "A reforçar", prox: "Próxima consulta", pre: "Preocupação da família" };
const PARECE_MED = /\b(mg|ml|comprimidos?|gotas?|doses?|dosagem|medica[cç][aã]o|medicamentos?|f[aá]rmacos?|aumentar|reduzir|suspender|suspens[aã]o)\b/i;

/* ---------- datas locais, sem fuso ---------- */
const p2 = (n) => String(n).padStart(2, "0");
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); };
const agora = () => { const d = new Date(); return hoje() + "T" + p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds()); };
const fmt = (iso) => { if (!iso) return ""; const p = iso.slice(0, 10).split("-"); return p[2] + "/" + p[1]; };
const fmtAno = (iso) => { if (!iso) return ""; const p = iso.slice(0, 10).split("-"); return p[2] + "/" + p[1] + "/" + p[0]; };
const meioDia = (iso) => new Date(iso.slice(0, 10) + "T12:00:00");
const diasEntre = (a, b) => Math.round((meioDia(b) - meioDia(a)) / 86400000);
const somaDias = (iso, n) => { const d = meioDia(iso); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); };
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

/* ---------- texto ---------- */
const frases = (t) => ((t || "").match(/[^.!?\n]+[.!?…]*/g) || []).map((x) => x.trim()).filter(Boolean);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const semAcentos = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const partesNome = (n) => n.trim().split(/\s+/);
const nomeCurto = (n) => { const p = partesNome(n); return p.length < 2 ? n.trim() : p[0] + " " + p[p.length - 1][0].toUpperCase() + "."; };
const nomeSaida = (c, modo) => (modo === "curto" ? nomeCurto(c.nome) : modo === "codigo" ? c.codigo || "[código por definir]" : c.nome);
function aplicarNome(texto, c, modo) {
  if (modo === "completo" || !texto) return texto;
  let t = texto;
  const trocar = (alvo, por) => {
    if (!alvo) return;
    const re = new RegExp("(^|[^\\p{L}])" + esc(alvo) + "(?![\\p{L}])", "giu");
    t = t.replace(re, (m, pre) => pre + por);
  };
  trocar(c.nome.trim(), nomeSaida(c, modo));
  if (modo === "codigo") trocar(partesNome(c.nome)[0], nomeSaida(c, modo));
  return t;
}

/* ---------- modelo ---------- */
const estadoInicial = () => ({
  versao: 1,
  criancas: [],
  medicos: [],
  config: { pedidos: {}, temas: "", diasAviso: 14, nomeFicha: "completo", ultimaCopia: null, largo: false, ordem: "nome", ultimaCrianca: null },
});
const atual = (o) => o.versoes[o.versoes.length - 1];
const objetivosDe = (c, estado) => c.objetivos.filter((o) => atual(o).estado === estado);
const entradasOrd = (c) => c.entradas.slice().sort((a, b) => (a.em < b.em ? 1 : -1));
const MOTIVOS = [["faltou", "A criança faltou"], ["familia", "A família desmarcou"], ["eu", "Desmarquei eu"], ["doenca", "Doença"], ["reagendada", "Reagendada"], ["outro", "Outro"]];
const motivoTxt = (k) => (MOTIVOS.find((m) => m[0] === k) || [0, ""])[1];
const nomeCom = (c, medicos, com) => {
  if (com === "eu") return "Eu";
  if (com && com.startsWith("t:")) { const t = (c.tecnicos || []).find((x) => "t:" + x.id === com); return t ? t.nome + (t.funcao ? " (" + t.funcao + ")" : "") : "Técnico"; }
  return medicos.some((m) => m.id === com) ? nomeMedico(medicos, com) : "Médico";
};
const porData = (a, b) => (a.data + (a.hora || "") < b.data + (b.hora || "") ? -1 : a.data + (a.hora || "") > b.data + (b.hora || "") ? 1 : 0);
const proxExterna = (c) => { const h = hoje(); return (c.consultas || []).filter((x) => x.estado === "prevista" && x.com !== "eu" && x.data >= h).sort(porData)[0] || null; };
const proxMinha = (c) => { const h = hoje(); return (c.consultas || []).filter((x) => x.estado === "prevista" && x.com === "eu" && x.data >= h).sort(porData)[0] || null; };
const porRegistar = (c) => { const h = hoje(); return (c.consultas || []).filter((x) => x.estado === "prevista" && x.data < h).sort(porData); };
const contagemEu = (c, desde) => {
  const L = (c.consultas || []).filter((x) => x.com === "eu" && (!desde || x.data >= desde));
  const h = hoje();
  const real = L.filter((x) => x.estado === "realizada");
  const nao = L.filter((x) => x.estado === "nao");
  const porMotivo = {};
  nao.forEach((x) => { const k = x.motivo || "outro"; porMotivo[k] = (porMotivo[k] || 0) + 1; });
  return {
    realizadas: real.length, extras: L.filter((x) => x.extra && x.estado === "realizada").length, nao: nao.length, porMotivo,
    previstas: L.filter((x) => x.estado === "prevista" && x.data >= h).length, porRegistar: L.filter((x) => x.estado === "prevista" && x.data < h).length,
  };
};
const textoContagem = (k) => {
  const p = [k.realizadas + (k.realizadas === 1 ? " realizada" : " realizadas") + (k.extras ? " (das quais " + k.extras + (k.extras === 1 ? " extra)" : " extras)") : "")];
  if (k.nao) p.push(k.nao + (k.nao === 1 ? " não realizada (" : " não realizadas (") + Object.keys(k.porMotivo).map((m) => k.porMotivo[m] + " " + motivoTxt(m).toLowerCase()).join(", ") + ")");
  p.push(k.previstas + (k.previstas === 1 ? " prevista" : " previstas"));
  if (k.porRegistar) p.push(k.porRegistar + " por registar");
  return p.join(" · ");
};
const ultimaConsultaCom = (c, com) => (c.consultas || []).filter((x) => x.com === com && x.estado === "realizada").sort(porData).slice(-1)[0] || null;
/* alertas de envio: consultas externas previstas nos próximos dias, só para quem pode receber */
const alertasEnvio = (s, dias, so) => {
  const h = hoje(); const out = [];
  s.criancas.filter((c) => !c.arquivada && (!so || c.id === so)).forEach((c) => {
    const ds = destinatarios(c, s.medicos);
    (c.consultas || []).filter((x) => x.estado === "prevista" && x.com !== "eu" && x.data >= h && diasEntre(h, x.data) <= dias).forEach((x) => {
      const d = ds.find((z) => z.key === x.com); if (!d) return;
      const env = (c.envios || {})[d.key]; const ult = ultimaConsultaCom(c, x.com);
      out.push({ c, cons: x, dest: d, falta: diasEntre(h, x.data), envio: env || null, semEnvio: !env || (!!ult && env.slice(0, 10) < ult.data) });
    });
  });
  return out.sort((a, b) => a.falta - b.falta);
};
const fichaPorGerar = (c) => c.entradas.some((e) => !c.ultimaFicha || e.em > c.ultimaFicha);
const novasParaMedico = (c, mid) => c.entradas.filter((e) => e.origem !== "medico" && (!(c.envios || {})[mid] || e.em > c.envios[mid]));
const rotuloOrigem = (e, medicos) => {
  if (e.origem === "medico") { const m = medicos.find((x) => x.id === e.medicoId); return m ? m.nome : "Médico"; }
  if (e.origem === "sintese") return "Síntese final" + (e.destNome ? " para " + e.destNome : "");
  const o = ORIGENS.find((x) => x.k === e.origem);
  return o ? o.t : "Entrada";
};
const nomeMedico = (medicos, id) => { const m = medicos.find((x) => x.id === id); return m ? m.nome + (m.especialidade ? " (" + m.especialidade + ")" : "") : "Médico"; };

const iniciais = (n) => { const p = partesNome(n || "?"); return (p.length < 2 ? p[0].slice(0, 2) : p[0][0] + p[p.length - 1][0]).toUpperCase(); };
const AVATARES = ["bg-ardosia/10 text-ardosia", "bg-medio/10 text-medio", "bg-ambar/10 text-ambar", "bg-indigo/10 text-indigo"];
const corAvatar = (n) => AVATARES[[...(n || "")].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 4];
const Avatar = ({ nome, grande }) => (
  <span aria-hidden="true" className={"shrink-0 inline-flex items-center justify-center rounded-full font-bold " + (grande ? "w-14 h-14 text-lg " : "w-11 h-11 text-sm ") + corAvatar(nome)}>{iniciais(nome)}</span>
);
const CADERNO = [["nao", "Não criado"], ["entregue", "Entregue"], ["uso", "Em uso"], ["parado", "Parado"]];
const rotuloCaderno = (k) => (CADERNO.find((x) => x[0] === k) || CADERNO[0])[1];
const AUTORIZACAO = [["", "Não registada"], ["verbal", "Verbal"], ["escrita", "Por escrito"], ["assinada", "Declaração assinada"]];
const rotuloAut = (k) => (AUTORIZACAO.find((x) => x[0] === k) || AUTORIZACAO[0])[1];
const destinatarios = (c, medicos) => [
  ...(c.medicosCrianca || []).filter((m) => m.partilha && medicos.some((x) => x.id === m.medicoId)).map((m) => ({ key: m.medicoId, tipo: "m", nome: nomeMedico(medicos, m.medicoId), medicoId: m.medicoId })),
  ...(c.tecnicos || []).filter((x) => x.partilha).map((x) => ({ key: "t:" + x.id, tipo: "t", nome: x.nome + (x.funcao ? " (" + x.funcao + ")" : "") })),
];

async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); return true; } catch (e) {
    try {
      const t = document.createElement("textarea");
      t.value = texto; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(t);
      return ok;
    } catch (e2) { return false; }
  }
}

/* ---------- átomos de interface ---------- */
const ENT = "w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto";
const Rotulo = ({ children }) => (
  <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rot mb-2 mt-5">{children}</h2>
);
const Cartao = ({ children, className = "" }) => (
  <div className={"bg-sup border border-contorno rounded-2xl p-4 mb-3 " + className}>{children}</div>
);
const BTN = {
  pri: "bg-ardosia text-white",
  sec: "bg-sup border border-contorno text-texto",
  per: "bg-sup border border-alerta/40 text-alerta",
  gh: "text-sec underline px-1",
};
const Btn = ({ v = "sec", className = "", ...p }) => (
  <button type="button" className={"px-4 py-2.5 rounded-xl text-sm font-semibold transicao active:scale-[.98] " + BTN[v] + " " + className} {...p} />
);
const Chip = ({ on, children, ...p }) => (
  <button type="button" aria-pressed={!!on}
    className={"px-3 py-1.5 rounded-full text-sm border transicao " + (on ? "bg-ardosia/10 border-ardosia text-ardosia font-semibold" : "bg-sup border-contorno text-texto")} {...p}>
    {children}
  </button>
);
const ETQ = {
  ambar: "bg-ambar/10 text-ambar",
  ardosia: "bg-ardosia/10 text-ardosia",
  alerta: "bg-alerta/10 text-alerta",
  medio: "bg-medio/10 text-medio",
  cinza: "bg-sup2 text-sec",
};
const Etiqueta = ({ cor = "cinza", children }) => (
  <span className={"text-[11px] font-semibold px-2 py-0.5 rounded-lg whitespace-nowrap " + ETQ[cor]}>{children}</span>
);
const Campo = ({ id, rotulo, children }) => (
  <div className="mb-3">
    <label htmlFor={id} className="block text-xs font-semibold text-sec mb-1">{rotulo}</label>
    {children}
  </div>
);

function Cabecalho({ s, setS, go }) {
  return (
    <header className="flex items-center justify-between gap-2 mb-4">
      <button type="button" onClick={() => go("lista")} className="flex items-center gap-2 min-w-0" aria-label="Início">
        <img src={LOGO} alt="" className="h-7 w-auto" />
        <span className="text-[15px] font-bold text-texto truncate">{NOME_APP}</span>
      </button>
      <button type="button" aria-pressed={!!s.config.largo}
        onClick={() => setS((x) => ({ ...x, config: { ...x.config, largo: !x.config.largo } }))}
        className="hidden acima:inline-flex text-xs text-sec border border-contorno rounded-full px-3 py-1">
        Ecrã largo
      </button>
    </header>
  );
}

const BARRA_CNS = "linear-gradient(90deg,#6B92A8 0 12.5%,#E8823D 0 25%,#D63B2F 0 37.5%,#D67A89 0 50%,#2E3380 0 62.5%,#5DA8C9 0 75%,#6EBD9A 0 87.5%,#E8B83D 0)";
const BarraCNS = () => <div aria-hidden="true" className="h-1 rounded-full mb-4" style={{ background: BARRA_CNS }} />;

function Rodape() {
  return (
    <footer className="mt-8 pt-4 border-t border-contorno text-center">
      <img src={LOGO} alt="" className="h-6 w-auto mx-auto mb-1" />
      <p className="text-xs text-rot">{NOME_AUTORIA} · v{VERSAO_APP}</p>
      <p className="text-xs text-sec mt-1">Os dados ficam só neste aparelho. Nada é enviado sem o seu gesto.</p>
    </footer>
  );
}

function Arranque() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <img src={ICONE} alt="" className="w-28 h-28 rounded-[22%] border border-contorno" />
      <h1 className="mt-4 text-xl font-bold text-texto">{NOME_APP}</h1>
      <img src={LOGO} alt="" className="h-8 w-auto mt-3" />
      <p className="text-xs text-rot mt-1">{NOME_AUTORIA}</p>
    </div>
  );
}

/* ---------- navegação inferior ---------- */
const Ico = ({ children }) => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const GRUPO_CRIANCAS = ["lista", "processo", "criancaForm", "marcar", "objetivos", "ficha", "ponto", "pacote"];
function BarraInferior({ t, id, go }) {
  const it = (rot, icone, ativo, onClick) => (
    <button type="button" onClick={onClick} aria-current={ativo ? "page" : undefined}
      className={"flex flex-col items-center gap-0.5 text-[11px] font-semibold transicao pb-1 " + (ativo ? "text-ardosia" : "text-sec")}>
      {icone}{rot}
    </button>
  );
  return (
    <nav aria-label="Navegação principal" className="fixed bottom-0 inset-x-0 z-20 bg-sup border-t border-contorno">
      <div className="mx-auto max-w-xl grid grid-cols-4 items-end px-2 pt-2" style={{ paddingBottom: "calc(0.4rem + env(safe-area-inset-bottom))" }}>
        {it("Crianças", <Ico><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></Ico>, GRUPO_CRIANCAS.includes(t), () => go("lista"))}
        <button type="button" onClick={() => go("captura", { id: id || null })} aria-current={t === "captura" ? "page" : undefined}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-ardosia -mt-5">
          <span className="w-14 h-14 rounded-full bg-ardosia text-white flex items-center justify-center shadow-lg transicao active:scale-95">
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </span>
          Nova entrada
        </button>
        {it("Médicos", <Ico><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></Ico>, t === "medicos", () => go("medicos"))}
        {it("Cópia", <Ico><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></Ico>, t === "copia", () => go("copia"))}
      </div>
    </nav>
  );
}

/* ---------- lista de crianças ---------- */
function Lista({ s, setS, go, ativaId }) {
  const [q, setQ] = useState("");
  const [arq, setArq] = useState(false);
  const h = hoje();
  const ordem = s.config.ordem || "nome";
  let lista = s.criancas.filter((c) => (arq ? true : !c.arquivada) && semAcentos(c.nome).includes(semAcentos(q)));
  lista = lista.slice().sort((a, b) => {
    if (ordem === "medica") {
      const pa = proxExterna(a), pb = proxExterna(b);
      if (pa && pb) return pa.data < pb.data ? -1 : pa.data > pb.data ? 1 : 0;
      if (pa) return -1;
      if (pb) return 1;
    }
    return a.nome.localeCompare(b.nome, "pt");
  });
  const cop = s.config.ultimaCopia;
  const diasCop = cop ? diasEntre(cop, h) : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-bold text-texto">Crianças</h1>
        <Btn v="sec" className="whitespace-nowrap" onClick={() => go("criancaForm", { id: null })} aria-label="Nova criança">+ Criança</Btn>
      </div>
      <label htmlFor="procura" className="sr-only">Procurar criança</label>
      <input id="procura" className={ENT + " mb-2"} placeholder="Procurar" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex flex-wrap gap-2 mb-3">
        <Chip on={ordem === "nome"} onClick={() => setS((x) => ({ ...x, config: { ...x.config, ordem: "nome" } }))}>Por nome</Chip>
        <Chip on={ordem === "medica"} onClick={() => setS((x) => ({ ...x, config: { ...x.config, ordem: "medica" } }))}>Por consulta externa</Chip>
      </div>
      <button type="button" className="text-xs text-ardosia font-semibold underline mb-3" onClick={() => go("colarConsultas", {})}>Colar consultas (agenda)</button>

      <AlertasEnvio s={s} go={go} />
      {lista.length === 0 && <p className="text-sm text-sec py-6 text-center">Ainda não há crianças. Use "+ Criança" para começar.</p>}
      {lista.map((c) => {
        const pm = proxExterna(c);
        const reg = porRegistar(c);
        const rasc = c.rascunho && c.rascunho.texto && c.rascunho.texto.trim();
        const badges = [];
        if (rasc) badges.push(<Etiqueta key="r" cor="ambar">Rascunho</Etiqueta>);
        if (reg.length) badges.push(<Etiqueta key="g" cor="ambar">{reg.length === 1 ? "1 consulta por registar" : reg.length + " consultas por registar"}</Etiqueta>);
        if (fichaPorGerar(c)) badges.push(<Etiqueta key="f" cor="ardosia">Ficha por gerar</Etiqueta>);
        if (pm && diasEntre(h, pm.data) <= (s.config.diasAviso || 14) && novasParaMedico(c, pm.com).length > 0)
          badges.push(<Etiqueta key="p" cor="alerta">Para enviar antes da consulta</Etiqueta>);
        const ck = c.caderno ? c.caderno.estado : "nao";
        if (ck === "uso") badges.push(<Etiqueta key="c" cor="medio">Caderno em uso</Etiqueta>);
        if (ck === "entregue") badges.push(<Etiqueta key="c" cor="cinza">Caderno entregue</Etiqueta>);
        if (ck === "parado") badges.push(<Etiqueta key="c" cor="ambar">Caderno parado</Etiqueta>);
        const partes = [];
        const mn = proxMinha(c);
        if (mn) partes.push("Minha: " + fmt(mn.data));
        if (pm) partes.push(nomeCom(c, s.medicos, pm.com).split(" (")[0] + ": " + fmt(pm.data));
        return (
          <button key={c.id} type="button" onClick={() => go("processo", { id: c.id })}
            className={"w-full text-left bg-sup border rounded-2xl p-3 mb-2 flex gap-3 items-center transicao active:scale-[.99] " + (ativaId === c.id ? "border-ardosia" : "border-contorno")}>
            <Avatar nome={c.nome} />
            <span className="min-w-0 grow">
              <span className="block font-semibold text-texto truncate">{c.nome}{c.arquivada ? " (arquivada)" : ""}</span>
              <span className="block text-xs text-sec mt-0.5">{partes.length ? partes.join(" · ") : "Sem consultas previstas"}</span>
              {badges.length > 0 && <span className="flex flex-wrap gap-1 mt-1.5">{badges}</span>}
            </span>
          </button>
        );
      })}

      <p className={"text-xs mt-4 " + (cop === null || diasCop > 7 ? "text-ambar" : "text-sec")}>
        {cop === null ? "Ainda sem cópia de segurança." : "Última cópia de segurança há " + diasCop + (diasCop === 1 ? " dia." : " dias.")}
      </p>
      {s.criancas.some((c) => c.arquivada) && (
        <button type="button" className="text-xs text-sec underline mt-2" onClick={() => setArq(!arq)}>
          {arq ? "Ocultar arquivadas" : "Mostrar arquivadas"}
        </button>
      )}
    </div>
  );
}

/* ---------- criança: criar e editar ---------- */
const novaCrianca = (f) => ({
  id: uid(), criadoEm: agora(), arquivada: false, objetivos: [], preocupacoes: [], entradas: [], medicacao: [], envios: {}, ultimaFicha: null, rascunho: null,
  nome: f.nome.trim(), nascimento: f.nascimento, codigo: f.codigo.trim(), escola: f.escola.trim(), professor: f.professor.trim(),
  consultas: [], planoProximo: null, notas: null, caderno: f.caderno, autorizacao: f.autorizacao,
  medicosCrianca: f.medicosCrianca, tecnicos: f.tecnicos,
});
function CriancaForm({ s, setS, go, id }) {
  const existente = id ? s.criancas.find((c) => c.id === id) : null;
  const [f, setF] = useState(
    existente
      ? {
          nome: existente.nome, nascimento: existente.nascimento || "", codigo: existente.codigo || "", escola: existente.escola || "", professor: existente.professor || "",
          caderno: { ...(existente.caderno || { estado: "nao", desde: "" }) }, autorizacao: { ...(existente.autorizacao || { tipo: "", data: "" }) },
          medicosCrianca: (existente.medicosCrianca || []).map((m) => ({ ...m })), tecnicos: (existente.tecnicos || []).map((x) => ({ ...x })),
        }
      : {
          nome: "", nascimento: "", codigo: "", escola: "", professor: "",
          caderno: { estado: "nao", desde: "" }, autorizacao: { tipo: "", data: "" }, medicosCrianca: [], tecnicos: [],
        }
  );
  const [novoTec, setNovoTec] = useState({ nome: "", funcao: "" });
  const [erro, setErro] = useState("");
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));

  const acompanha = (mid) => f.medicosCrianca.find((m) => m.medicoId === mid);
  const alternarMedico = (mid, on) => set("medicosCrianca", on ? [...f.medicosCrianca, { medicoId: mid, partilha: false }] : f.medicosCrianca.filter((m) => m.medicoId !== mid));
  const partilhaMedico = (mid, on) => set("medicosCrianca", f.medicosCrianca.map((m) => (m.medicoId === mid ? { ...m, partilha: on } : m)));
  const addTecnico = () => {
    if (!novoTec.nome.trim()) { setErro("Escreva o nome do técnico."); return; }
    setErro("");
    set("tecnicos", [...f.tecnicos, { id: uid(), nome: novoTec.nome.trim(), funcao: novoTec.funcao.trim(), partilha: false }]);
    setNovoTec({ nome: "", funcao: "" });
  };
  const guardar = () => {
    if (!f.nome.trim()) { setErro("Escreva o nome da criança."); return; }
    if (existente) {
      setS((x) => ({ ...x, criancas: x.criancas.map((c) => (c.id === id ? { ...c, ...novaCrianca(f), id: c.id, criadoEm: c.criadoEm, arquivada: c.arquivada, objetivos: c.objetivos, preocupacoes: c.preocupacoes, entradas: c.entradas, medicacao: c.medicacao, envios: c.envios, ultimaFicha: c.ultimaFicha, rascunho: c.rascunho, consultas: c.consultas || [], planoProximo: c.planoProximo || null, notas: c.notas || null, pacote: c.pacote } : c)) }));
      go("processo", { id });
    } else {
      const novo = novaCrianca(f);
      setS((x) => ({ ...x, criancas: [...x.criancas, novo] }));
      go("processo", { id: novo.id });
    }
  };
  const arquivar = () => {
    setS((x) => ({ ...x, criancas: x.criancas.map((c) => (c.id === id ? { ...c, arquivada: !c.arquivada } : c)) }));
    go("lista");
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-texto mb-1">{existente ? "Editar criança" : "Nova criança"}</h1>

      <Rotulo>Identificação</Rotulo>
      <Campo id="nome" rotulo="Nome completo (primeiro nome e apelido)">
        <input id="nome" className={ENT} value={f.nome} onChange={(e) => set("nome", e.target.value)} autoComplete="off" />
      </Campo>
      <Campo id="nasc" rotulo="Data de nascimento">
        <input id="nasc" type="date" className={ENT} value={f.nascimento} onChange={(e) => set("nascimento", e.target.value)} />
      </Campo>
      <Campo id="esc" rotulo="Escola">
        <input id="esc" className={ENT} value={f.escola} onChange={(e) => set("escola", e.target.value)} autoComplete="off" />
      </Campo>
      <Campo id="prof" rotulo="Professor(a) ou diretor(a) de turma">
        <input id="prof" className={ENT} value={f.professor} onChange={(e) => set("professor", e.target.value)} autoComplete="off" />
      </Campo>
      <Campo id="cod" rotulo="Código do caso (opcional, para envios sem nome)">
        <input id="cod" className={ENT} value={f.codigo} onChange={(e) => set("codigo", e.target.value)} autoComplete="off" />
      </Campo>

      <Rotulo>Médicos que a acompanham</Rotulo>
      {s.medicos.length === 0 ? (
        <p className="text-sm text-sec mb-2">Acrescente primeiro os médicos em "Médicos" (menu de baixo). Depois volte aqui para os associar a esta criança.</p>
      ) : (
        s.medicos.map((m) => {
          const a = acompanha(m.id);
          return (
            <Cartao key={m.id} className="!p-3">
              <label className="flex gap-2 items-start text-sm text-texto">
                <input type="checkbox" className="mt-1" checked={!!a} onChange={(e) => alternarMedico(m.id, e.target.checked)} />
                <span><span className="font-semibold">{m.nome}</span>{m.especialidade ? <span className="text-sec"> · {m.especialidade}</span> : null}</span>
              </label>
              {a && (
                <label className="flex gap-2 items-start text-sm text-texto mt-2 ml-6">
                  <input type="checkbox" className="mt-1" checked={a.partilha} onChange={(e) => partilhaMedico(m.id, e.target.checked)} />
                  <span>Pode receber o ponto de situação</span>
                </label>
              )}
            </Cartao>
          );
        })
      )}

      <Rotulo>Outros técnicos</Rotulo>
      {f.tecnicos.map((x) => (
        <Cartao key={x.id} className="!p-3">
          <div className="flex justify-between gap-2 items-start text-sm">
            <span><span className="font-semibold text-texto">{x.nome}</span>{x.funcao ? <span className="text-sec"> · {x.funcao}</span> : null}</span>
            <button type="button" className="text-alerta text-xs underline shrink-0" onClick={() => set("tecnicos", f.tecnicos.filter((z) => z.id !== x.id))}>Remover</button>
          </div>
          <label className="flex gap-2 items-start text-sm text-texto mt-2">
            <input type="checkbox" className="mt-1" checked={x.partilha} onChange={(e) => set("tecnicos", f.tecnicos.map((z) => (z.id === x.id ? { ...z, partilha: e.target.checked } : z)))} />
            <span>Pode receber o ponto de situação</span>
          </label>
        </Cartao>
      ))}
      <div className="flex flex-wrap gap-2 items-end">
        <div className="grow basis-32">
          <label htmlFor="tn" className="block text-xs font-semibold text-sec mb-1">Nome</label>
          <input id="tn" className={ENT} value={novoTec.nome} onChange={(e) => setNovoTec({ ...novoTec, nome: e.target.value })} />
        </div>
        <div className="grow basis-32">
          <label htmlFor="tf" className="block text-xs font-semibold text-sec mb-1">Função (terapia da fala…)</label>
          <input id="tf" className={ENT} value={novoTec.funcao} onChange={(e) => setNovoTec({ ...novoTec, funcao: e.target.value })} />
        </div>
        <Btn v="sec" onClick={addTecnico}>Acrescentar</Btn>
      </div>

      <Rotulo>Autorização dos pais</Rotulo>
      <div className="flex flex-wrap gap-2 mb-2">
        {AUTORIZACAO.map(([k, t]) => <Chip key={k || "n"} on={f.autorizacao.tipo === k} onClick={() => set("autorizacao", { ...f.autorizacao, tipo: k })}>{t}</Chip>)}
      </div>
      <Campo id="autd" rotulo="Data (opcional)">
        <input id="autd" type="date" className={ENT} value={f.autorizacao.data} onChange={(e) => set("autorizacao", { ...f.autorizacao, data: e.target.value })} />
      </Campo>
      <p className="text-xs text-sec -mt-1 mb-2">A app regista o que decidir aqui e só propõe como destinatários quem tiver "Pode receber" marcado. Não confirma se a autorização existe nem o que cobre.</p>

      <Rotulo>Caderno de Bordo desta criança</Rotulo>
      <div className="flex flex-wrap gap-2 mb-2">
        {CADERNO.map(([k, t]) => <Chip key={k} on={f.caderno.estado === k} onClick={() => set("caderno", { ...f.caderno, estado: k })}>{t}</Chip>)}
      </div>
      <Campo id="cd" rotulo="Desde (opcional)">
        <input id="cd" type="date" className={ENT} value={f.caderno.desde || ""} onChange={(e) => set("caderno", { ...f.caderno, desde: e.target.value })} />
      </Campo>
      <p className="text-xs text-sec -mt-1 mb-2">Este estado é seu: a app não vê o telemóvel da família. O que ela vê sozinha é a data do último Resumo que colar com origem "Família".</p>
      <Rotulo>Ambiente escolhido pela criança</Rotulo>
      <div className="flex flex-wrap gap-2 mb-2">
        <Chip on={!f.caderno.escolha} onClick={() => set("caderno", { ...f.caderno, escolha: "" })}>Ainda não escolheu</Chip>
        {Object.keys(TEMAS_CB).map((k) => <Chip key={k} on={f.caderno.escolha === k} onClick={() => set("caderno", { ...f.caderno, escolha: k })}>{TEMAS_CB[k].nome}</Chip>)}
      </div>
      <p className="text-xs text-sec -mt-1 mb-2">A criança escolhe-o no Caderno, na consulta, e o guia vem com o ambiente. Registe-o aqui: a ficha di-lo à conversa, para o pacote e o HTML do paciente usarem o mesmo guia, e a app deixa de pedir o identificador de um pacote anterior que não existe.</p>

      <p className="text-xs text-sec mt-3">As consultas (previstas, realizadas e não realizadas) gerem-se no separador "Consultas" do Processo.</p>

      {erro && <p role="alert" className="text-sm text-alerta mt-3">{erro}</p>}
      <div className="flex flex-wrap gap-2 mt-5">
        <Btn v="pri" onClick={guardar}>Guardar</Btn>
        <Btn v="sec" onClick={() => go(existente ? "processo" : "lista", { id })}>Cancelar</Btn>
        {existente && <Btn v="gh" onClick={arquivar}>{existente.arquivada ? "Voltar a ativar" : "Arquivar"}</Btn>}
      </div>
    </div>
  );
}

/* ---------- médicos ---------- */
function Medicos({ s, setS, go }) {
  const [nome, setNome] = useState("");
  const [esp, setEsp] = useState("");
  const [editId, setEditId] = useState(null);
  const [erro, setErro] = useState("");
  const guardar = () => {
    if (!nome.trim()) { setErro("Escreva o nome do médico."); return; }
    setErro("");
    if (editId) setS((x) => ({ ...x, medicos: x.medicos.map((m) => (m.id === editId ? { ...m, nome: nome.trim(), especialidade: esp.trim() } : m)) }));
    else setS((x) => ({ ...x, medicos: [...x.medicos, { id: uid(), nome: nome.trim(), especialidade: esp.trim() }] }));
    setNome(""); setEsp(""); setEditId(null);
  };
  const remover = (m) => {
    if (!window.confirm("Remover " + m.nome + "? As consultas ainda previstas com este médico também são retiradas; as já registadas ficam.")) return;
    setS((x) => ({
      ...x,
      medicos: x.medicos.filter((k) => k.id !== m.id),
      criancas: x.criancas.map((c) => ({ ...c, consultas: (c.consultas || []).filter((cm) => !(cm.com === m.id && cm.estado === "prevista")) })),
    }));
  };
  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-3">Médicos</h1>
      {s.medicos.length === 0 && <p className="text-sm text-sec mb-3">Ainda não há médicos. Acrescente os que recebem pontos de situação, como a Dra. Inês.</p>}
      {s.medicos.map((m) => (
        <Cartao key={m.id} className="flex items-center justify-between gap-2">
          <div><p className="font-semibold text-texto">{m.nome}</p><p className="text-xs text-sec">{m.especialidade || "Sem especialidade"}</p></div>
          <div className="flex gap-3">
            <button type="button" className="text-xs underline text-sec" onClick={() => { setEditId(m.id); setNome(m.nome); setEsp(m.especialidade || ""); }}>Editar</button>
            <button type="button" className="text-xs underline text-alerta" onClick={() => remover(m)}>Remover</button>
          </div>
        </Cartao>
      ))}
      <Rotulo>{editId ? "Editar médico" : "Novo médico"}</Rotulo>
      <Campo id="mn" rotulo="Nome (por exemplo, Dra. Inês Oliveira)"><input id="mn" className={ENT} value={nome} onChange={(e) => setNome(e.target.value)} /></Campo>
      <Campo id="me" rotulo="Especialidade (pedopsiquiatra, neuropediatra, pediatra…)"><input id="me" className={ENT} value={esp} onChange={(e) => setEsp(e.target.value)} /></Campo>
      {erro && <p role="alert" className="text-sm text-alerta mb-2">{erro}</p>}
      <div className="flex gap-2">
        <Btn v="pri" onClick={guardar}>{editId ? "Guardar alterações" : "Acrescentar"}</Btn>
        {editId && <Btn v="sec" onClick={() => { setEditId(null); setNome(""); setEsp(""); }}>Cancelar edição</Btn>}
        <Btn v="sec" onClick={() => go("lista")}>Voltar</Btn>
      </div>
    </div>
  );
}

/* ---------- captura: uma só entrada ---------- */
/* uma entrada de fim de consulta (ou de um médico) marca a consulta desse dia como realizada, ou cria uma extra */
function ligarConsulta(k, r, dia) {
  const L = (k.consultas || []).slice();
  if (r.origem === "consulta") {
    const prev = L.find((x) => x.com === "eu" && x.data === dia && x.estado !== "realizada");
    if (prev) return L.map((x) => (x === prev ? { ...x, estado: "realizada" } : x));
    if (L.some((x) => x.com === "eu" && x.data === dia && x.estado === "realizada")) return L;
    return [...L, { id: uid(), data: dia, hora: "", com: "eu", estado: "realizada", motivo: "", nota: "", extra: true }];
  }
  if (r.origem === "medico" && r.medicoId) {
    const prev = L.find((x) => x.com === r.medicoId && x.data === dia && x.estado === "prevista");
    if (prev) return L.map((x) => (x === prev ? { ...x, estado: "realizada" } : x));
  }
  return L;
}
function Captura({ s, setS, go, cidInicial, origemInicial, medicoInicial, dataInicial }) {
  const ativas = s.criancas.filter((c) => !c.arquivada);
  const [cid, setCid] = useState(cidInicial || s.config.ultimaCrianca || (ativas[0] || {}).id || "");
  const c = s.criancas.find((x) => x.id === cid);
  const r = (c && c.rascunho) || { origem: origemInicial || "consulta", medicoId: medicoInicial || null, texto: "", data: dataInicial || hoje() };
  const [erro, setErro] = useState("");
  useEffect(() => {
    if ((origemInicial || dataInicial) && c && !(c.rascunho && c.rascunho.texto && c.rascunho.texto.trim())) setR({ origem: origemInicial || r.origem, medicoId: medicoInicial || null, data: dataInicial || r.data });
  }, []);
  const destsC = c ? destinatarios(c, s.medicos) : [];
  const dsel = r.origem === "sintese" ? (r.destKey === "outro" ? (r.destNome || "").trim() && "outro" : destsC.find((d) => d.key === r.destKey) ? r.destKey : "") : "";
  const setR = (patch) => setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === cid ? { ...k, rascunho: { ...r, ...patch } } : k)) }));

  if (ativas.length === 0)
    return (
      <div>
        <h1 className="text-lg font-bold text-texto mb-2">Nova entrada</h1>
        <p className="text-sm text-sec mb-3">Primeiro é preciso acrescentar uma criança.</p>
        <Btn v="pri" onClick={() => go("criancaForm", { id: null })}>+ Criança</Btn>
      </div>
    );

  const guardar = () => {
    if (!c) { setErro("Escolha a criança."); return; }
    if (!r.texto.trim()) { setErro("O texto está vazio."); return; }
    if (r.origem === "sintese" && !dsel) { setErro("Escolha a quem se dirige a síntese."); return; }
    setErro("");
    const eid = uid();
    const em = (r.data || hoje()) + "T" + agora().slice(11);
    setS((x) => ({
      ...x,
      config: { ...x.config, ultimaCrianca: cid },
      criancas: x.criancas.map((k) =>
        k.id !== cid ? k : { ...k, rascunho: null, consultas: ligarConsulta(k, r, em.slice(0, 10)), entradas: [...k.entradas, { id: eid, em, origem: r.origem, medicoId: r.origem === "medico" ? r.medicoId : null, texto: r.texto.trim(), marcas: [],
          ...(r.origem === "sintese" ? { destKey: r.destKey === "outro" ? "" : r.destKey, destNome: r.destKey === "outro" ? r.destNome.trim() : (destsC.find((d) => d.key === r.destKey) || {}).nome || "" } : {}) }] }
      ),
    }));
    go(r.origem === "sintese" ? "processo" : "marcar", { id: cid, eid });
  };

  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-3">Nova entrada</h1>
      <Campo id="cr" rotulo="Criança">
        <select id="cr" className={ENT} value={cid} onChange={(e) => setCid(e.target.value)}>
          {ativas.map((k) => <option key={k.id} value={k.id}>{k.nome}</option>)}
        </select>
      </Campo>
      <p className="text-xs font-semibold text-sec mb-1">Origem</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {ORIGENS.slice(0, 2).map((o) => <Chip key={o.k} on={r.origem === o.k} onClick={() => setR({ origem: o.k, medicoId: null })}>{o.t}</Chip>)}
        {s.medicos.map((m) => <Chip key={m.id} on={r.origem === "medico" && r.medicoId === m.id} onClick={() => setR({ origem: "medico", medicoId: m.id })}>{m.nome}</Chip>)}
        <Chip on={r.origem === "medico" && !r.medicoId} onClick={() => setR({ origem: "medico", medicoId: null })}>Outro médico</Chip>
        {ORIGENS.slice(2).map((o) => <Chip key={o.k} on={r.origem === o.k} onClick={() => setR({ origem: o.k, medicoId: null })}>{o.t}</Chip>)}
      </div>
      {r.origem === "sintese" && (
        <div className="mb-3 rounded-xl border border-ardosia/30 bg-sup2 p-3">
          <Campo id="dsx" rotulo="Dirigida a">
            <select id="dsx" className={ENT} value={r.destKey || ""} onChange={(e) => setR({ destKey: e.target.value })}>
              <option value="">Escolher…</option>
              {destsC.map((d) => <option key={d.key} value={d.key}>{d.nome}</option>)}
              <option value="outro">Outra pessoa (escrever o nome)</option>
            </select>
          </Campo>
          {r.destKey === "outro" && (
            <Campo id="dsn" rotulo="Nome do destinatário">
              <input id="dsn" className={ENT} value={r.destNome || ""} onChange={(e) => setR({ destNome: e.target.value })} />
            </Campo>
          )}
          {destsC.length === 0 && <p className="text-xs text-sec">Ninguém está marcado para receber. Em "Editar criança" pode associar médicos e técnicos.</p>}
          <p className="text-xs text-sec">Cole aqui a síntese já fechada na conversa e lida por si. Fica no Processo ligada a este destinatário e o ponto de situação propõe-na quando o escolher.</p>
        </div>
      )}
      <Campo id="dt" rotulo="Data da entrada">
        <input id="dt" type="date" className={ENT} value={r.data || hoje()} onChange={(e) => setR({ data: e.target.value })} />
      </Campo>
      <Campo id="tx" rotulo="Texto">
        <textarea id="tx" rows={13} className={ENT + " leading-relaxed"} value={r.texto} onChange={(e) => setR({ texto: e.target.value })}
          placeholder="Dite com o microfone do teclado ou cole o texto." />
      </Campo>
      <p className="text-xs text-sec -mt-2 mb-3 flex gap-2 items-start">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-ardosia" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>
        <span>Para ditar, toque no microfone do teclado do iPhone. O texto fica como rascunho e só entra no Processo quando carregar em Guardar. Releia e corrija antes.</span>
      </p>
      {erro && <p role="alert" className="text-sm text-alerta mb-2">{erro}</p>}
      <div className="flex flex-wrap gap-2">
        <Btn v="pri" onClick={guardar}>Guardar</Btn>
        <Btn v="sec" onClick={() => go("lista")}>Guardar rascunho e sair</Btn>
      </div>
    </div>
  );
}

/* ---------- marcar frases (toque), depois de guardar ---------- */
function Marcar({ s, setS, go, id, eid }) {
  const c = s.criancas.find((x) => x.id === id);
  const e = c && c.entradas.find((x) => x.id === eid);
  const [sel, setSel] = useState(-1);
  if (!c || !e) return <p className="text-sm text-sec">Entrada não encontrada.</p>;
  const fr = frases(e.texto);
  const tipoDe = (f) => { const m = e.marcas.find((x) => x.t === f); return m ? m.tipo : null; };

  const marcar = (frase, tipo) => {
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((k) => {
        if (k.id !== id) return k;
        const en = k.entradas.find((z) => z.id === eid);
        let marcas = en.marcas.filter((m) => m.t !== frase);
        let medicacao = k.medicacao.filter((m) => !(m.entradaId === eid && m.texto === frase));
        let preocupacoes = k.preocupacoes.filter((p) => !(p.entradaId === eid && p.texto === frase));
        if (tipo) {
          marcas = [...marcas, { t: frase, tipo }];
          if (tipo === "med") medicacao = [...medicacao, { id: uid(), em: en.em, fonte: rotuloOrigem(en, x.medicos), texto: frase, entradaId: eid }];
          if (tipo === "pre") preocupacoes = [...preocupacoes, { id: uid(), texto: frase, em: en.em, entradaId: eid }];
        }
        return { ...k, medicacao, preocupacoes, entradas: k.entradas.map((z) => (z.id === eid ? { ...z, marcas } : z)) };
      }),
    }));
  };
  const seguinte = () => go(e.origem === "consulta" ? "objetivos" : "processo", { id, eid });

  return (
    <div>
      <h1 className="text-lg font-bold text-texto">Entrada guardada</h1>
      <p className="text-sm text-sec mb-3">{c.nome} · {fmt(e.em)} · {rotuloOrigem(e, s.medicos)}. Se quiser, toque nas frases que interessam para as marcar. É opcional.</p>
      {fr.map((f, i) => {
        const t = tipoDe(f);
        return (
          <div key={i} className="mb-2">
            <button type="button" onClick={() => setSel(sel === i ? -1 : i)}
              className={"w-full text-left rounded-xl border px-3 py-2 text-[15px] transicao " + (t ? "border-ardosia bg-ardosia/5" : sel === i ? "border-medio bg-sup" : "border-contorno bg-sup")}>
              {f}
              <span className="flex flex-wrap gap-1 mt-1">
                {t && <Etiqueta cor="ardosia">{TIPOS[t]}</Etiqueta>}
                {!t && PARECE_MED.test(f) && <Etiqueta cor="ambar">parece medicação?</Etiqueta>}
              </span>
            </button>
            {sel === i && (
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.keys(TIPOS).map((k) => <Chip key={k} on={t === k} onClick={() => marcar(f, t === k ? null : k)}>{TIPOS[k]}</Chip>)}
                {t && <Btn v="gh" onClick={() => marcar(f, null)}>Limpar</Btn>}
              </div>
            )}
          </div>
        );
      })}
      <div className="flex gap-2 mt-4">
        <Btn v="pri" onClick={seguinte}>{e.origem === "consulta" ? "Seguinte: rever objetivos" : "Concluir"}</Btn>
        {e.origem === "consulta" && <Btn v="sec" onClick={() => go("processo", { id })}>Saltar a revisão</Btn>}
      </div>
    </div>
  );
}

/* ---------- revisão de objetivos: a decisão é sempre da autora ---------- */
const ACOES = [["manter", "Manter"], ["ajustar", "Ajustar"], ["concluido", "Concluído"], ["pausa", "Pausa"]];
function Objetivos({ s, setS, go, id, eid }) {
  const c = s.criancas.find((x) => x.id === id);
  const [dec, setDec] = useState({});
  const [novo, setNovo] = useState("");
  const [colar, setColar] = useState(false);
  const [colado, setColado] = useState("");
  const [aceita, setAceita] = useState({});
  const [decNao, setDecNao] = useState({});
  if (!c) return null;
  const e = eid ? c.entradas.find((x) => x.id === eid) : null;
  const ativos = objetivosDe(c, "curso");
  const pausados = objetivosDe(c, "pausa");
  const setD = (oid, patch) => setDec((d) => ({ ...d, [oid]: { acao: "manter", texto: "", ...(d[oid] || {}), ...patch } }));

  const aplicar = () => {
    const em = agora();
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((k) => {
        if (k.id !== id) return k;
        let objs = k.objetivos.map((o) => {
          const d = dec[o.id];
          if (!d || d.acao === "manter") return o;
          const a = atual(o);
          if (d.acao === "ajustar") { const t = (d.texto || "").trim(); return !t || t === a.texto ? o : { ...o, versoes: [...o.versoes, { em, texto: t, estado: "curso" }] }; }
          if (d.acao === "retomar") return { ...o, versoes: [...o.versoes, { em, texto: a.texto, estado: "curso" }] };
          return { ...o, versoes: [...o.versoes, { em, texto: a.texto, estado: d.acao }] };
        });
        if (novo.trim()) objs = [...objs, { id: uid(), versoes: [{ em, texto: novo.trim(), estado: "curso" }] }];
        return { ...k, objetivos: objs };
      }),
    }));
    go("processo", { id });
  };

  /* comparar objetivos colados (da conversa) com os atuais */
  const linhas = colado.split(/\n/).map((l) => l.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim()).filter(Boolean);
  const jaExiste = (l) => c.objetivos.some((o) => semAcentos(atual(o).texto) === semAcentos(l));
  const novos = linhas.map((l, i) => ({ l, i })).filter((z) => !jaExiste(z.l));
  const nao = ativos.filter((o) => !linhas.some((l) => semAcentos(l) === semAcentos(atual(o).texto)));
  const aplicarColado = () => {
    const em = agora();
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((k) => {
        if (k.id !== id) return k;
        let objs = k.objetivos.map((o) => {
          const d = decNao[o.id];
          if (!d || d === "manter" || !nao.some((n) => n.id === o.id)) return o;
          return { ...o, versoes: [...o.versoes, { em, texto: atual(o).texto, estado: d }] };
        });
        novos.forEach((z) => { if (aceita[z.i] !== false) objs = [...objs, { id: uid(), versoes: [{ em, texto: z.l, estado: "curso" }] }]; });
        return { ...k, objetivos: objs };
      }),
    }));
    go("processo", { id });
  };

  return (
    <div>
      <h1 className="text-lg font-bold text-texto">Rever objetivos</h1>
      <p className="text-sm text-sec mb-3">{c.nome}. A decisão é sua. Os objetivos anteriores ficam no histórico, com a data.</p>
      {e && (
        <details className="mb-3 bg-sup2 rounded-xl p-3">
          <summary className="text-sm font-semibold text-texto cursor-pointer">Entrada de {fmt(e.em)}</summary>
          <p className="text-sm text-texto mt-2 whitespace-pre-wrap">{e.texto}</p>
        </details>
      )}

      {ativos.length === 0 && <p className="text-sm text-sec mb-2">Ainda não há objetivos em curso. Acrescente o primeiro abaixo.</p>}
      {ativos.map((o) => {
        const d = dec[o.id] || { acao: "manter", texto: "" };
        return (
          <Cartao key={o.id}>
            <p className="text-[15px] text-texto">{atual(o).texto}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {ACOES.map(([k, t]) => <Chip key={k} on={d.acao === k} onClick={() => setD(o.id, { acao: k, texto: k === "ajustar" && !d.texto ? atual(o).texto : d.texto })}>{t}</Chip>)}
            </div>
            {d.acao === "ajustar" && (
              <textarea aria-label="Novo texto do objetivo" rows={3} className={ENT + " mt-2"} value={d.texto} onChange={(ev) => setD(o.id, { texto: ev.target.value })} />
            )}
          </Cartao>
        );
      })}

      {pausados.length > 0 && (
        <>
          <Rotulo>Em pausa</Rotulo>
          {pausados.map((o) => {
            const d = dec[o.id];
            return (
              <Cartao key={o.id} className="flex items-center justify-between gap-2">
                <span className="text-sm text-texto">{atual(o).texto}</span>
                <Chip on={d && d.acao === "retomar"} onClick={() => setD(o.id, { acao: d && d.acao === "retomar" ? "manter" : "retomar" })}>Retomar</Chip>
              </Cartao>
            );
          })}
        </>
      )}

      <Rotulo>Acrescentar objetivo</Rotulo>
      <textarea aria-label="Novo objetivo" rows={2} className={ENT} value={novo} onChange={(ev) => setNovo(ev.target.value)} placeholder="Descreva o comportamento que se quer trabalhar." />

      <div className="flex flex-wrap gap-2 mt-4">
        <Btn v="pri" onClick={aplicar}>Guardar revisão</Btn>
        <Btn v="sec" onClick={() => go("processo", { id })}>Sair sem alterar</Btn>
      </div>

      <Rotulo>Vieram objetivos atualizados da conversa?</Rotulo>
      {!colar ? (
        <Btn v="sec" onClick={() => setColar(true)}>Colar objetivos atualizados</Btn>
      ) : (
        <div>
          <textarea aria-label="Objetivos atualizados" rows={6} className={ENT} value={colado} onChange={(ev) => setColado(ev.target.value)} placeholder="Cole a lista, um objetivo por linha." />
          {linhas.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-semibold text-sec mb-1">Novos na lista colada</p>
              {novos.length === 0 && <p className="text-sm text-sec">Nenhum. Todos já existem.</p>}
              {novos.map((z) => (
                <label key={z.i} className="flex gap-2 items-start text-sm py-1">
                  <input type="checkbox" checked={aceita[z.i] !== false} onChange={(ev) => setAceita({ ...aceita, [z.i]: ev.target.checked })} />
                  <span>{z.l}</span>
                </label>
              ))}
              <p className="text-xs font-semibold text-sec mt-3 mb-1">Em curso e que não aparecem na lista colada</p>
              {nao.length === 0 && <p className="text-sm text-sec">Nenhum.</p>}
              {nao.map((o) => (
                <div key={o.id} className="py-1">
                  <p className="text-sm">{atual(o).texto}</p>
                  <div className="flex gap-2 mt-1">
                    {[["manter", "Manter"], ["concluido", "Concluído"], ["pausa", "Pausa"]].map(([k, t]) => (
                      <Chip key={k} on={(decNao[o.id] || "manter") === k} onClick={() => setDecNao({ ...decNao, [o.id]: k })}>{t}</Chip>
                    ))}
                  </div>
                </div>
              ))}
              <p className="text-xs text-sec mt-2">Um objetivo reescrito aparece como novo e o antigo na segunda lista. Decida o que fazer com cada um.</p>
              <Btn v="pri" className="mt-3" onClick={aplicarColado}>Aplicar</Btn>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- pacote da família: verificar, guardar e enviar ---------- */
const TEMAS_CB = {
  floresta: { nome: "Floresta", guia: "raposa" }, mar: { nome: "Mar", guia: "tartaruga" }, montanha: { nome: "Montanha", guia: "urso" },
  quinta: { nome: "Quinta", guia: "coelho" }, espaco: { nome: "Espaço", guia: "astronauta" }, "reino-encantado": { nome: "Reino encantado", guia: "cavaleiro" },
};
const nomeGuia = (g) => (g ? g.charAt(0).toUpperCase() + g.slice(1) : "");

/* as mesmas regras que o Caderno de Bordo aplica ao abrir um pacote */
function validarPacoteCB(p) {
  if (!p || typeof p !== "object" || Array.isArray(p)) return "O texto não é um pacote do Caderno de Bordo.";
  if (p.tipo === "copia") return "Este texto é uma cópia de segurança do Caderno, não um pacote.";
  if (p.tipo !== "pacote") return 'O pacote tem de ter "tipo": "pacote".';
  if (p.versao !== 1) return "O pacote tem de ser da versão 1.";
  if (!p.pacote || typeof p.pacote !== "object") return "O pacote não tem a secção \"pacote\".";
  if (!["rascunho", "validado"].includes(p.pacote.estado)) return 'O estado do pacote tem de ser "rascunho" ou "validado".';
  const c = p.crianca || {};
  if (!TEMAS_CB[c.tema]) return "O ambiente \"" + c.tema + "\" não existe no Caderno. Os ambientes são: " + Object.keys(TEMAS_CB).join(", ") + ".";
  if (TEMAS_CB[c.tema].guia !== c.guia) return "O guia \"" + c.guia + "\" não corresponde ao ambiente \"" + c.tema + "\" (esse ambiente usa " + TEMAS_CB[c.tema].guia + ").";
  if (p.modulos && p.modulos.termometro) return "O módulo do termómetro ainda não existe no Caderno.";
  if (p.correio && p.correio.itens !== undefined) {
    const it = p.correio.itens;
    if (!Array.isArray(it) || it.length > 8 || it.some((x) => !x || !x.id || typeof x.texto !== "string" || !x.texto.trim() || x.texto.length > 140)) return "A lista do Correio tem de ter até 8 itens, cada um com texto até 140 caracteres.";
  }
  if (p.orientacaoPais && p.orientacaoPais.cartoes !== undefined) {
    const ct = p.orientacaoPais.cartoes;
    if (!Array.isArray(ct) || ct.length > 8 || ct.some((x) => !x || !x.id || typeof x.titulo !== "string" || !x.titulo.trim())) return "As sugestões para os pais têm de ser até 8 cartões, cada um com título.";
  }
  if (p.missao) {
    const m = p.missao;
    if (!m.id || !Array.isArray(m.opcoes) || m.opcoes.length < 1 || m.opcoes.length > 3) return "A missão tem de ter 1 a 3 opções.";
    for (const o of m.opcoes) {
      if (!o.id || !o.titulo || !Array.isArray(o.passos) || o.passos.length < 1 || o.passos.length > 3) return "Cada opção da missão tem de ter 1 a 3 passos.";
      if (o.repeticoes !== undefined && (!Number.isInteger(o.repeticoes) || o.repeticoes < 2 || o.repeticoes > 7)) return "As repetições de uma opção têm de ser entre 2 e 7.";
    }
  }
  return null;
}
/* o que seguiu para a família, em resumo, para o Resumo completo do caso */
const instantaneoPacote = (j) => {
  try {
    const p = JSON.parse(j); const ss = (p.sessoes || []).slice(-1)[0];
    return {
      missao: p.missao ? { id: p.missao.id || "", convite: p.missao.convite || "", opcoes: (p.missao.opcoes || []).map((o) => o.titulo) } : null,
      sessao: ss ? { data: ss.data || "", texto: ss.oQueFizemos || "", crianca: ss.paraACrianca || "" } : null,
      cartoes: ((p.orientacaoPais || {}).cartoes || []).filter((x) => x.validado).map((x) => x.titulo),
    };
  } catch (e) { return null; }
};
const limparJson = (t) => t.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
const nomeFicheiroPacote = (c) => {
  const base = (c.codigo || iniciais(c.nome)).replace(/[^A-Za-z0-9_-]/g, "") || "criança";
  return "Pacote-" + base + "-" + hoje() + ".json";
};

function PacoteFamilia({ s, setS, go, id, textoInicial }) {
  const c = s.criancas.find((x) => x.id === id);
  const [passo, setPasso] = useState(textoInicial ? "colar" : "inicio");
  const [texto, setTexto] = useState(textoInicial || "");
  const [res, setRes] = useState(null);
  const [idExistente, setIdExistente] = useState("");
  const [msg, setMsg] = useState("");
  if (!c) return null;
  const pk = c.pacote || null;
  const ck = c.caderno ? c.caderno.estado : "nao";
  const alterar = (fn) => setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === id ? fn(k) : k)) }));

  const verificar = () => {
    let p;
    try { p = JSON.parse(limparJson(texto)); } catch (e) {
      setRes({ erro: "O texto não é um ficheiro de pacote legível. Cole-o completo, do primeiro { ao último }." }); return;
    }
    const erro = validarPacoteCB(p);
    if (erro) { setRes({ erro }); return; }
    const avisos = [];
    const pk0 = p.pacote || {};
    const apelido = partesNome(c.nome).length > 1 ? partesNome(c.nome).slice(-1)[0] : "";
    if (apelido.length >= 3 && semAcentos(JSON.stringify(p)).includes(semAcentos(apelido)))
      avisos.push("O texto do pacote contém o apelido da criança (" + apelido + "). O pacote da família não deve levar o apelido. Corrija na conversa e cole de novo.");
    let idFinal = pk0.id || "";
    let precisaId = false, aviso_id = "";
    if (pk && pk.id) {
      if (idFinal !== pk.id) { aviso_id = idFinal ? "O identificador deste pacote é diferente do guardado para esta criança. Com outro identificador, o Caderno da família recusa o pacote como sendo de outra criança. Foi trocado pelo identificador guardado." : "O pacote não tinha identificador. Foi usado o guardado para esta criança."; idFinal = pk.id; }
    } else if (ck !== "nao" && !(c.caderno && c.caderno.escolha)) {
      precisaId = true;
    }
    const esc = c.caderno && TEMAS_CB[c.caderno.escolha] ? c.caderno.escolha : null;
    if (esc && esc !== p.crianca.tema)
      avisos.push("A criança escolheu «" + TEMAS_CB[esc].nome + "» (" + nomeGuia(TEMAS_CB[esc].guia) + ") no Caderno e este pacote traz «" + TEMAS_CB[p.crianca.tema].nome + "» (" + nomeGuia(p.crianca.guia) + "). O Caderno mantém a escolha da criança, por isso o pacote não lhe troca o guia. Convém corrigir na conversa, para o pacote vir com o ambiente que ela escolheu.");
    if (!pk0.codigoCaso && c.codigo) avisos.push("O pacote não tem código do caso. Foi acrescentado o código desta criança.");
    setRes({ p, avisos, idFinal, aviso_id, precisaId });
    setPasso("rever");
  };

  const idEfetivo = () => {
    if (!res) return "";
    if (res.precisaId) return idExistente.trim();
    return res.idFinal || "p-" + uid();
  };
  const estadoAtual = res && res.p ? res.p.pacote.estado : "rascunho";
  const mudarEstado = (e) => setRes((r) => ({ ...r, p: { ...r.p, pacote: { ...r.p.pacote, estado: e, validadoEm: e === "validado" ? hoje() : null } } }));

  const guardar = () => {
    const idf = idEfetivo();
    if (!idf) { setMsg("Indique o identificador do pacote anterior desta criança, ou escolha que é o primeiro."); return; }
    const p = { ...res.p, pacote: { ...res.p.pacote, id: idf, codigoCaso: res.p.pacote.codigoCaso || c.codigo || "" } };
    alterar((k) => ({
      ...k,
      pacote: {
        id: idf, estado: p.pacote.estado, validadoEm: p.pacote.validadoEm || null, guia: p.crianca.guia, tema: p.crianca.tema,
        usarPersonagem: k.pacote ? k.pacote.usarPersonagem !== false : true, json: JSON.stringify(p, null, 2), atualizadoEm: agora(),
        ultimoEnvio: k.pacote ? k.pacote.ultimoEnvio : null, historico: k.pacote ? k.pacote.historico : [],
      },
    }));
    setMsg(""); setTexto(""); setRes(null); setPasso("enviar");
  };

  const registarEnvio = () => alterar((k) => ({ ...k, pacote: { ...k.pacote, ultimoEnvio: agora(), historico: [...(k.pacote.historico || []), { em: agora(), estado: k.pacote.estado, missao: (JSON.parse(k.pacote.json).missao || {}).id || "", resumo: instantaneoPacote(k.pacote.json) }] } }));
  const guardarFicheiro = () => {
    const blob = new Blob([pk.json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nomeFicheiroPacote(c);
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    registarEnvio(); setMsg("✓ Ficheiro criado. Se não o encontrar, procure na aplicação Ficheiros.");
  };
  const partilhar = async () => {
    try {
      const f = new File([pk.json], nomeFicheiroPacote(c), { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); registarEnvio(); setMsg("✓ Partilhado."); }
      else setMsg("Este aparelho não partilha ficheiros a partir daqui. Use \"Guardar ficheiro\" e partilhe-o a partir da aplicação Ficheiros.");
    } catch (e) {}
  };
  const copiarPacote = async () => { const ok = await copiar(pk.json); if (ok) { registarEnvio(); setMsg("✓ Copiado. A família só consegue abrir o pacote como ficheiro, por isso isto serve para o guardar noutro sítio."); } else setMsg("Não foi possível copiar."); };

  const resumoPacote = (p) => {
    const L = [];
    L.push(["Guia e ambiente", nomeGuia(p.crianca.guia) + " · " + TEMAS_CB[p.crianca.tema].nome]);
    L.push(["Escrita da criança", p.crianca.escrita ? "sim" : "não"]);
    L.push(["Sessões", (p.sessoes || []).length ? (p.sessoes.length + " (última " + fmtAno(p.sessoes.slice().sort((a, b) => (a.data < b.data ? 1 : -1))[0].data) + ")") : "nenhuma"]);
    if (p.missao) L.push(["Missão", fmtAno(p.missao.id) + " · " + p.missao.opcoes.map((o) => o.titulo).join(" / ")]);
    else L.push(["Missão", "nenhuma nova"]);
    if (p.correio && p.correio.itens) L.push(["Correio", p.correio.itens.length + " itens"]);
    if (p.orientacaoPais && p.orientacaoPais.cartoes) { const ct = p.orientacaoPais.cartoes; L.push(["Sugestões aos pais", ct.length + " cartões, " + ct.filter((x) => x.validado).length + " validados (só estes aparecem)"]); }
    return L;
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-texto">Pacote da família</h1>
      <p className="text-sm text-sec mb-2">{c.nome}</p>

      {passo === "inicio" && (
        <div>
          <Cartao>
            <Linha r="Caderno">{rotuloCaderno(ck)}</Linha>
            <Linha r="Pacote">{pk ? (pk.estado === "validado" ? "Validado" : "Rascunho") + " · atualizado em " + fmtAno(pk.atualizadoEm) : "Ainda não há pacote guardado"}</Linha>
            <Linha r="Identificador">{pk ? <span className="font-mono text-xs break-all">{pk.id}</span> : "—"}</Linha>
            <Linha r="Último envio">{pk && pk.ultimoEnvio ? fmtAno(pk.ultimoEnvio) : "—"}</Linha>
          </Cartao>
          <div className="flex flex-wrap gap-2">
            <Btn v="pri" onClick={() => { setPasso("colar"); setRes(null); setMsg(""); }}>Colar pacote novo</Btn>
            {pk && <Btn v="sec" onClick={() => { setPasso("enviar"); setMsg(""); }}>Enviar o guardado</Btn>}
          </div>
          {pk && (
            <div className="mt-4">
              <Rotulo>Identidade visual</Rotulo>
              <Cartao>
                <label className="flex gap-2 items-start text-sm text-texto">
                  <input type="checkbox" className="mt-1" checked={pk.usarPersonagem !== false} onChange={(e) => alterar((k) => ({ ...k, pacote: { ...k.pacote, usarPersonagem: e.target.checked } }))} />
                  <span>Usar o mesmo guia e ambiente ({nomeGuia(pk.guia)} · {TEMAS_CB[pk.tema] ? TEMAS_CB[pk.tema].nome : pk.tema}) no HTML do paciente</span>
                </label>
                <p className="text-xs text-sec mt-2">A ficha passa a dizê-lo à conversa da criança. Desligue quando a idade já não fizer sentido.</p>
              </Cartao>
            </div>
          )}
          {pk && (pk.historico || []).length > 0 && (
            <div>
              <Rotulo>Envios anteriores</Rotulo>
              {pk.historico.slice().reverse().map((h, i) => (
                <p key={i} className="text-sm text-texto py-0.5">{fmtAno(h.em)} · {h.estado === "validado" ? "validado" : "rascunho"}{h.missao ? " · missão de " + fmtAno(h.missao) : ""}</p>
              ))}
            </div>
          )}
          <Btn v="sec" className="mt-4" onClick={() => go("processo", { id })}>Voltar ao Processo</Btn>
        </div>
      )}

      {passo === "colar" && (
        <div>
          <p className="text-sm text-sec mb-2">Cole aqui o pacote que a conversa da criança gerou.</p>
          <label htmlFor="pac" className="sr-only">Pacote</label>
          <textarea id="pac" rows={14} className={ENT + " font-mono text-[12px]"} value={texto} onChange={(e) => { setTexto(e.target.value); setRes(null); }} />
          {res && res.erro && <p role="alert" className="text-sm text-alerta mt-2">{res.erro}</p>}
          <div className="flex gap-2 mt-3">
            <Btn v="pri" onClick={verificar}>Verificar</Btn>
            <Btn v="sec" onClick={() => setPasso("inicio")}>Voltar</Btn>
          </div>
        </div>
      )}

      {passo === "rever" && res && res.p && (
        <div>
          <p className="text-sm text-ardosia font-semibold mb-2">✓ O pacote cumpre as regras do Caderno.</p>
          {res.aviso_id && <p className="text-sm text-ambar mb-2">{res.aviso_id}</p>}
          {res.avisos.map((a, i) => <p key={i} className="text-sm text-ambar mb-2">{a}</p>)}
          {res.precisaId && (
            <Cartao className="border-ambar/40">
              <p className="text-sm text-texto">O Caderno desta criança já foi criado ({rotuloCaderno(ck).toLowerCase()}), mas a app ainda não tem o identificador dele. Cole o identificador do pacote anterior (o campo "id" dentro de "pacote"). Se for mesmo o primeiro pacote desta criança, deixe em branco e escolha "Primeiro pacote".</p>
              <label htmlFor="ide" className="sr-only">Identificador do pacote anterior</label>
              <input id="ide" className={ENT + " mt-2 font-mono text-xs"} value={idExistente} onChange={(e) => setIdExistente(e.target.value)} />
              <Btn v="gh" onClick={() => { setRes({ ...res, precisaId: false, idFinal: res.p.pacote.id || "" }); }}>Primeiro pacote</Btn>
            </Cartao>
          )}
          <Cartao>
            {resumoPacote(res.p).map(([r, v]) => <Linha key={r} r={r}>{v}</Linha>)}
          </Cartao>
          <p className="text-xs font-semibold text-sec mb-1">Estado (a decisão é sua)</p>
          <div className="flex gap-2 mb-1">
            <Chip on={estadoAtual === "rascunho"} onClick={() => mudarEstado("rascunho")}>Rascunho</Chip>
            <Chip on={estadoAtual === "validado"} onClick={() => mudarEstado("validado")}>Validado</Chip>
          </div>
          <p className="text-xs text-sec mb-3">Em rascunho, o Caderno mostra uma faixa "Rascunho" em todos os ecrãs. Só passe a validado depois de ler o conteúdo.</p>
          {msg && <p role="alert" className="text-sm text-alerta mb-2">{msg}</p>}
          <div className="flex gap-2">
            <Btn v="pri" onClick={guardar}>Guardar pacote</Btn>
            <Btn v="sec" onClick={() => setPasso("colar")}>Voltar</Btn>
          </div>
        </div>
      )}

      {passo === "enviar" && pk && (
        <div>
          <Cartao>
            <Linha r="Estado">{pk.estado === "validado" ? "Validado" : "Rascunho"}</Linha>
            <Linha r="Ficheiro"><span className="text-xs">{nomeFicheiroPacote(c)}</span></Linha>
          </Cartao>
          <div className="flex flex-wrap gap-2">
            <Btn v="pri" onClick={guardarFicheiro}>Guardar ficheiro</Btn>
            {typeof navigator !== "undefined" && !!navigator.share && <Btn v="sec" onClick={partilhar}>Partilhar</Btn>}
            <Btn v="sec" onClick={copiarPacote}>Copiar texto</Btn>
          </div>
          <p role="status" aria-live="polite" className="text-sm text-ardosia mt-2 min-h-[1.25rem]">{msg}</p>
          <p className="text-xs text-sec">Nada é enviado sem o seu gesto. A família abre o ficheiro no Caderno de Bordo, em "Abrir um pacote novo". Por email costuma ser mais seguro do que por WhatsApp.</p>
          <div className="flex gap-2 mt-4">
            <Btn v="sec" onClick={() => setPasso("inicio")}>Voltar</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
/* chave antiga do código de acesso (retirado na v1.8); só se apaga, se existir */
const CHAVE_COD = "gp:codigo";
/* ---------- consultas: calendário previsto e efetivo ---------- */
const comOpcoes = (c, medicos) => {
  const ids = (c.medicosCrianca || []).map((m) => m.medicoId).filter((id) => medicos.some((m) => m.id === id));
  const meds = (ids.length ? ids : medicos.map((m) => m.id)).map((id) => ({ key: id, nome: nomeMedico(medicos, id) }));
  const tecs = (c.tecnicos || []).map((t) => ({ key: "t:" + t.id, nome: t.nome + (t.funcao ? " (" + t.funcao + ")" : "") }));
  return [{ key: "eu", nome: "Eu (consulta de psicologia)" }, ...meds, ...tecs];
};

function FormConsulta({ c, s, inicial, aoGuardar, aoCancelar, aoApagar }) {
  const [f, setF] = useState(inicial);
  const [erro, setErro] = useState("");
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const ops = comOpcoes(c, s.medicos);
  const guardar = () => {
    if (!f.data) { setErro("Escolha a data."); return; }
    if (f.estado === "nao" && !f.motivo) { setErro("Indique o motivo."); return; }
    setErro(""); aoGuardar({ ...f, hora: (f.hora || "").trim(), nota: (f.nota || "").trim(), motivo: f.estado === "nao" ? f.motivo : "" });
  };
  return (
    <Cartao className="mt-2">
      <Campo id="cdt" rotulo="Data"><input id="cdt" type="date" className={ENT} value={f.data} onChange={(e) => set("data", e.target.value)} /></Campo>
      <Campo id="chr" rotulo="Hora (opcional)"><input id="chr" className={ENT} value={f.hora || ""} onChange={(e) => set("hora", e.target.value)} placeholder="15:30" /></Campo>
      <Campo id="ccm" rotulo="Com quem">
        <select id="ccm" className={ENT} value={f.com} onChange={(e) => set("com", e.target.value)}>
          {ops.map((o) => <option key={o.key} value={o.key}>{o.nome}</option>)}
        </select>
      </Campo>
      <p className="text-xs font-semibold text-sec mb-1">Estado</p>
      <div className="flex flex-wrap gap-2 mb-2">
        <Chip on={f.estado === "prevista"} onClick={() => set("estado", "prevista")}>Prevista</Chip>
        <Chip on={f.estado === "realizada"} onClick={() => set("estado", "realizada")}>Realizada</Chip>
        <Chip on={f.estado === "nao"} onClick={() => set("estado", "nao")}>Não realizada</Chip>
      </div>
      {f.estado === "nao" && (
        <div className="mb-2">
          <p className="text-xs font-semibold text-sec mb-1">Motivo</p>
          <div className="flex flex-wrap gap-2">{MOTIVOS.map(([k, t]) => <Chip key={k} on={f.motivo === k} onClick={() => set("motivo", k)}>{t}</Chip>)}</div>
        </div>
      )}
      <label className="flex gap-2 items-center text-sm mb-2"><input type="checkbox" checked={!!f.extra} onChange={(e) => set("extra", e.target.checked)} /> Consulta extra (marcada fora do previsto)</label>
      <Campo id="cnt" rotulo="Nota (opcional)"><textarea id="cnt" rows={2} className={ENT} value={f.nota || ""} onChange={(e) => set("nota", e.target.value)} /></Campo>
      {erro && <p role="alert" className="text-sm text-alerta mb-2">{erro}</p>}
      <div className="flex flex-wrap gap-2">
        <Btn v="pri" onClick={guardar}>Guardar</Btn>
        <Btn v="sec" onClick={aoCancelar}>Cancelar</Btn>
        {aoApagar && <Btn v="gh" onClick={aoApagar}>Apagar</Btn>}
      </div>
    </Cartao>
  );
}

function SeparadorConsultas({ s, setS, go, c }) {
  const id = c.id;
  const [desde, setDesde] = useState("");
  const [edit, setEdit] = useState(null);       // null | "nova" | id da consulta
  const [naoId, setNaoId] = useState(null);     // consulta por registar a marcar como não realizada
  const [motivo, setMotivo] = useState("");
  const [nota, setNota] = useState("");
  const h = hoje();
  const todas = (c.consultas || []).slice().sort(porData);
  const reg = porRegistar(c);
  const prox = todas.filter((x) => x.estado === "prevista" && x.data >= h);
  const feitas = todas.filter((x) => x.estado !== "prevista").reverse();
  const k = contagemEu(c, desde);
  const alterar = (fn) => setS((x) => ({ ...x, criancas: x.criancas.map((z) => (z.id === id ? { ...z, consultas: fn(z.consultas || []) } : z)) }));
  const nova = () => ({ id: uid(), data: h, hora: "", com: "eu", estado: "prevista", motivo: "", nota: "", extra: false });

  const realizada = (x) => {
    alterar((L) => L.map((z) => (z.id === x.id ? { ...z, estado: "realizada" } : z)));
    if (x.com === "eu") go("captura", { id, origem: "consulta", data: x.data });
    else if (!x.com.startsWith("t:")) go("captura", { id, origem: "medico", medico: x.com, data: x.data });
    else go("captura", { id, origem: "eu", data: x.data });
  };
  const naoRealizada = (x) => {
    if (!motivo) return;
    alterar((L) => L.map((z) => (z.id === x.id ? { ...z, estado: "nao", motivo, nota: nota.trim() } : z)));
    setNaoId(null); setMotivo(""); setNota("");
  };
  const guardarForm = (v) => { alterar((L) => (L.some((z) => z.id === v.id) ? L.map((z) => (z.id === v.id ? v : z)) : [...L, v])); setEdit(null); };
  const apagar = (v) => { if (window.confirm("Apagar esta consulta do calendário?")) { alterar((L) => L.filter((z) => z.id !== v.id)); setEdit(null); } };
  const linha = (x) => (
    <div key={x.id} className="py-1.5 border-b border-contorno last:border-0">
      <div className="flex justify-between gap-2 items-start">
        <p className="text-sm text-texto min-w-0">
          <span className="font-semibold">{fmtAno(x.data)}{x.hora ? " · " + x.hora : ""}</span> · {nomeCom(c, s.medicos, x.com)}{" "}
          {x.estado === "realizada" && <Etiqueta cor="ardosia">Realizada</Etiqueta>}
          {x.estado === "nao" && <Etiqueta cor="ambar">Não realizada</Etiqueta>}
          {x.estado === "prevista" && <Etiqueta>Prevista</Etiqueta>}
          {x.extra && <Etiqueta cor="medio">Extra</Etiqueta>}
        </p>
        <button type="button" className="text-xs text-sec underline shrink-0" onClick={() => setEdit(edit === x.id ? null : x.id)}>Editar</button>
      </div>
      {x.estado === "nao" && <p className="text-xs text-sec">{motivoTxt(x.motivo)}{x.nota ? " · " + x.nota : ""}</p>}
      {x.estado !== "nao" && x.nota && <p className="text-xs text-sec">{x.nota}</p>}
      {edit === x.id && <FormConsulta c={c} s={s} inicial={x} aoGuardar={guardarForm} aoCancelar={() => setEdit(null)} aoApagar={() => apagar(x)} />}
    </div>
  );

  return (
    <div className="subir">
      <Rotulo>Contagem das minhas consultas</Rotulo>
      <Cartao>
        <p className="text-sm text-texto">{textoContagem(k)}</p>
        <Campo id="cdesde" rotulo="Desde (vazio = desde o início)"><input id="cdesde" type="date" className={ENT} value={desde} onChange={(e) => setDesde(e.target.value)} /></Campo>
        <p className="text-xs text-sec -mt-1">É o que registou na app. Não é um registo oficial de assiduidade.</p>
      </Cartao>

      {reg.length > 0 && (
        <>
          <Rotulo>Por registar</Rotulo>
          {reg.map((x) => (
            <Cartao key={x.id} className="border-ambar/40">
              <p className="text-sm text-texto"><span className="font-semibold">{fmtAno(x.data)}{x.hora ? " · " + x.hora : ""}</span> · {nomeCom(c, s.medicos, x.com)}</p>
              <p className="text-xs text-sec mb-2">A data já passou. Realizou-se?</p>
              {naoId === x.id ? (
                <div>
                  <p className="text-xs font-semibold text-sec mb-1">Motivo</p>
                  <div className="flex flex-wrap gap-2 mb-2">{MOTIVOS.map(([kk, t]) => <Chip key={kk} on={motivo === kk} onClick={() => setMotivo(kk)}>{t}</Chip>)}</div>
                  <label htmlFor="nmot" className="sr-only">Nota sobre o motivo</label>
                  <textarea id="nmot" rows={2} className={ENT + " mb-2"} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Nota (opcional)" />
                  <div className="flex gap-2"><Btn v="pri" onClick={() => naoRealizada(x)}>Guardar</Btn><Btn v="sec" onClick={() => { setNaoId(null); setMotivo(""); }}>Cancelar</Btn></div>
                </div>
              ) : (
                <div className="flex gap-2"><Btn v="pri" onClick={() => realizada(x)}>Realizada</Btn><Btn v="sec" onClick={() => setNaoId(x.id)}>Não realizada</Btn></div>
              )}
            </Cartao>
          ))}
        </>
      )}

      <Rotulo>Previstas</Rotulo>
      <Cartao>
        {prox.length === 0 && <p className="text-sm text-sec">Sem consultas previstas.</p>}
        {prox.map(linha)}
        {edit === "nova"
          ? <FormConsulta c={c} s={s} inicial={nova()} aoGuardar={guardarForm} aoCancelar={() => setEdit(null)} />
          : <Btn v="sec" className="mt-2" onClick={() => setEdit("nova")}>+ Consulta</Btn>}
      </Cartao>

      <Rotulo>Realizadas e não realizadas</Rotulo>
      <Cartao>
        {feitas.length === 0 && <p className="text-sm text-sec">Ainda sem consultas registadas.</p>}
        {feitas.map(linha)}
      </Cartao>
      <p className="text-xs text-sec mt-2">Para juntar muitas consultas de uma vez (a agenda do mês), use "Colar consultas" na lista de crianças.</p>
    </div>
  );
}

/* ---------- alertas de envio antes das consultas externas ---------- */
function AlertasEnvio({ s, go, so }) {
  const dias = s.config.diasAviso || 14;
  const L = alertasEnvio(s, dias, so);
  if (!L.length) return null;
  return (
    <div className="mb-3 rounded-2xl border border-ambar/40 bg-sup p-3">
      <p className="text-sm font-semibold text-ambar mb-1">Para enviar antes das consultas</p>
      {L.map((a, i) => (
        <div key={a.cons.id + i} className="py-1.5 border-b border-contorno last:border-0">
          <p className="text-sm text-texto">
            {!so && <span className="font-semibold">{a.c.nome} · </span>}{a.dest.nome.split(" (")[0]}, {a.falta === 0 ? "hoje" : a.falta === 1 ? "amanhã" : "dia " + fmt(a.cons.data) + " (em " + a.falta + " dias)"}
          </p>
          <p className="text-xs text-sec">{a.envio ? "Último envio a esta pessoa: " + fmtAno(a.envio) + "." : "Ainda não enviou nada a esta pessoa."}{a.semEnvio && a.envio ? " Nada enviado desde a última consulta dela." : ""}</p>
          <button type="button" className="text-xs text-ardosia font-semibold underline mt-0.5" onClick={() => go("ficha", { id: a.c.id, pedido: "sintese", dest: a.dest.key })}>Preparar síntese</button>
        </div>
      ))}
    </div>
  );
}

/* ---------- colar consultas (agenda) ---------- */
function lerDataHora(t) {
  const m1 = t.match(/^(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{1,2}[:h]\d{2}))?$/);
  const m2 = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})(?:\s+(\d{1,2}[:h]\d{2}))?$/);
  let a, mo, d, hr = "";
  if (m1) { a = m1[1]; mo = m1[2]; d = m1[3]; hr = m1[4] || ""; }
  else if (m2) { a = m2[3]; mo = ("0" + m2[2]).slice(-2); d = ("0" + m2[1]).slice(-2); hr = m2[4] || ""; }
  else return null;
  const dt = new Date(a + "-" + mo + "-" + d + "T12:00:00");
  if (isNaN(dt) || dt.getMonth() + 1 !== Number(mo)) return null;
  return { data: a + "-" + mo + "-" + d, hora: hr.replace("h", ":") };
}
function interpretarConsultas(txt, s) {
  const linhas = txt.split(/\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#") && !/^```/.test(l));
  return linhas.map((l) => {
    const p = l.split(/\s*[;|\t]\s*/);
    if (p.length < 3) return { l, erro: "Linha incompleta: esperava data ; com quem ; criança." };
    const dh = lerDataHora(p[0]);
    if (!dh) return { l, erro: "Data não reconhecida (use AAAA-MM-DD)." };
    const nomeC = semAcentos(p.slice(2).join(" "));
    const cs = s.criancas.filter((k) => semAcentos(k.nome) === nomeC);
    if (cs.length === 0) return { l, erro: "Criança não encontrada na app." };
    if (cs.length > 1) return { l, erro: "Há mais de uma criança com esse nome." };
    const c = cs[0];
    const q = semAcentos(p[1]);
    let com = null;
    if (["eu", "comigo", "psicologia", "ricardina"].includes(q)) com = "eu";
    else {
      const ms = s.medicos.filter((m) => semAcentos(m.nome) === q || semAcentos(m.nome).includes(q) || q.includes(semAcentos(m.nome)));
      const ts = (c.tecnicos || []).filter((t) => semAcentos(t.nome) === q || (q.length > 3 && semAcentos(t.nome).includes(q)));
      if (ms.length + ts.length === 1) com = ms.length ? ms[0].id : "t:" + ts[0].id;
      else if (ms.length + ts.length > 1) return { l, erro: "Mais de uma pessoa corresponde a \"" + p[1] + "\"." };
    }
    if (!com) return { l, erro: "Pessoa não reconhecida: " + p[1] + ". Acrescente-a em Médicos ou nos técnicos da criança." };
    if ((c.consultas || []).some((x) => x.com === com && x.data === dh.data)) return { l, c, com, ...dh, ignorada: "Já existe nessa data." };
    return { l, c, com, ...dh };
  });
}
function ColarConsultas({ s, setS, go }) {
  const [txt, setTxt] = useState("");
  const [res, setRes] = useState(null);
  const lerr = () => setRes(interpretarConsultas(txt, s));
  const validas = res ? res.filter((r) => !r.erro && !r.ignorada) : [];
  const guardar = () => {
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((c) => {
        const novas = validas.filter((r) => r.c.id === c.id);
        if (!novas.length) return c;
        const L = (c.consultas || []).slice();
        novas.forEach((r) => { if (!L.some((z) => z.com === r.com && z.data === r.data)) L.push({ id: uid(), data: r.data, hora: r.hora || "", com: r.com, estado: "prevista", motivo: "", nota: "", extra: false }); });
        return { ...c, consultas: L };
      }),
    }));
    go("lista", {});
  };
  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-1">Colar consultas</h1>
      <p className="text-sm text-sec mb-3">Uma linha por consulta: data ; com quem ; criança. Por exemplo: 2026-12-22 ; eu ; Nome da criança. Entram como previstas. Antes de guardar, vê o que a app percebeu.</p>
      <label htmlFor="cc" className="sr-only">Consultas a colar</label>
      <textarea id="cc" rows={10} className={ENT + " text-[13px]"} value={txt} onChange={(e) => { setTxt(e.target.value); setRes(null); }} placeholder="2026-12-22 ; eu ; Nome da criança" />
      <div className="flex gap-2 mt-2"><Btn v="pri" onClick={lerr}>Ler</Btn><Btn v="sec" onClick={() => go("lista", {})}>Cancelar</Btn></div>
      {res && (
        <div className="mt-4">
          <Rotulo>O que a app percebeu</Rotulo>
          <Cartao>
            {res.length === 0 && <p className="text-sm text-sec">Não encontrei linhas.</p>}
            {res.map((r, i) => (
              <div key={i} className="py-1.5 border-b border-contorno last:border-0 text-sm">
                {r.erro ? <><p className="text-alerta">{r.l}</p><p className="text-xs text-alerta">{r.erro}</p></>
                  : r.ignorada ? <><p className="text-sec">{r.c.nome} · {fmtAno(r.data)} · {nomeCom(r.c, s.medicos, r.com)}</p><p className="text-xs text-sec">{r.ignorada}</p></>
                  : <p className="text-texto">{r.c.nome} · {fmtAno(r.data)}{r.hora ? " " + r.hora : ""} · {nomeCom(r.c, s.medicos, r.com)}</p>}
              </div>
            ))}
          </Cartao>
          <p className="text-sm text-texto mt-2">{validas.length} para guardar{res.some((r) => r.erro) ? ". As linhas a vermelho não entram: corrija-as e leia de novo." : "."}</p>
          <Btn v="pri" className="mt-2" onClick={guardar} disabled={validas.length === 0}>Guardar {validas.length} consultas</Btn>
        </div>
      )}
    </div>
  );
}

/* ---------- notas para materiais (perfil de trabalho da criança) ---------- */
function NotasMateriais({ s, setS, go, id }) {
  const c = s.criancas.find((x) => x.id === id);
  const [f, setF] = useState((c && c.notas && c.notas.campos) || {});
  if (!c) return null;
  const guardar = () => {
    const campos = {};
    NOTAS_CAMPOS.forEach(([k]) => { const v = (f[k] || "").trim(); if (v) campos[k] = v; });
    setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === id ? { ...k, notas: { campos, em: agora() } } : k)) }));
    go("processo", { id });
  };
  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-1">Notas para materiais</h1>
      <p className="text-sm text-sec mb-1">{c.nome}. Servem para a conversa criar o plano de sessão, o HTML do paciente e a folha de registo à medida desta criança. Descreva comportamentos e o que funciona, nunca rótulos.</p>
      <p className="text-xs text-sec mb-3">Ficam só na sua app e na ficha. Nunca entram no pacote da família, nas sínteses para colegas nem no ponto de situação.</p>
      {NOTAS_CAMPOS.map(([k, t, dica]) => (
        <Campo key={k} id={"n-" + k} rotulo={t}>
          <textarea id={"n-" + k} rows={2} className={ENT} value={f[k] || ""} placeholder={dica} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
        </Campo>
      ))}
      <div className="flex gap-2 mt-3"><Btn v="pri" onClick={guardar}>Guardar</Btn><Btn v="sec" onClick={() => go("processo", { id })}>Cancelar</Btn></div>
    </div>
  );
}
/* ---------- atualização do caso: um só bloco vindo da conversa ---------- */
function interpretarBloco(txt) {
  const linhas = txt.split(/\n/).filter((l) => !/^\s*```/.test(l));
  const sec = {};
  let atual = null, achou = false;
  linhas.forEach((l) => {
    const m = l.trim().match(/^={2,}\s*(.+?)\s*={2,}$/);
    if (m) {
      const k = semAcentos(m[1]);
      if (k === "fim") { atual = null; return; }
      if (["objetivos", "plano da proxima consulta", "pacote", "atualizacao do caso"].includes(k)) { atual = k; sec[k] = []; achou = true; return; }
      atual = null; return;
    }
    if (atual) sec[atual].push(l);
  });
  if (!achou) return { erro: "Não encontrei o bloco de atualização do caso. Cole-o completo, com as linhas === ATUALIZAÇÃO DO CASO === e === FIM ===." };
  const obj = { curso: [], pausa: [] };
  if (sec["objetivos"]) {
    let alvo = "curso";
    sec["objetivos"].forEach((l) => {
      const t = l.trim(); if (!t) return;
      if (/^\(?\s*em pausa\s*\)?:?$/i.test(t)) { alvo = "pausa"; return; }
      if (/^\(?\s*em curso\s*\)?:?$/i.test(t)) { alvo = "curso"; return; }
      const limpo = t.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim();
      if (limpo) obj[alvo].push(limpo);
    });
  }
  const plano = sec["plano da proxima consulta"] ? sec["plano da proxima consulta"].join("\n").trim() : "";
  const pacote = sec["pacote"] ? sec["pacote"].join("\n").trim() : "";
  const meta = (sec["atualizacao do caso"] || []).join("\n");
  return { obj, temObj: !!sec["objetivos"], plano, pacote, meta };
}

function ColarAtualizacao({ s, setS, go, id }) {
  const c = s.criancas.find((x) => x.id === id);
  const [txt, setTxt] = useState("");
  const [res, setRes] = useState(null);
  const [aceita, setAceita] = useState({});
  const [decNao, setDecNao] = useState({});
  const [usarPlano, setUsarPlano] = useState(true);
  if (!c) return null;
  const ler = () => { setRes(interpretarBloco(txt)); setAceita({}); setDecNao({}); setUsarPlano(true); };
  const ativos = objetivosDe(c, "curso");
  const acha = (l) => c.objetivos.find((o) => semAcentos(atual(o).texto) === semAcentos(l));
  const acoes = [];
  if (res && !res.erro) {
    res.obj.curso.forEach((l) => { const o = acha(l); acoes.push(!o ? { k: "novo", l, e: "curso" } : atual(o).estado === "curso" ? { k: "igual", l } : { k: "retomar", l, o }); });
    res.obj.pausa.forEach((l) => { const o = acha(l); acoes.push(!o ? { k: "novo", l, e: "pausa" } : atual(o).estado === "pausa" ? { k: "igual", l } : atual(o).estado === "curso" ? { k: "pausar", l, o } : { k: "igual", l }); });
  }
  const listados = (res && !res.erro) ? [...res.obj.curso, ...res.obj.pausa].map(semAcentos) : [];
  const ausentes = res && !res.erro && res.temObj ? ativos.filter((o) => !listados.includes(semAcentos(atual(o).texto))) : [];
  const ativa = (a, i) => a.k !== "igual" && aceita[i] !== false;
  const nada = res && !res.erro && !acoes.some(ativa) && !ausentes.some((o) => decNao[o.id] && decNao[o.id] !== "manter") && !(res.plano && usarPlano) && !res.pacote;

  const guardar = () => {
    const em = agora();
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((k) => {
        if (k.id !== id) return k;
        let objs = k.objetivos.map((o) => {
          const i = acoes.findIndex((a) => a.o && a.o.id === o.id);
          if (i >= 0 && ativa(acoes[i], i)) {
            const a = acoes[i];
            return { ...o, versoes: [...o.versoes, { em, texto: atual(o).texto, estado: a.k === "retomar" ? "curso" : "pausa" }] };
          }
          const d = decNao[o.id];
          if (d && d !== "manter" && ausentes.some((z) => z.id === o.id)) return { ...o, versoes: [...o.versoes, { em, texto: atual(o).texto, estado: d }] };
          return o;
        });
        acoes.forEach((a, i) => { if (a.k === "novo" && ativa(a, i)) objs = [...objs, { id: uid(), versoes: [{ em, texto: a.l, estado: a.e }] }]; });
        return { ...k, objetivos: objs, planoProximo: res.plano && usarPlano ? { texto: res.plano, em } : k.planoProximo || null };
      }),
    }));
    if (res.pacote) go("pacote", { id, texto: res.pacote }); else go("processo", { id });
  };

  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-1">Colar atualização do caso</h1>
      <p className="text-sm text-sec mb-3">{c.nome}. Cole o bloco final que a conversa gerou depois do seu "pode fechar". A app mostra o que percebeu e só guarda quando confirmar. Uma parte que falte no bloco não altera nada.</p>
      <label htmlFor="blc" className="sr-only">Bloco de atualização do caso</label>
      <textarea id="blc" rows={10} className={ENT + " text-[13px]"} value={txt} onChange={(e) => { setTxt(e.target.value); setRes(null); }} placeholder="=== ATUALIZAÇÃO DO CASO ===" />
      <div className="flex gap-2 mt-2"><Btn v="pri" onClick={ler}>Ler</Btn><Btn v="sec" onClick={() => go("processo", { id })}>Cancelar</Btn></div>
      {res && res.erro && <p role="alert" className="text-sm text-alerta mt-3">{res.erro}</p>}
      {res && !res.erro && (
        <div className="mt-4">
          <Rotulo>Objetivos</Rotulo>
          <Cartao>
            {!res.temObj && <p className="text-sm text-sec">O bloco não traz objetivos. Ficam como estão.</p>}
            {acoes.map((a, i) => (
              <label key={i} className="flex gap-2 items-start text-sm py-1">
                {a.k === "igual" ? <span className="w-4 shrink-0" /> : <input type="checkbox" className="mt-1" checked={aceita[i] !== false} onChange={(e) => setAceita({ ...aceita, [i]: e.target.checked })} />}
                <span><span className="text-sec">{a.k === "igual" ? "Sem alteração" : a.k === "novo" ? (a.e === "pausa" ? "Novo, em pausa" : "Novo") : a.k === "retomar" ? "Retomar" : "Pausar"}:</span> {a.l}</span>
              </label>
            ))}
            {ausentes.length > 0 && <p className="text-xs text-sec mt-2 mb-1">Em curso e que o bloco não menciona. Se um foi reformulado, aceite o novo acima e conclua este.</p>}
            {ausentes.map((o) => (
              <div key={o.id} className="py-1.5">
                <p className="text-sm text-texto">{atual(o).texto}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {[["manter", "Manter"], ["pausa", "Pausar"], ["concluido", "Concluir"]].map(([k, t]) => <Chip key={k} on={(decNao[o.id] || "manter") === k} onClick={() => setDecNao({ ...decNao, [o.id]: k })}>{t}</Chip>)}
                </div>
              </div>
            ))}
          </Cartao>

          <Rotulo>Plano da próxima consulta</Rotulo>
          <Cartao>
            {!res.plano ? <p className="text-sm text-sec">O bloco não traz plano. Fica o que já existe.</p> : (
              <>
                <p className="text-sm text-texto whitespace-pre-wrap">{res.plano}</p>
                <label className="flex gap-2 items-center text-sm mt-2"><input type="checkbox" checked={usarPlano} onChange={(e) => setUsarPlano(e.target.checked)} /> Guardar como plano da próxima consulta</label>
              </>
            )}
          </Cartao>

          <Rotulo>Pacote da família</Rotulo>
          <Cartao>
            {!res.pacote ? <p className="text-sm text-sec">O bloco não traz pacote.</p> : <p className="text-sm text-texto">Há um pacote. Depois de guardar o resto, abre a verificação do pacote, onde decide se o valida e envia. Nada chega à família sem esse passo.</p>}
          </Cartao>

          {nada && <p className="text-sm text-sec mt-2">Não há nada a guardar.</p>}
          <div className="flex gap-2 mt-3">
            <Btn v="pri" onClick={guardar} disabled={nada}>{res.pacote ? "Guardar e verificar o pacote" : "Guardar"}</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- processo da criança ---------- */
const FILTROS = [["tudo", "Tudo"], ["eu", "Eu"], ["medicos", "Médicos"], ["familia", "Família"], ["escola", "Escola"], ["sintese", "Sínteses"], ["med", "Medicação"]];
const passaFiltro = (e, f) =>
  f === "tudo" || (f === "eu" && (e.origem === "consulta" || e.origem === "eu")) || (f === "medicos" && e.origem === "medico") ||
  (f === "familia" && (e.origem === "familia" || e.origem === "email")) || (f === "escola" && e.origem === "escola") || (f === "sintese" && e.origem === "sintese");

const idadeDe = (nasc) => {
  if (!nasc) return "";
  const n = new Date(nasc + "T12:00:00"), d = new Date();
  let m = (d.getFullYear() - n.getFullYear()) * 12 + d.getMonth() - n.getMonth() - (d.getDate() < n.getDate() ? 1 : 0);
  if (m < 0) return "";
  const a = Math.floor(m / 12), r = m % 12;
  return a + (a === 1 ? " ano" : " anos") + (r ? " e " + r + (r === 1 ? " mês" : " meses") : "");
};
const Linha = ({ r, children }) => (
  <p className="text-sm py-1 flex gap-2"><span className="text-sec w-24 shrink-0">{r}</span><span className="text-texto min-w-0">{children}</span></p>
);

function Processo({ s, setS, go, id }) {
  const c = s.criancas.find((x) => x.id === id);
  const [sep, setSep] = useState("resumo");
  const [filtro, setFiltro] = useState("tudo");
  const [pre, setPre] = useState("");
  const [abertas, setAbertas] = useState({});
  if (!c) return <p className="text-sm text-sec">Criança não encontrada.</p>;
  const ativos = objetivosDe(c, "curso");
  const pausados = objetivosDe(c, "pausa");
  const rasc = c.rascunho && c.rascunho.texto && c.rascunho.texto.trim();
  const ultFam = entradasOrd(c).find((e) => e.origem === "familia");
  const h = hoje();
  const lista = entradasOrd(c).filter((e) => passaFiltro(e, filtro));
  const proximas = (c.consultas || []).filter((x) => x.estado === "prevista" && x.data >= h).sort(porData);
  const sints = entradasOrd(c).filter((e) => e.origem === "sintese");
  const ck = c.caderno || { estado: "nao", desde: "" };
  const aut = c.autorizacao || { tipo: "", data: "" };
  const medsC = (c.medicosCrianca || []).filter((m) => s.medicos.some((x) => x.id === m.medicoId));

  const apagar = (e) => {
    if (!window.confirm("Apagar esta entrada de " + fmtAno(e.em) + "? Não é possível desfazer.")) return;
    setS((x) => ({
      ...x,
      criancas: x.criancas.map((k) => k.id !== id ? k : {
        ...k,
        entradas: k.entradas.filter((z) => z.id !== e.id),
        medicacao: k.medicacao.filter((m) => m.entradaId !== e.id),
        preocupacoes: k.preocupacoes.filter((p) => p.entradaId !== e.id),
      }),
    }));
  };
  const addPre = () => {
    if (!pre.trim()) return;
    setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === id ? { ...k, preocupacoes: [...k.preocupacoes, { id: uid(), texto: pre.trim(), em: agora(), entradaId: null }] } : k)) }));
    setPre("");
  };
  const rmPre = (pid) => setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === id ? { ...k, preocupacoes: k.preocupacoes.filter((p) => p.id !== pid) } : k)) }));

  const SEPS = [["resumo", "Resumo"], ["tempo", "Linha do tempo"], ["objetivos", "Objetivos"], ["consultas", "Consultas"]];

  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar nome={c.nome} grande />
        <div className="min-w-0 grow">
          <h1 className="text-xl font-bold text-texto leading-tight">{c.nome}</h1>
          <p className="text-xs text-sec">{[idadeDe(c.nascimento), c.escola].filter(Boolean).join(" · ") || "Sem idade nem escola registadas"}</p>
        </div>
        <Btn v="gh" onClick={() => go("criancaForm", { id })}>Editar</Btn>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <Btn v="pri" onClick={() => go("ficha", { id })}>Gerar ficha</Btn>
        <Btn v="sec" onClick={() => go("ponto", { id })}>Ponto de situação</Btn>
        <Btn v="sec" onClick={() => go("pacote", { id })}>Pacote da família</Btn>
        <Btn v="sec" onClick={() => go("atualizacao", { id })}>Colar atualização</Btn>
      </div>

      <div role="tablist" className="flex mt-4 bg-sup2 rounded-xl p-1">
        {SEPS.map(([k, t]) => (
          <button key={k} type="button" role="tab" aria-selected={sep === k} onClick={() => setSep(k)}
            className={"grow basis-0 py-2 text-[13px] font-semibold rounded-lg transicao " + (sep === k ? "bg-sup text-ardosia shadow-sm" : "text-sec")}>{t}</button>
        ))}
      </div>

      {rasc && (
        <Cartao className="mt-3 border-ambar/40">
          <p className="text-sm font-semibold text-ambar">Rascunho por terminar</p>
          <p className="text-sm text-texto mt-1 line-clamp-3 whitespace-pre-wrap">{c.rascunho.texto}</p>
          <Btn v="sec" className="mt-2" onClick={() => go("captura", { id })}>Continuar</Btn>
        </Cartao>
      )}

      {sep === "resumo" && (
        <div className="subir">
          <Rotulo>Identificação e partilha</Rotulo>
          <Cartao>
            <Linha r="Nascimento">{c.nascimento ? fmtAno(c.nascimento) : "—"}</Linha>
            <Linha r="Escola">{c.escola || "—"}</Linha>
            <Linha r="Professor(a)">{c.professor || "—"}</Linha>
            <Linha r="Médicos">
              {medsC.length === 0 ? "—" : medsC.map((m) => (
                <span key={m.medicoId} className="block">{nomeMedico(s.medicos, m.medicoId)} {m.partilha ? <Etiqueta cor="ardosia">recebe</Etiqueta> : <Etiqueta>não recebe</Etiqueta>}</span>
              ))}
            </Linha>
            <Linha r="Técnicos">
              {(c.tecnicos || []).length === 0 ? "—" : c.tecnicos.map((x) => (
                <span key={x.id} className="block">{x.nome}{x.funcao ? " (" + x.funcao + ")" : ""} {x.partilha ? <Etiqueta cor="ardosia">recebe</Etiqueta> : <Etiqueta>não recebe</Etiqueta>}</span>
              ))}
            </Linha>
            <Linha r="Autorização">{rotuloAut(aut.tipo)}{aut.data ? " · " + fmtAno(aut.data) : ""}</Linha>
            <Linha r="Caderno">{rotuloCaderno(ck.estado)}{ck.desde ? " desde " + fmtAno(ck.desde) : ""}{ultFam ? " · último Resumo há " + diasEntre(ultFam.em, h) + " dias" : ""}</Linha>
          </Cartao>

          <Rotulo>Sínteses para envio</Rotulo>
          <Cartao>
            {sints.length === 0 && <p className="text-sm text-sec">Ainda não anexou nenhuma síntese final. Quando fechar uma na conversa, cole-a aqui, indicando a quem se dirige.</p>}
            {sints.map((e) => {
              const env = e.destKey && (c.envios || {})[e.destKey];
              return (
                <div key={e.id} className="py-1.5 border-b border-contorno last:border-0">
                  <p className="text-sm text-texto"><span className="font-semibold">{e.destNome || "Sem destinatário"}</span> · {fmtAno(e.em)} {env && env >= e.em ? <Etiqueta cor="ardosia">enviado</Etiqueta> : <Etiqueta>por enviar</Etiqueta>}</p>
                  <p className="text-xs text-sec line-clamp-2 whitespace-pre-wrap">{e.texto}</p>
                </div>
              );
            })}
            <Btn v="sec" className="mt-2" onClick={() => go("captura", { id, origem: "sintese" })}>+ Anexar síntese</Btn>
          </Cartao>

          <Rotulo>Notas para materiais</Rotulo>
          <Cartao>
            {notasPreenchidas(c).length === 0 && <p className="text-sm text-sec">Ainda sem notas. Guarde aqui o que gosta, o que evitar, como reage melhor e o que reforçar no layout, para a conversa criar os materiais à medida.</p>}
            {notasPreenchidas(c).map(([k, t]) => <Linha key={k} r={t}>{c.notas.campos[k]}</Linha>)}
            {c.notas && c.notas.em && <p className="text-xs text-sec mt-1">Atualizadas em {fmtAno(c.notas.em)}.</p>}
            <Btn v="sec" className="mt-2" onClick={() => go("notas", { id })}>{notasPreenchidas(c).length ? "Editar notas" : "Acrescentar notas"}</Btn>
          </Cartao>

          <AlertasEnvio s={s} go={go} so={id} />
          {c.planoProximo && (
            <>
              <Rotulo>Plano da próxima consulta</Rotulo>
              <Cartao>
                <p className="text-sm text-texto whitespace-pre-wrap">{c.planoProximo.texto}</p>
                <p className="text-xs text-sec mt-1">Guardado em {fmtAno(c.planoProximo.em)}.</p>
              </Cartao>
            </>
          )}
          <Rotulo>Consultas</Rotulo>
          <Cartao>
            <p className="text-sm text-texto">{textoContagem(contagemEu(c, ""))}</p>
            {proximas.slice(0, 3).map((x) => <p key={x.id} className="text-sm text-texto mt-1">{fmtAno(x.data)} · {nomeCom(c, s.medicos, x.com)}</p>)}
            {proximas.length === 0 && <p className="text-sm text-sec mt-1">Sem consultas previstas.</p>}
            <button type="button" className="text-xs text-ardosia font-semibold underline mt-2" onClick={() => setSep("consultas")}>Abrir o calendário</button>
          </Cartao>

          <Rotulo>Preocupações da família</Rotulo>
          <Cartao>
            {c.preocupacoes.length === 0 && <p className="text-sm text-sec">Sem preocupações registadas. Pode fixá-las ao marcar frases de uma entrada, ou escrevê-las aqui.</p>}
            {c.preocupacoes.map((p) => (
              <div key={p.id} className="flex justify-between gap-2 py-1 text-[15px] text-texto">
                <span>{p.texto}</span>
                <button type="button" className="text-xs text-alerta underline shrink-0" onClick={() => rmPre(p.id)} aria-label={"Remover: " + p.texto}>Remover</button>
              </div>
            ))}
            <div className="flex gap-2 mt-2">
              <label htmlFor="pre" className="sr-only">Nova preocupação</label>
              <input id="pre" className={ENT} value={pre} onChange={(e) => setPre(e.target.value)} placeholder="Acrescentar preocupação" />
              <Btn v="sec" onClick={addPre}>+</Btn>
            </div>
          </Cartao>
        </div>
      )}

      {sep === "consultas" && <SeparadorConsultas s={s} setS={setS} go={go} c={c} />}

      {sep === "objetivos" && (
        <div className="subir">
          <Rotulo>Em curso</Rotulo>
          <Cartao>
            {ativos.length === 0 && <p className="text-sm text-sec">Sem objetivos registados.</p>}
            {ativos.map((o, i) => <p key={o.id} className="text-[15px] text-texto py-1">{i + 1}. {atual(o).texto}</p>)}
            <Btn v="sec" className="mt-2" onClick={() => go("objetivos", { id })}>Rever objetivos</Btn>
          </Cartao>
          {pausados.length > 0 && (
            <>
              <Rotulo>Em pausa</Rotulo>
              <Cartao>{pausados.map((o) => <p key={o.id} className="text-[15px] text-texto py-1">{atual(o).texto}</p>)}</Cartao>
            </>
          )}
          {c.objetivos.length > 0 && (
            <details className="mt-2">
              <summary className="text-sm text-sec cursor-pointer">Histórico de objetivos</summary>
              {c.objetivos.map((o) => (
                <div key={o.id} className="mt-2 border-t border-contorno pt-2">
                  {o.versoes.map((v, i) => (
                    <p key={i} className={"text-xs " + (i === o.versoes.length - 1 ? "text-texto" : "text-sec")}>
                      {fmtAno(v.em)} · {v.estado === "curso" ? "em curso" : v.estado === "pausa" ? "em pausa" : "concluído"}: {v.texto}
                    </p>
                  ))}
                </div>
              ))}
            </details>
          )}
        </div>
      )}

      {sep === "tempo" && (
        <div className="subir">
          <Rotulo>Linha do tempo</Rotulo>
          <div className="flex flex-wrap gap-2 mb-2">
            {FILTROS.map(([k, t]) => <Chip key={k} on={filtro === k} onClick={() => setFiltro(k)}>{t}</Chip>)}
          </div>
          {filtro === "med" ? (
            <div>
              <Cartao className="bg-sup2">
                <p className="text-xs text-texto">Aviso: o que está aqui é o último valor comunicado, com a data e a fonte. Não é necessariamente a medicação em vigor.</p>
              </Cartao>
              {c.medicacao.length === 0 && <p className="text-sm text-sec">Sem registos de medicação. Marque frases como "Medicação" numa entrada.</p>}
              {c.medicacao.slice().sort((a, b) => (a.em < b.em ? 1 : -1)).map((m) => (
                <Cartao key={m.id}><p className="text-xs text-sec">{fmtAno(m.em)} · {m.fonte}</p><p className="text-[15px] text-texto">{m.texto}</p></Cartao>
              ))}
            </div>
          ) : (
            <div>
              {lista.length === 0 && <p className="text-sm text-sec">Sem entradas.</p>}
              {lista.map((e) => {
                const longo = e.texto.length > 280 && !abertas[e.id];
                return (
                  <Cartao key={e.id}>
                    <p className="text-xs text-sec">{fmtAno(e.em)} · {rotuloOrigem(e, s.medicos)}</p>
                    <p className="text-[15px] text-texto whitespace-pre-wrap mt-1">{longo ? e.texto.slice(0, 280) + "…" : e.texto}</p>
                    {e.texto.length > 280 && (
                      <button type="button" className="text-xs text-sec underline" onClick={() => setAbertas({ ...abertas, [e.id]: !abertas[e.id] })}>{abertas[e.id] ? "Ver menos" : "Ver mais"}</button>
                    )}
                    {e.marcas.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {e.marcas.map((m, i) => <Etiqueta key={i} cor="ardosia">{TIPOS[m.tipo]}</Etiqueta>)}
                      </div>
                    )}
                    <div className="flex gap-4 mt-2">
                      <button type="button" className="text-xs text-sec underline" onClick={() => go("marcar", { id, eid: e.id })}>Marcar frases</button>
                      <button type="button" className="text-xs text-alerta underline" onClick={() => apagar(e)}>Apagar</button>
                    </div>
                  </Cartao>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- ficha para a conversa da criança ---------- */
const desdeDefault = (c) => {
  const cs = c.entradas.filter((e) => e.origem === "consulta").sort((a, b) => (a.em < b.em ? 1 : -1));
  return cs.length >= 2 ? somaDias(cs[1].em, 1) : "";
};
function gerarFicha(c, s, modo, desde, pedidoTxt, completo) {
  const L = [];
  L.push((completo ? "Resumo completo do caso · " : "Ficha de preparação · ") + nomeSaida(c, modo) + " · " + fmtAno(hoje()), "");
  if (modo !== "codigo") {
    const id = [];
    if (c.nascimento) id.push("Data de nascimento: " + fmtAno(c.nascimento));
    if (c.escola) id.push("Escola: " + c.escola + (c.professor ? " (" + c.professor + ")" : ""));
    const meds = (c.medicosCrianca || []).filter((m) => s.medicos.some((x) => x.id === m.medicoId)).map((m) => nomeMedico(s.medicos, m.medicoId));
    if (meds.length) id.push("Médicos: " + meds.join("; "));
    if ((c.tecnicos || []).length) id.push("Técnicos: " + c.tecnicos.map((x) => x.nome + (x.funcao ? " (" + x.funcao + ")" : "")).join("; "));
    if (id.length) { L.push("Identificação"); id.forEach((x) => L.push("- " + x)); L.push(""); }
  }
  const escCb = c.caderno && TEMAS_CB[c.caderno.escolha] ? c.caderno.escolha : null;
  const temaCb = escCb || (c.pacote && c.pacote.guia && TEMAS_CB[c.pacote.tema] ? c.pacote.tema : null);
  if (temaCb) {
    L.push("Caderno de Bordo", "- Guia: " + nomeGuia(TEMAS_CB[temaCb].guia) + "; ambiente: " + TEMAS_CB[temaCb].nome + (escCb ? ". Foram escolhidos pela criança, no Caderno, na consulta: manter; os pacotes novos e o HTML do paciente usam este guia e este ambiente." : "."));
    L.push("- " + (!(c.pacote && c.pacote.usarPersonagem === false) ? "Usar o mesmo guia e ambiente (cores e personagem) no HTML do paciente." : "Não usar o guia nem o ambiente do Caderno no HTML do paciente."), "");
  }
  const np = notasPreenchidas(c);
  if (np.length) {
    L.push("Notas para materiais (seguir ao criar o plano de sessão, o HTML do paciente e a folha de registo; nunca as pôr no pacote da família nem em textos que a família ou colegas leiam)");
    np.forEach(([k, t]) => L.push("- " + t + ": " + c.notas.campos[k].replace(/\n+/g, " ")));
    L.push("");
  }
  const ativos = objetivosDe(c, "curso");
  L.push("Objetivos em curso");
  if (ativos.length) ativos.forEach((o, i) => L.push((i + 1) + ". " + atual(o).texto)); else L.push("Sem objetivos registados.");
  const paus = objetivosDe(c, "pausa");
  if (paus.length) { L.push("", "Em pausa"); paus.forEach((o) => L.push("- " + atual(o).texto)); }
  if (completo && c.objetivos.length) {
    const EO = { curso: "em curso", pausa: "em pausa", concluido: "concluído" };
    L.push("", "Histórico dos objetivos");
    c.objetivos.forEach((o, i) => { L.push("Objetivo " + (i + 1) + ":"); o.versoes.forEach((v) => L.push("- " + fmtAno(v.em) + " · " + (EO[v.estado] || v.estado) + ": " + v.texto)); });
  }
  L.push("", "Preocupações da família");
  if (c.preocupacoes.length) c.preocupacoes.forEach((p) => L.push("- " + p.texto)); else L.push("Sem preocupações registadas.");
  if (c.medicacao.length) {
    L.push("", completo ? "Medicação comunicada (todas as comunicações, da mais antiga à mais recente)" : "Medicação comunicada");
    c.medicacao.slice().sort((a, b) => (a.em < b.em ? (completo ? -1 : 1) : completo ? 1 : -1)).slice(0, completo ? 999 : 5).forEach((m) => L.push("- " + fmtAno(m.em) + " · " + m.fonte + ": " + m.texto));
    L.push("(Último valor comunicado, não necessariamente o que está em vigor.)");
  }
  if (completo) {
    const hist = (c.pacote && c.pacote.historico) || [];
    L.push("", "Proposto à família (Caderno de Bordo)");
    if (!hist.length) L.push(c.pacote ? "Ainda nada enviado à família." + (c.pacote.estado === "rascunho" ? " Há um pacote em rascunho." : "") : "Sem pacote criado.");
    hist.forEach((h) => {
      const r = h.resumo;
      L.push("- " + fmtAno(h.em) + " · pacote " + (h.estado === "validado" ? "validado" : "em rascunho") + (h.missao ? " · missão " + h.missao : ""));
      if (r && r.sessao && r.sessao.texto) L.push("    Sessão " + (r.sessao.data ? fmtAno(r.sessao.data) : "") + ": " + r.sessao.texto);
      if (r && r.missao) L.push("    Missão" + (r.missao.convite ? " (" + r.missao.convite + ")" : "") + ": " + (r.missao.opcoes || []).join("; "));
      if (r && r.cartoes && r.cartoes.length) L.push("    Sugestões validadas para os pais: " + r.cartoes.join("; "));
    });
    const ks = Object.keys(c.envios || {});
    L.push("", "Envios a colegas (último envio a cada pessoa)");
    if (!ks.length) L.push("Nada enviado até agora."); else ks.forEach((k) => L.push("- " + nomeCom(c, s.medicos, k) + ": " + fmtAno(c.envios[k])));
  }
  const es = c.entradas.filter((e) => !desde || e.em.slice(0, 10) >= desde).sort((a, b) => (a.em < b.em ? -1 : 1));
  L.push("", "Entradas" + (desde ? " desde " + fmtAno(desde) : ""));
  if (!es.length) L.push("Sem entradas neste período.");
  es.forEach((e) => {
    let t = e.texto;
    e.marcas.forEach((m) => { t = t.replace(m.t, () => m.t + " [" + TIPOS[m.tipo].toLowerCase() + "]"); });
    L.push("", fmt(e.em) + " · " + rotuloOrigem(e, s.medicos) + ":", t);
  });
  const eu = (c.consultas || []).filter((x) => x.com === "eu").sort(porData);
  const ext = (c.consultas || []).filter((x) => x.com !== "eu").sort(porData);
  L.push("", "Consultas comigo");
  L.push("- Contagem" + (desde ? " desde " + fmtAno(desde) : "") + ": " + textoContagem(contagemEu(c, desde)) + ".");
  eu.filter((x) => !desde || x.data >= desde).slice(-12).forEach((x) => L.push("- " + fmtAno(x.data) + ": " + (x.estado === "realizada" ? "realizada" : x.estado === "nao" ? "não realizada (" + motivoTxt(x.motivo).toLowerCase() + (x.nota ? "; " + x.nota : "") + ")" : x.data < hoje() ? "prevista, por registar" : "prevista") + (x.extra ? " [extra]" : "")));
  const ultEu = eu.filter((x) => x.estado !== "prevista" && x.data <= hoje()).slice(-1)[0];
  if (ultEu && ultEu.estado === "nao") L.push("- A consulta de " + fmtAno(ultEu.data) + " não se realizou (" + motivoTxt(ultEu.motivo).toLowerCase() + "). Manter o plano da consulta anterior para a próxima sessão.");
  if (ext.length) {
    L.push("", "Consultas externas");
    ext.slice(-10).forEach((x) => L.push("- " + nomeCom(c, s.medicos, x.com).split(" (")[0] + ": " + fmtAno(x.data) + " (" + (x.estado === "realizada" ? "realizada" : x.estado === "nao" ? "não realizada, " + motivoTxt(x.motivo).toLowerCase() : "prevista") + ")"));
  }
  if (c.planoProximo) L.push("", "Plano da próxima consulta (guardado em " + fmtAno(c.planoProximo.em) + ")", c.planoProximo.texto);
  if (pedidoTxt) L.push("", pedidoTxt);
  return aplicarNome(L.join("\n"), c, modo);
}

const MODOS = [["completo", "Nome completo"], ["curto", "Primeiro nome e inicial"], ["codigo", "Código"]];

function Saidas({ txt, assunto, onEnviado }) {
  const [msg, setMsg] = useState("");
  const podePartilhar = typeof navigator !== "undefined" && !!navigator.share;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Btn v="pri" onClick={async () => { const ok = await copiar(txt); setMsg(ok ? "✓ Copiado." : "Não foi possível copiar. Selecione o texto e copie à mão."); if (ok) onEnviado(); }}>Copiar</Btn>
        {podePartilhar && <Btn v="sec" onClick={async () => { try { await navigator.share({ text: txt }); onEnviado(); setMsg("✓ Partilhado."); } catch (e) {} }}>Partilhar</Btn>}
        <Btn v="sec" onClick={() => { onEnviado(); window.location.href = "mailto:?subject=" + encodeURIComponent(assunto) + "&body=" + encodeURIComponent(txt); }}>Email</Btn>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-ardosia mt-2 min-h-[1.25rem]">{msg}</p>
      {txt.length > 1500 && <p className="text-xs text-sec">Texto longo: se o Mail cortar o texto, use Copiar.</p>}
      <p className="text-xs text-sec mt-1">Nada é enviado sem o seu gesto. Se enviar por WhatsApp ou email, lembre-se de que não são canais cifrados de ponta a ponta para dados de saúde.</p>
    </div>
  );
}

const resolverPedido = (s, c, tipo, dest) => {
  if (tipo === "nenhum" || tipo === "completo") return "";
  if (tipo === "atualizacao") return pedidoDe(s, "atualizacao");
  const env = dest && dest.key ? (c.envios || {})[dest.key] : null;
  return pedidoDe(s, "sintese")
    .replace("{DEST}", dest && dest.nome ? dest.nome : "a pessoa indicada")
    .replace("{DESDE}", env ? "desde " + fmtAno(env) + ", data do último envio a esta pessoa" : "desde o início do acompanhamento")
    .replace("{TEMAS}", temasDe(s))
    .replace("{MED}", dest && dest.tipo === "m" ? " Incluir a medicação comunicada, como último valor comunicado." : "");
};
function Ficha({ s, setS, go, id, pedidoInicial, destInicial }) {
  const c = s.criancas.find((x) => x.id === id);
  const [modo, setModo] = useState(s.config.nomeFicha || "completo");
  const [desde, setDesde] = useState(c ? desdeDefault(c) : "");
  const dests = c ? destinatarios(c, s.medicos) : [];
  const [tipo, setTipo] = useState(pedidoInicial || "atualizacao");
  const [dk, setDk] = useState(destInicial || (dests[0] ? dests[0].key : "outro"));
  const [outro, setOutro] = useState("");
  const dest = dk === "outro" ? { key: "", nome: outro.trim(), tipo: "o" } : dests.find((d) => d.key === dk) || (dests[0] || null);
  const base = useMemo(() => (c ? gerarFicha(c, s, modo, tipo === "completo" ? "" : desde, resolverPedido(s, c, tipo, dest), tipo === "completo") : ""), [c, s.config.pedidos, s.config.temas, s.medicos, modo, desde, tipo, dk, outro]);
  const [txt, setTxt] = useState(base);
  useEffect(() => { setTxt(base); }, [base]);
  if (!c) return null;
  const marcar = () => setS((x) => ({ ...x, config: { ...x.config, nomeFicha: modo }, criancas: x.criancas.map((k) => (k.id === id ? { ...k, ultimaFicha: agora() } : k)) }));
  const setPedido = (v) => setS((x) => ({ ...x, config: { ...x.config, pedidos: { ...(x.config.pedidos || {}), [tipo]: v } } }));
  return (
    <div>
      <h1 className="text-lg font-bold text-texto">Ficha · {c.nome}</h1>
      <p className="text-sm text-sec mb-3">Cole-a na conversa da criança, no projeto das consultas de seguimento.</p>
      <p className="text-xs font-semibold text-sec mb-1">O que vai pedir à conversa</p>
      <div className="flex flex-wrap gap-2 mb-2">
        <Chip on={tipo === "atualizacao"} onClick={() => setTipo("atualizacao")}>Atualização do caso</Chip>
        <Chip on={tipo === "sintese"} onClick={() => setTipo("sintese")}>Síntese final para…</Chip>
        <Chip on={tipo === "nenhum"} onClick={() => setTipo("nenhum")}>Só a ficha</Chip>
        <Chip on={tipo === "completo"} onClick={() => setTipo("completo")}>Resumo completo do caso</Chip>
      </div>
      {tipo === "sintese" && (
        <div className="mb-3">
          <Campo id="fdest" rotulo="Dirigida a">
            <select id="fdest" className={ENT} value={dk} onChange={(e) => setDk(e.target.value)}>
              {dests.map((d) => <option key={d.key} value={d.key}>{d.nome}</option>)}
              <option value="outro">Outra pessoa (escrever o nome)</option>
            </select>
          </Campo>
          {dk === "outro" && <Campo id="fout" rotulo="Nome e função"><input id="fout" className={ENT} value={outro} onChange={(e) => setOutro(e.target.value)} /></Campo>}
        </div>
      )}
      <p className="text-xs font-semibold text-sec mb-1">Nome na ficha</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {MODOS.map(([k, t]) => <Chip key={k} on={modo === k} onClick={() => setModo(k)}>{t}</Chip>)}
      </div>
      {modo === "codigo" && !c.codigo && <p className="text-xs text-ambar mb-2">Esta criança não tem código. Defina-o em Editar criança.</p>}
      {tipo === "completo" && <p className="text-xs text-sec mb-2">No resumo completo vão todas as entradas, o histórico dos objetivos, o que foi proposto à família, os envios e toda a medicação comunicada. Serve para abrir uma conversa nova ou guardar o caso. Não leva pedido.</p>}
      <Campo id="desde" rotulo="Entradas desde (vazio = todas)">
        <input id="desde" type="date" className={ENT} value={desde} onChange={(e) => setDesde(e.target.value)} />
      </Campo>
      <label htmlFor="ficha" className="block text-xs font-semibold text-sec mb-1">Texto (pode editar antes de copiar)</label>
      <textarea id="ficha" rows={18} className={ENT + " text-[13px] leading-relaxed"} value={txt} onChange={(e) => setTxt(e.target.value)} />
      <p className="text-xs text-sec mt-1 mb-3">Se mudar o nome, a data, o pedido ou o destinatário, o texto é gerado de novo e as edições perdem-se. O nome só é trocado onde coincide com o registado na criança.</p>
      <Saidas txt={txt} assunto={"Ficha · " + nomeSaida(c, modo)} onEnviado={marcar} />
      {tipo !== "nenhum" && tipo !== "completo" && (
        <details className="mt-4">
          <summary className="text-sm text-sec cursor-pointer">Editar este pedido (vale para todas as crianças)</summary>
          <textarea aria-label="Texto do pedido" rows={12} className={ENT + " mt-2"} value={pedidoDe(s, tipo)} onChange={(e) => setPedido(e.target.value)} />
          {tipo === "sintese" && (
            <>
              <p className="text-xs text-sec mt-1">Troca-se sozinho: {"{DEST}"} pela pessoa, {"{DESDE}"} pela data do último envio, {"{TEMAS}"} pela lista de temas e {"{MED}"} pela medicação (só médicos).</p>
              <label htmlFor="temas" className="block text-xs font-semibold text-sec mt-2 mb-1">Temas possíveis</label>
              <textarea id="temas" rows={3} className={ENT} value={temasDe(s)} onChange={(e) => setS((x) => ({ ...x, config: { ...x.config, temas: e.target.value } }))} />
            </>
          )}
          <Btn v="gh" onClick={() => setS((x) => { const ps = { ...(x.config.pedidos || {}) }; delete ps[tipo]; return { ...x, config: { ...x.config, pedidos: ps, temas: tipo === "sintese" ? "" : x.config.temas } }; })}>Repor o texto original</Btn>
        </details>
      )}
      <Btn v="sec" className="mt-4" onClick={() => go("processo", { id })}>Voltar ao Processo</Btn>
    </div>
  );
}

/* ---------- ponto de situação para médicos ---------- */
function gerarPonto(c, s, dest, modo, escolhidas) {
  const L = [];
  L.push("Ponto de situação · " + nomeSaida(c, modo) + " · " + fmtAno(hoje()));
  L.push("Para: " + (dest ? dest.nome : "—"));
  L.push("De: " + NOME_AUTORIA, "");
  const sint = escolhidas.filter((e) => e.origem === "sintese");
  const outras = escolhidas.filter((e) => e.origem !== "sintese");
  if (sint.length) {
    sint.forEach((e, i) => { if (i) L.push(""); L.push("Síntese clínica · " + fmtAno(e.em), e.texto); });
  } else {
    const ativos = objetivosDe(c, "curso");
    L.push("Objetivos de trabalho em curso");
    if (ativos.length) ativos.forEach((o, i) => L.push((i + 1) + ". " + atual(o).texto)); else L.push("Sem objetivos registados.");
    L.push("", "Preocupações da família");
    if (c.preocupacoes.length) c.preocupacoes.forEach((p) => L.push("- " + p.texto)); else L.push("Sem preocupações registadas.");
  }
  const obs = [], refor = [], prox = [];
  outras.forEach((e) => {
    const resto = frases(e.texto).filter((f) => !e.marcas.some((m) => m.t === f)).join(" ");
    if (resto) obs.push("- " + fmt(e.em) + " · " + rotuloOrigem(e, s.medicos) + ": " + resto);
    e.marcas.forEach((m) => { if (m.tipo === "refor") refor.push("- " + m.t); if (m.tipo === "prox") prox.push("- " + m.t); });
  });
  if (!sint.length || obs.length) {
    L.push("", "Observações recentes");
    if (obs.length) obs.forEach((o) => L.push(o)); else L.push("Sem observações neste período.");
  }
  if (refor.length) { L.push("", "Pontos a reforçar"); refor.forEach((o) => L.push(o)); }
  if (prox.length) { L.push("", "Para a próxima consulta"); prox.forEach((o) => L.push(o)); }
  if (c.medicacao.length) {
    L.push("", "Medicação comunicada");
    c.medicacao.slice().sort((a, b) => (a.em < b.em ? 1 : -1)).slice(0, 5).forEach((m) => L.push("- " + fmtAno(m.em) + " · " + m.fonte + ": " + m.texto));
    L.push("(Último valor comunicado, não necessariamente o que está em vigor.)");
  }
  const datas = [];
  const mn = proxMinha(c);
  if (mn) datas.push("Minha próxima consulta (prevista): " + fmtAno(mn.data));
  if (dest) (c.consultas || []).filter((x) => x.estado === "prevista" && x.data >= hoje() && x.com === dest.key).sort(porData).forEach((x) => datas.push("Consulta com " + dest.nome.split(" (")[0] + " (prevista): " + fmtAno(x.data)));
  if (datas.length) { L.push("", "Próximas consultas"); datas.forEach((d) => L.push("- " + d)); }
  L.push("", NOME_AUTORIA);
  return aplicarNome(L.join("\n"), c, modo);
}

function Ponto({ s, setS, go, id }) {
  const c = s.criancas.find((x) => x.id === id);
  const dests = c ? destinatarios(c, s.medicos) : [];
  const pm = c ? proxExterna(c) : null;
  const [key, setKey] = useState((dests.find((d) => pm && d.key === pm.com) || dests[0] || {}).key || "");
  const [modo, setModo] = useState(s.config.nomeFicha === "codigo" ? "completo" : s.config.nomeFicha || "completo");
  const [sel, setSel] = useState({});
  const [todas, setTodas] = useState(false);
  if (!c) return null;
  if (dests.length === 0)
    return (
      <div>
        <h1 className="text-xl font-bold text-texto mb-2">Ponto de situação</h1>
        <p className="text-sm text-sec mb-3">Ainda não há ninguém marcado para receber. Em "Editar criança", associe os médicos ou técnicos e marque "Pode receber o ponto de situação" em quem a família autorizou.</p>
        <div className="flex gap-2">
          <Btn v="pri" onClick={() => go("criancaForm", { id })}>Editar criança</Btn>
          <Btn v="sec" onClick={() => go("processo", { id })}>Voltar</Btn>
        </div>
      </div>
    );
  const dest = dests.find((d) => d.key === key) || dests[0];
  const ultimo = (c.envios || {})[dest.key];
  const todasOrd = c.entradas.slice().sort((a, b) => (a.em < b.em ? -1 : 1));
  const lista = todasOrd.filter((e) => todas || !ultimo || e.em > ultimo);
  const temSint = lista.some((e) => e.origem === "sintese" && e.destKey === dest.key);
  const padrao = (e) => (e.origem === "sintese" ? e.destKey === dest.key : temSint ? false : ["consulta", "eu", "familia"].includes(e.origem));
  const marcada = (e) => (sel[e.id] !== undefined ? sel[e.id] : padrao(e));
  const escolhidas = lista.filter(marcada);
  const base = useMemo(() => gerarPonto(c, s, dest, modo, escolhidas), [c, s.medicos, dest.key, modo, sel, todas]);
  const [txt, setTxt] = useState(base);
  useEffect(() => { setTxt(base); }, [base]);
  const enviado = () => setS((x) => ({ ...x, criancas: x.criancas.map((k) => (k.id === id ? { ...k, envios: { ...(k.envios || {}), [dest.key]: agora() } } : k)) }));

  return (
    <div>
      <h1 className="text-xl font-bold text-texto">Ponto de situação · {c.nome}</h1>
      <Campo id="med" rotulo="Para (só quem está marcado para receber)">
        <select id="med" className={ENT} value={dest.key} onChange={(e) => { setKey(e.target.value); setSel({}); setTodas(false); }}>
          {dests.map((d) => <option key={d.key} value={d.key}>{d.nome}</option>)}
        </select>
      </Campo>
      <p className="text-xs text-sec mb-2">{ultimo ? "Último envio a este destinatário: " + fmtAno(ultimo) + "." : "Ainda não enviou nada a este destinatário."}</p>
      <p className="text-xs font-semibold text-sec mb-1">Nome no texto</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {MODOS.filter(([k]) => k !== "codigo").map(([k, t]) => <Chip key={k} on={modo === k} onClick={() => setModo(k)}>{t}</Chip>)}
      </div>
      <p className="text-xs font-semibold text-sec mb-1">Entradas a incluir{ultimo && !todas ? " (desde o último envio)" : ""}</p>
      {lista.length === 0 && <p className="text-sm text-sec mb-2">Sem entradas novas desde o último envio.</p>}
      {lista.map((e) => (
        <label key={e.id} className="flex gap-2 items-start text-sm py-1">
          <input type="checkbox" className="mt-1" checked={marcada(e)} onChange={(ev) => setSel({ ...sel, [e.id]: ev.target.checked })} />
          <span><span className="text-sec">{fmt(e.em)} · {rotuloOrigem(e, s.medicos)}:</span> {e.texto.slice(0, 70)}{e.texto.length > 70 ? "…" : ""}</span>
        </label>
      ))}
      {ultimo && <button type="button" className="text-xs text-sec underline mb-2" onClick={() => setTodas(!todas)}>{todas ? "Só as novas" : "Mostrar também as já enviadas"}</button>}
      <label htmlFor="pt" className="block text-xs font-semibold text-sec mt-3 mb-1">Texto (pode editar antes de copiar)</label>
      <textarea id="pt" rows={18} className={ENT + " text-[13px] leading-relaxed"} value={txt} onChange={(e) => setTxt(e.target.value)} />
      <p className="text-xs text-sec mt-1 mb-3">As mensagens de outros médicos não vêm marcadas por omissão. Só as inclua se tiver essa autorização. Havendo uma síntese final dirigida a este destinatário, é ela que vem marcada e as entradas ditadas ficam desmarcadas; com síntese, o texto não repete os objetivos nem as preocupações.</p>
      <Saidas txt={txt} assunto={"Ponto de situação · " + nomeSaida(c, modo)} onEnviado={enviado} />
      <Btn v="sec" className="mt-4" onClick={() => go("processo", { id })}>Voltar ao Processo</Btn>
    </div>
  );
}

/* ---------- cópia de segurança ---------- */
const migrarConsultas = (c) => [
  ...(c.minhaProxima ? [{ id: uid(), data: c.minhaProxima, hora: "", com: "eu", estado: "prevista", motivo: "", nota: "", extra: false }] : []),
  ...((c.consultasMedicas || []).filter((m) => m.data).map((m) => ({ id: m.id || uid(), data: m.data, hora: "", com: m.medicoId, estado: "prevista", motivo: "", nota: "", extra: false }))),
];
function normalizar(x) {
  const b = estadoInicial();
  return {
    ...b, ...x,
    config: { ...b.config, ...(x.config || {}), pedidos: (x.config && x.config.pedidos) || {} },
    medicos: x.medicos || [],
    criancas: (x.criancas || []).map((c) => ({
      objetivos: [], preocupacoes: [], entradas: [], medicacao: [], consultas: migrarConsultas(c), planoProximo: null, notas: null, envios: {}, ultimaFicha: null,
      rascunho: null, arquivada: false, nascimento: "", codigo: "", escola: "", professor: "", medicosCrianca: [], tecnicos: [],
      caderno: { estado: "nao", desde: "" }, autorizacao: { tipo: "", data: "" }, pacote: null, ...c,
    })),
  };
}
function Copia({ s, setS, go }) {
  const [msg, setMsg] = useState("");
  const [colado, setColado] = useState("");
  const cop = s.config.ultimaCopia;
  const feita = () => ({ ...s, config: { ...s.config, ultimaCopia: hoje() } });
  const dadosTexto = (novo) => JSON.stringify({ app: "gestao-processos", versao: novo.versao, exportadoEm: agora(), dados: novo });
  const exportar = () => {
    const novo = feita();
    const blob = new Blob([dadosTexto(novo)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "Copia-Gestao-de-processos-" + hoje() + ".json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setS(novo);
    setMsg("Cópia criada. Guarde o ficheiro num sítio protegido.");
  };
  const copiarTexto = async () => { const novo = feita(); const ok = await copiar(dadosTexto(novo)); if (ok) { setS(novo); setMsg("Cópia copiada como texto. Cole-a num sítio protegido."); } else setMsg("Não foi possível copiar."); };
  const restaurarDe = (texto) => {
    try {
      const d = JSON.parse(texto);
      if (!d || d.app !== "gestao-processos" || !d.dados || !Array.isArray(d.dados.criancas)) throw new Error("formato");
      if (!window.confirm("Isto substitui tudo o que está neste aparelho pela cópia. Continuar?")) return;
      setS(normalizar(d.dados));
      setMsg("Cópia restaurada.");
    } catch (e) { setMsg("Este ficheiro não é uma cópia de segurança desta app."); }
  };
  const ficheiro = (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => restaurarDe(String(r.result));
    r.readAsText(f);
    ev.target.value = "";
  };
  return (
    <div>
      <h1 className="text-lg font-bold text-texto mb-1">Cópia de segurança</h1>
      <p className="text-sm text-sec mb-3">{cop ? "Última cópia: " + fmtAno(cop) + "." : "Ainda não fez nenhuma cópia."} É a única salvaguarda se perder o telemóvel ou mudar de aparelho.</p>
      <Cartao className="bg-sup2"><p className="text-xs text-texto">A cópia leva os nomes e os dados clínicos. Guarde-a num sítio protegido. Não a envie por WhatsApp ou email sem palavra-passe, nem a deixe numa pasta sincronizada sem proteção.</p></Cartao>
      <div className="flex flex-wrap gap-2">
        <Btn v="pri" onClick={exportar}>Criar cópia</Btn>
        <label className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-sup border border-contorno text-texto cursor-pointer">
          Restaurar cópia
          <input type="file" accept="application/json,.json" className="sr-only" onChange={ficheiro} />
        </label>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-ardosia mt-2 min-h-[1.25rem]">{msg}</p>
      <details className="mt-3">
        <summary className="text-sm text-sec cursor-pointer">Se o ficheiro não descarregar</summary>
        <div className="mt-2">
          <Btn v="sec" onClick={copiarTexto}>Copiar a cópia como texto</Btn>
          <label htmlFor="rt" className="block text-xs font-semibold text-sec mt-3 mb-1">Restaurar a partir de texto colado</label>
          <textarea id="rt" rows={4} className={ENT} value={colado} onChange={(e) => setColado(e.target.value)} />
          <Btn v="sec" className="mt-2" onClick={() => restaurarDe(colado)}>Restaurar do texto</Btn>
        </div>
      </details>
      <div className="mt-4">
        <label htmlFor="dav" className="block text-xs font-semibold text-sec mb-1">Aviso de envio: antecedência antes de uma consulta externa</label>
        <select id="dav" className={ENT} value={s.config.diasAviso || 14} onChange={(e) => setS((x) => ({ ...x, config: { ...x.config, diasAviso: Number(e.target.value) } }))}>
          {[7, 14, 21, 30].map((n) => <option key={n} value={n}>{n} dias</option>)}
        </select>
        <p className="text-xs text-sec mt-1">Os avisos só aparecem quando abre a app.</p>
      </div>
      <Btn v="sec" className="mt-4" onClick={() => go("lista")}>Voltar</Btn>
    </div>
  );
}

/* ---------- primeira utilização ---------- */
function Inicio({ go, setS }) {
  const [msg, setMsg] = useState("");
  const ficheiro = (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(String(r.result));
        if (!d || d.app !== "gestao-processos" || !d.dados || !Array.isArray(d.dados.criancas)) throw new Error("formato");
        setS(normalizar(d.dados));
      } catch (e) { setMsg("Este ficheiro não é uma cópia de segurança desta app."); }
    };
    r.readAsText(f);
    ev.target.value = "";
  };
  return (
    <div className="text-center py-6">
      <img src={ICONE} alt="" className="w-28 h-28 rounded-[22%] border border-contorno mx-auto" />
      <h1 className="text-xl font-bold text-texto mt-4">{NOME_APP}</h1>
      <p className="text-sm text-sec mt-2 max-w-xs mx-auto">Uma só entrada para atualizar o Processo de cada criança e preparar a ficha, o plano e os pontos de situação. Os dados ficam só neste aparelho.</p>
      <div className="flex flex-col gap-2 max-w-xs mx-auto mt-5">
        <Btn v="pri" onClick={() => go("criancaForm", { id: null })}>Adicionar a primeira criança</Btn>
        <label className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-sup border border-contorno text-texto cursor-pointer text-center">
          Restaurar uma cópia de segurança
          <input type="file" accept="application/json,.json" className="sr-only" onChange={ficheiro} />
        </label>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-alerta mt-2">{msg}</p>
      <p className="text-xs text-sec mt-4 max-w-xs mx-auto">Para os dados ficarem seguros no iPhone, adicione esta app ao ecrã principal (Partilhar, Adicionar ao ecrã principal) e abra-a a partir daí.</p>
    </div>
  );
}

/* ---------- app ---------- */
function App() {
  const [s, setS] = useState(null);
  const [v, setV] = useState({ t: "lista" });
  const [erroSave, setErroSave] = useState(false);
  const pronto = useRef(false);
  const ref = useRef(null);
  ref.current = s;

  useEffect(() => {
    let vivo = true;
    Promise.all([window.storage.get(CHAVE).catch(() => null), new Promise((r) => setTimeout(r, 700))]).then(([r]) => {
      let est = estadoInicial();
      try { if (r && r.value) est = normalizar(JSON.parse(r.value)); } catch (e) {}
      if (vivo) { setS(est); pronto.current = true; }
    });
    try { window.storage.delete(CHAVE_COD).catch(() => {}); } catch (e) {}
    return () => { vivo = false; };
  }, []);
  useEffect(() => {
    if (!pronto.current || !s) return;
    const t = setTimeout(() => { window.storage.set(CHAVE, JSON.stringify(s)).then(() => setErroSave(false)).catch(() => setErroSave(true)); }, 300);
    return () => clearTimeout(t);
  }, [s]);
  useEffect(() => {
    const flush = () => { if (pronto.current && ref.current) { try { window.storage.set(CHAVE, JSON.stringify(ref.current)); } catch (e) {} } };
    const vis = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("pagehide", flush);
    return () => { document.removeEventListener("visibilitychange", vis); window.removeEventListener("pagehide", flush); };
  }, []);

  if (!s) return <Arranque />;
  const go = (t, extra) => { setV({ t, ...(extra || {}) }); window.scrollTo(0, 0); };
  const largo = !!s.config.largo;

  let corpo;
  const chave = v.t + (v.id || "") + (v.eid || "");
  if (v.t === "lista") corpo = s.criancas.length === 0 ? <Inicio go={go} setS={setS} /> : <Lista s={s} setS={setS} go={go} ativaId={v.id} />;
  else if (v.t === "criancaForm") corpo = <CriancaForm key={chave} s={s} setS={setS} go={go} id={v.id} />;
  else if (v.t === "medicos") corpo = <Medicos s={s} setS={setS} go={go} />;
  else if (v.t === "captura") corpo = <Captura key={chave} s={s} setS={setS} go={go} cidInicial={v.id} origemInicial={v.origem} medicoInicial={v.medico} dataInicial={v.data} />;
  else if (v.t === "marcar") corpo = <Marcar key={chave} s={s} setS={setS} go={go} id={v.id} eid={v.eid} />;
  else if (v.t === "objetivos") corpo = <Objetivos key={chave} s={s} setS={setS} go={go} id={v.id} eid={v.eid} />;
  else if (v.t === "processo") corpo = <Processo key={chave} s={s} setS={setS} go={go} id={v.id} />;
  else if (v.t === "ficha") corpo = <Ficha key={chave} s={s} setS={setS} go={go} id={v.id} pedidoInicial={v.pedido} destInicial={v.dest} />;
  else if (v.t === "pacote") corpo = <PacoteFamilia key={chave} s={s} setS={setS} go={go} id={v.id} textoInicial={v.texto} />;
  else if (v.t === "colarConsultas") corpo = <ColarConsultas key={chave} s={s} setS={setS} go={go} />;
  else if (v.t === "atualizacao") corpo = <ColarAtualizacao key={chave} s={s} setS={setS} go={go} id={v.id} />;
  else if (v.t === "notas") corpo = <NotasMateriais key={chave} s={s} setS={setS} go={go} id={v.id} />;
  else if (v.t === "ponto") corpo = <Ponto key={chave} s={s} setS={setS} go={go} id={v.id} />;
  else if (v.t === "copia") corpo = <Copia s={s} setS={setS} go={go} />;
  else corpo = null;

  return (
    <div className="min-h-screen bg-fundo text-texto">
      <div className={"mx-auto px-4 pt-4 pb-32 max-w-xl " + (largo ? "acima:max-w-6xl" : "")}>
        <Cabecalho s={s} setS={setS} go={go} />
        <BarraCNS />
        {erroSave && <p role="alert" className="text-sm text-alerta bg-sup border border-alerta/40 rounded-xl p-3 mb-3">Não foi possível guardar neste aparelho. Crie já uma cópia de segurança.</p>}
        {largo && s.criancas.length > 0 ? (
          <div className="acima:grid acima:grid-cols-[320px_1fr] acima:gap-6">
            <aside className="hidden acima:block"><Lista s={s} setS={setS} go={go} ativaId={v.id} /></aside>
            <main>
              {v.t === "lista" ? (
                <>
                  <div className="acima:hidden">{corpo}</div>
                  <p className="hidden acima:block text-sm text-sec">Escolha uma criança à esquerda.</p>
                </>
              ) : corpo}
            </main>
          </div>
        ) : (
          <main key={chave} className="subir">{corpo}</main>
        )}
        <Rodape />
      </div>
      <BarraInferior t={v.t} id={v.id} go={go} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);
