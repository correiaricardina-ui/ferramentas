const { JSDOM } = require("jsdom");
const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");

function cifrar(o){const s=JSON.stringify(o);return Buffer.from(s,"utf8").toString("base64")
  .replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}

function abrir(hash, semente) {
  const erros = [];
  const dom = new JSDOM(html, {
    runScripts: "dangerously", pretendToBeVisual: true,
    url: "https://exemplo.local/" + (hash || ""),
    beforeParse(w) {
      w.URL.createObjectURL = () => "blob:falso";
      w.print = () => {};
      if (semente) w.localStorage.setItem("ponte:v1", JSON.stringify(semente));
      Object.defineProperty(w.navigator, "clipboard", { value: { writeText: async () => {} } });
    },
  });
  dom.virtualConsole.on("jsdomError", (e) => erros.push(e.message));
  return { dom, erros };
}
const txt = (d) => d.window.document.getElementById("raiz").textContent;
const nos = (d) => d.window.document.getElementById("raiz").querySelectorAll("*").length;
const botao = (d, t) => {
  const bs = Array.from(d.window.document.querySelectorAll("button"));
  return bs.find((b) => b.textContent.trim() === t) || bs.find((b) => b.textContent.trim().indexOf(t) >= 0);
};
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
/* o React 18 rende por fases: procurar o botão em vez de assumir que já lá está */
const clicar = async (d, t) => {
  for (let i = 0; i < 20; i++) {
    const b = botao(d, t);
    if (b && !b.disabled) { b.click(); await espera(120); return; }
    await espera(100);
  }
  throw new Error("botão não encontrado: " + t);
};
const escrever = (d, el, v) => {
  const set = Object.getOwnPropertyDescriptor(d.window.HTMLInputElement.prototype, "value").set;
  set.call(el, v);
  el.dispatchEvent(new d.window.Event("input", { bubbles: true }));
};

const hoje = new Date();
const iso = [hoje.getFullYear(), String(hoje.getMonth()+1).padStart(2,"0"), String(hoje.getDate()).padStart(2,"0")].join("-");

const semente = {
  crianca: { nome: "Miguel", idade: 8 },
  palavra: 4050168826,
  periodos: [{ id: "p1", inicio: "2026-09-01", nivel: 1,
    alvos: [{ id: 16, t: "Esperar pela vez para falar", frase: "conseguiste esperar pela vez para falar" },
            { id: 6, t: "Começar a tarefa depois da instrução", frase: "conseguiste começar a tarefa depois da instrução" }],
    estrategias: [{ id: 4, n: "Sinal combinado, discreto", escola: "Um gesto acordado.", casa: "O mesmo gesto à mesa." }],
    retirados: [] }],
  dias: {}, premios: [{id:1,t:"Escolhes tu a música do jantar.",m:5,s:false,pausa:false},
                      {id:2,t:"Amanhã escolhes primeiro em tudo.",m:0,s:true,pausa:false}],
  reserva: [], levantamento: null, quadro: { ligado: true, pecas: 8 }, revisoes: {}, saiuRecente: [],
};

const casos = [];
function caso(nome, fn) { casos.push([nome, fn]); }

caso("arranque sem dados → configuração", async () => {
  const { dom, erros } = abrir("", null);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  return { ok: t.includes("Configuração") && dom.window.document.querySelector(String.fromCharCode(91)+"placeholder=\"Palavra de consulta\""+String.fromCharCode(93)), nos: nos(dom), erros, amostra: t.slice(0,60) };
});

caso("modo pais com plano → à espera do cartão", async () => {
  const { dom, erros } = abrir("", semente);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  return { ok: t.includes("À espera do cartão") && t.includes("Esperar pela vez"), nos: nos(dom), erros };
});

caso("modo professor pelo #p= → cartão de hoje", async () => {
  const carga = { n: "Miguel", v: "p1",
    a: [{ id: 16, t: "Esperar pela vez para falar" }, { id: 6, t: "Começar a tarefa depois da instrução" }],
    e: [{ id: 4, n: "Sinal combinado, discreto", d: "Um gesto acordado." }], p: ["Ajudou um colega"] };
  const { dom, erros } = abrir("#p=" + cifrar(carga), null);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  const guardou = dom.window.localStorage.getItem("ponte:v1");
  return { ok: t.includes("Cartão do Miguel") && t.includes("conseguiu") && t.includes("não vi") && !guardou,
    nos: nos(dom), erros };
});

caso("professor marca e compõe a mensagem", async () => {
  const carga = { n: "Miguel", v: "p1",
    a: [{ id: 16, t: "Esperar pela vez para falar" }],
    e: [{ id: 4, n: "Sinal combinado", d: "Um gesto." }], p: ["Ajudou um colega"] };
  const { dom, erros } = abrir("#p=" + cifrar(carga), null);
  await new Promise((r) => setTimeout(r, 900));
  await clicar(dom, "conseguiu");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "Compor a mensagem");
  await new Promise((r) => setTimeout(r, 500));
  const t = txt(dom);
  const rascunho = dom.window.localStorage.getItem("ponte:rascunho");
  return { ok: t.includes("Cartão do Miguel") && t.includes("#d=") && !!rascunho, nos: nos(dom), erros,
    amostra: t.slice(t.indexOf("Cartão do Miguel"), t.indexOf("Cartão do Miguel") + 90) };
});

caso("levantamento pelo #q= arranca no passo 1", async () => {
  const { dom, erros } = abrir("#q=" + cifrar({ n: "Miguel" }), null);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  return { ok: t.includes("passo 1 de 7") && t.includes("Onde vejo esta criança"), nos: nos(dom), erros };
});

caso("pais importam um dia pelo #d= e confirmam", async () => {
  const carga = { n: "Miguel", dt: iso, v: "p1", b: "Ajudou um colega", m: { 16: { m: 1, t: 1 }, 6: { m: 1, t: 2 } } };
  const { dom, erros } = abrir("#d=" + cifrar(carga), semente);
  await new Promise((r) => setTimeout(r, 900));
  const t1 = txt(dom);
  await clicar(dom, "Confirmar");
  await new Promise((r) => setTimeout(r, 600));
  const t2 = txt(dom);
  return { ok: t1.includes("A confirmar") && t2.includes("ganhou o dia") && t2.includes("Para dizer em voz alta"),
    nos: nos(dom), erros, amostra: t2.slice(t2.indexOf("Hoje"), t2.indexOf("Hoje") + 120) };
});

caso("dia ganho revela prémio e regista que foi dado", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  s.dias[iso] = { marcas: { 16: { m: 1, t: 1 }, 6: { m: 1, t: 1 } }, bom: "Ajudou um colega", periodo: "p1" };
  const { dom, erros } = abrir("", s);
  await new Promise((r) => setTimeout(r, 900));
  await clicar(dom, "Revelar o prémio");
  await new Promise((r) => setTimeout(r, 600));
  const t = txt(dom);
  await clicar(dom, "Marcar que o prémio foi dado");
  await new Promise((r) => setTimeout(r, 600));
  const g = JSON.parse(dom.window.localStorage.getItem("ponte:v1"));
  return { ok: t.includes("O prémio de hoje") && g.dias[iso].premioDado === true, nos: nos(dom), erros };
});

caso("resumo traz denominador e não traz percentagem", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  s.dias["2026-09-02"] = { marcas: { 16: { m: 1, t: 2 }, 6: { m: 1, t: 1 } }, bom: "Participou", periodo: "p1", premioDado: true };
  s.dias["2026-09-03"] = { semCartao: true, periodo: "p1" };
  const { dom, erros } = abrir("", s);
  await new Promise((r) => setTimeout(r, 900));
  await clicar(dom, "Resumo");
  await new Promise((r) => setTimeout(r, 600));
  const t = txt(dom);
  return { ok: t.includes("Houve cartão em 1") && t.includes("de 1 dia com cartão") && t.indexOf("%") < 0,
    nos: nos(dom), erros, amostra: t.slice(t.indexOf("Ponte casa"), t.indexOf("Ponte casa") + 200) };
});

caso("sem cartão não é falha e não bloqueia", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  s.dias[iso] = { semCartao: true, periodo: "p1" };
  const { dom, erros } = abrir("", s);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  return { ok: t.includes("não houve cartão") && t.includes("não interrompe nada"), nos: nos(dom), erros };
});


caso("levantamento chega pelo #l=, alvos ficam propostos e o plano cria-se", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  s.periodos = [];
  const lev = { n:"Miguel", dt:"2026-09-05", ctx:["Sala de aula","Recreio"], horas:"mais de 12",
    obs:[16,6,18,27], impacto:[16,18], seguir:"a turma dispersa", bem:["Ajudou espontaneamente um colega"],
    bemTxt:{momentos:"matematica",faz:"ajuda",adulto:""}, pior:["Depois do almoço"], tentei:{0:"resultou"},
    tenteiOutra:"", sinais:[], livres:{} };
  const { dom, erros } = abrir("#l=" + cifrar(lev), s);
  await new Promise((r) => setTimeout(r, 900));
  const campo = dom.window.document.querySelector('input[type="password"]');
  escrever(dom, campo, "consulta");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "Abrir");
  await new Promise((r) => setTimeout(r, 600));
  const t1 = txt(dom);
  await clicar(dom, "Esperar pela vez para falar");
  await new Promise((r) => setTimeout(r, 600));
  await espera(400);
  await clicar(dom, "Continuar");
  await new Promise((r) => setTimeout(r, 500));
  const t2 = txt(dom);
  await clicar(dom, "Sinal combinado");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "Criar o plano");
  await new Promise((r) => setTimeout(r, 600));
  const g = JSON.parse(dom.window.localStorage.getItem("ponte:v1"));
  return { ok: t1.includes("Levantamento de 5 de setembro") && t2.includes("Estratégias") &&
    g.periodos.length === 1 && g.periodos[0].nivel === 1 && g.reserva.length === 3,
    nos: nos(dom), erros };
});

caso("o critério conta o observado e arredonda a favor da criança", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  s.dias[iso] = { marcas: { 16: { m: 1, t: 3 }, 6: { m: 2, t: 3 } }, bom: "", periodo: "p1" };
  const { dom, erros } = abrir("", s);
  await new Promise((r) => setTimeout(r, 900));
  const t = txt(dom);
  return { ok: t.includes("ganhou o dia"), nos: nos(dom), erros };
});

caso("retirar um alvo abre período novo e vê-se no cartão da criança", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  const { dom, erros } = abrir("", s);
  await new Promise((r) => setTimeout(r, 900));
  await clicar(dom, "O plano");
  await new Promise((r) => setTimeout(r, 500));
  const campo = dom.window.document.querySelector('input[type="password"]');
  escrever(dom, campo, "consulta");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "Abrir");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "Retirar este alvo");
  await new Promise((r) => setTimeout(r, 600));
  await clicar(dom, "O cartão");
  await new Promise((r) => setTimeout(r, 600));
  const t = txt(dom);
  const g = JSON.parse(dom.window.localStorage.getItem("ponte:v1"));
  return { ok: g.periodos.length === 2 && g.periodos[1].alvos.length === 1 && t.includes("Já conseguiste"),
    nos: nos(dom), erros };
});


caso("cartão em papel: cinco tiras, uma por dia, com as três respostas", async () => {
  const s = JSON.parse(JSON.stringify(semente));
  const { dom, erros } = abrir("", s);
  await espera(900);
  await clicar(dom, "O plano");
  const campo = dom.window.document.querySelector('input[type="password"]');
  escrever(dom, campo, "consulta");
  await espera(300);
  await clicar(dom, "Abrir");
  await espera(500);
  await clicar(dom, "Professor");
  await espera(500);
  await clicar(dom, "Ver e imprimir o cartão da semana");
  await espera(600);
  const t = txt(dom);
  const tiras = dom.window.document.querySelectorAll(".tira").length;
  const semanaOk = ["segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira"]
    .every((d) => t.includes(d));
  return { ok: tiras === 5 && semanaOk && t.includes("conseguiu") && t.includes("não vi") &&
    t.includes("uma coisa boa de hoje") && t.includes("sem cartão"),
    nos: nos(dom), erros, amostra: "tiras: " + tiras };
});

(async () => {
  for (const [nome, fn] of casos) {
    try {
      const r = await fn();
      console.log((r.ok ? "OK  " : "FALHA ") + nome + "  · nós " + r.nos +
        (r.erros && r.erros.length ? "\n     erros: " + r.erros.join(" | ") : "") +
        (r.amostra ? "\n     «" + r.amostra.replace(/\s+/g, " ") + "»" : ""));
    } catch (e) { console.log("ERRO " + nome + " → " + e.message); }
  }
})();
