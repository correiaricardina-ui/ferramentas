/* =============================================================================
   Coisas Boas — Ricardina Correia, Psicologia Pediátrica
   Caderno privado para trabalho de auto-estima, dos 10 aos 16 anos.

   Decisões que NÃO se revertem sem raciocínio clínico (ver README.md):

   · A app nunca elogia. Nem depois de guardar, nem no fim da apresentação.
     Auto-afirmações positivas pioram o estado de quem tem baixa auto-estima
     (Wood, Perunovic & Lee, 2009) — que é exatamente quem recebe esta app.
   · Não há tipos de entrada. Classificar obriga a uma atribuição causal no
     momento em que se quer atrito zero, e quem se desvaloriza escolhe sempre
     a categoria que lhe tira autoria.
   · Nada de datas visíveis, em lado nenhum. A data expõe buracos e transforma
     o caderno numa cronologia de abandono.
   · Nenhum contador de uso, de dias, de sequências. O Resumo leva só quantas
     entradas o jovem escolheu mostrar, de quantas tem, e diz o que isso mede.
   · A partilha escolhe-se DEPOIS de escrever, nunca durante. Uma pergunta
     sobre audiência no momento da escrita põe o leitor dentro da cabeça de
     quem escreve.
   · Rever é a intervenção; escrever é só a recolha. A apresentação não é um
     extra — é a razão de a app existir.
   ========================================================================== */

const { useState, useEffect, useRef, useCallback } = React;

const CHAVE_ENTRADAS = "coisas-boas:entradas";
const CHAVE_DEF = "coisas-boas:definicoes";
const DIAS_REPETIR = 90;        // intervalo mínimo antes de repetir uma pergunta
const MIN_CONVITE = 6;          // entradas a partir das quais a app convida
const MIN_APRESENTAR = 3;       // entradas a partir das quais o botão Ver funciona
const DIAS_CONVITE = 7;         // intervalo mínimo entre convites
const MIN_PESQUISA = 15;        // entradas a partir das quais aparece a pesquisa

/* --- perguntas ------------------------------------------------------------
   O texto de uma pergunta NUNCA se altera depois de entregue: as respostas
   antigas ficam presas ao índice, e uma pergunta reescrita deixa de bater
   certo com o que o jovem respondeu da outra vez.
   Critérios: preferências, experiências e ações concretas, nunca traços;
   nenhuma se responde com sim, não ou um número; nenhuma pede comparação com
   outros; nenhuma toca corpo, aparência ou notas.                          */
const PERGUNTAS = [
  "O que farias num sábado em que não tivesses nada marcado?",
  "Que música é que pões quando queres ficar bem-disposto?",
  "Qual é o sítio onde gostas mais de estar?",
  "O que costumas fazer quando tens tempo e ninguém te pede nada?",
  "Que assunto é que te apetece saber mais sobre?",
  "Que filme ou série é que já viste mais do que uma vez?",
  "Conta uma vez em que riste até doer a barriga.",
  "Qual foi a coisa mais divertida que fizeste nas últimas férias?",
  "Qual é o passeio ou a viagem de que te lembras melhor?",
  "Que coisa é que já fizeste e que antes te parecia impossível?",
  "Descreve um dia que gostavas de repetir tal e qual.",
  "O que sabes fazer agora que não sabias fazer no ano passado?",
  "Que coisa é que te custa fazer e fazes na mesma?",
  "Qual foi a última coisa que aprendeste porque te apeteceu, e não porque tinhas de aprender?",
  "Que coisa é que fazes com jeito e de que ninguém dá muito por ela?",
  "Com quem é que gostas de estar quando o dia corre mal?",
  "Quem é que te faz rir?",
  "Que coisa é que alguém já fez por ti e de que não te esqueceste?",
  "Que coisa é que já fizeste por alguém?",
  "Que coisa é que gostavas de experimentar e ainda não experimentaste?",
  "Se tivesses um dia livre e boleia para onde quisesses, onde ias?",
  "O que gostavas de saber fazer daqui a um ano?",
];

/* Sugestões do campo de escrita. A quarta faz o trabalho que o nome da app
   não faz: sem ela, "Coisas Boas" diz que só entram vitórias.              */
const SUGESTOES = [
  "Uma coisa que fizeste hoje, mesmo pequena",
  "Alguma coisa que correu melhor do que esperavas",
  "Uma coisa nova que descobriste que gostas",
  "Uma coisa difícil que enfrentaste",
];

/* --- utilitários ---------------------------------------------------------- */

const agora = () => Date.now();
const dias = (ms) => ms / 86400000;
const id = () => Math.random().toString(36).slice(2) + agora().toString(36);

/* Resumo criptográfico da palavra de acesso. Guarda-se isto e não a palavra.
   Trava quem pega no telemóvel; não protege de quem sabe abrir o
   armazenamento do browser — está dito no README e na ficha.               */
function resumo(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  let g = 52711;
  for (let i = s.length - 1; i >= 0; i--) g = ((g << 5) + g + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36) + "-" + (g >>> 0).toString(36) + "-" + s.length;
}

function sortear(lista, n) {
  const c = lista.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c.slice(0, n);
}

function dataPorExtenso(ms) {
  const m = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const d = new Date(ms);
  return d.getDate() + " de " + m[d.getMonth()] + " de " + d.getFullYear();
}

/* --- peças ---------------------------------------------------------------- */

const LOGOTIPO = (
  <svg viewBox="0 0 100 62" className="h-5 w-auto shrink-0" aria-hidden="true">
    <path d="M34 8a14 14 0 0 0-13 9 11 11 0 0 0-8 10 11 11 0 0 0 4 8 11 11 0 0 0 8 15 13 13 0 0 0 13 4z"
      fill="none" stroke="#6E86A6" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 6v50l6-6" fill="none" stroke="#6E86A6" strokeWidth="3" strokeLinecap="round" />
    <path d="M46 50c14-10 22-18 22-28a11 11 0 0 0-22-4V6a11 11 0 0 1 22 4c0 10-8 18-22 28z"
      fill="none" stroke="#9FB6D0" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

function Assinatura({ classe = "" }) {
  return (
    <div className={"flex items-center justify-center gap-2 text-[11px] tracking-[0.12em] uppercase text-rot " + classe}>
      {LOGOTIPO}
      <span>Ricardina Correia · Psicologia Pediátrica</span>
    </div>
  );
}

function Botao({ children, onClick, tipo = "principal", disabled, classe = "" }) {
  const estilos = {
    principal: "bg-app text-white",
    segundo: "bg-sup text-texto border border-contorno",
    discreto: "text-sec",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={"transicao rounded-2xl px-5 py-3 text-base font-medium disabled:opacity-40 " +
        estilos[tipo] + " " + classe}
    >
      {children}
    </button>
  );
}

function Titulo({ children }) {
  return <h2 className="text-[11px] uppercase tracking-[0.18em] text-rot mb-3">{children}</h2>;
}

/* =============================================================================
   Ecrãs
   ========================================================================== */

function Arranque({ aoTerminar }) {
  const [nome, setNome] = useState("");
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 max-w-lg mx-auto">
      <Assinatura classe="mb-8" />
      <h1 className="text-3xl font-semibold mb-6 text-app">Coisas Boas</h1>
      <div className="space-y-4 text-[17px] leading-relaxed">
        <p>Este é um caderno teu.</p>
        <p>
          Escreves aqui coisas que aconteceram e que vale a pena não esquecer. Coisas que
          fizeste, coisas que correram bem, coisas que descobriste que gostas. Também as
          difíceis que enfrentaste — essas contam muito.
        </p>
        <p>Não tens de escrever todos os dias. Escreves quando te apetecer.</p>
        <p>Fica tudo no teu telemóvel. Ninguém vê o que escreves, a não ser que sejas tu a mostrar.</p>
      </div>
      <label className="block mt-8">
        <span className="text-sm text-sec">Como te chamas?</span>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-lg"
          placeholder="O teu nome"
        />
      </label>
      <Botao onClick={() => aoTerminar(nome.trim())} disabled={!nome.trim()} classe="mt-6">
        Começar
      </Botao>
    </div>
  );
}

function Entrada({ palavra, aoEntrar }) {
  const [v, setV] = useState("");
  const [erro, setErro] = useState(false);
  function tentar() {
    if (resumo(v) === palavra) aoEntrar();
    else { setErro(true); setV(""); }
  }
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 max-w-sm mx-auto">
      <Assinatura classe="mb-10" />
      <h1 className="text-2xl font-semibold mb-6 text-app text-center">Coisas Boas</h1>
      <input
        type="password"
        value={v}
        onChange={(e) => { setV(e.target.value); setErro(false); }}
        onKeyDown={(e) => e.key === "Enter" && tentar()}
        className="w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-lg text-center"
        placeholder="A tua palavra"
      />
      {erro && <p className="mt-3 text-center text-sec">Não é essa.</p>}
      <Botao onClick={tentar} disabled={!v} classe="mt-5">Entrar</Botao>
    </div>
  );
}

function Escrever({ sugestao, aoGuardar }) {
  const [texto, setTexto] = useState("");
  const [guardado, setGuardado] = useState(false);
  function guardar() {
    aoGuardar(texto.trim());
    setTexto("");
    setGuardado(true);
    setTimeout(() => setGuardado(false), 1400);
  }
  return (
    <div>
      <Titulo>Escrever</Titulo>
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder={sugestao}
        rows={7}
        className="w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-[17px] leading-relaxed resize-none"
      />
      <div className="mt-4 flex items-center gap-4">
        <Botao onClick={guardar} disabled={!texto.trim()}>Guardar</Botao>
        {/* nunca um elogio: só a confirmação de que ficou guardado */}
        {guardado && <span className="text-sec subir">Guardado.</span>}
      </div>
    </div>
  );
}

function Pergunta({ perguntas, entradas, aoGuardar }) {
  const elegiveis = perguntas;
  const [n, setN] = useState(() => elegiveis.length ? elegiveis[Math.floor(Math.random() * elegiveis.length)] : null);
  const [texto, setTexto] = useState("");
  const [verAntiga, setVerAntiga] = useState(null);   // null = ainda não decidiu
  const [guardado, setGuardado] = useState(false);
  /* as que se responderam nesta sessão: a lista de elegíveis só se atualiza no
     ciclo seguinte, e sem isto a app voltava a oferecer a pergunta acabada de
     responder */
  const feitas = useRef([]);

  const antigas = n === null ? [] : entradas.filter((e) => e.pergunta === n);

  function outra() {
    const outras = elegiveis.filter((i) => i !== n && feitas.current.indexOf(i) === -1);
    if (!outras.length) return;
    setN(outras[Math.floor(Math.random() * outras.length)]);
    setTexto("");
    setVerAntiga(null);
  }

  if (n === null) {
    return (
      <div>
        <Titulo>Uma pergunta</Titulo>
        <p className="text-sec">
          Já respondeste a todas as perguntas há pouco tempo. Voltam daqui a uns meses.
        </p>
      </div>
    );
  }

  return (
    <div>
      <Titulo>Uma pergunta</Titulo>
      <p className="text-xl leading-relaxed mb-5">{PERGUNTAS[n]}</p>

      {antigas.length > 0 && verAntiga === null ? (
        <div className="rounded-2xl bg-sup2 border border-contorno p-4">
          <p className="mb-4">Já respondeste a esta pergunta. Queres ver o que escreveste da outra vez?</p>
          <div className="flex flex-wrap gap-3">
            <Botao onClick={() => setVerAntiga(true)}>Ver</Botao>
            <Botao tipo="segundo" onClick={() => setVerAntiga(false)}>Responder sem ver</Botao>
          </div>
        </div>
      ) : (
        <div>
          {verAntiga && antigas.map((a) => (
            <p key={a.id} className="rounded-2xl bg-sup2 border border-contorno px-4 py-3 mb-3 text-sec italic">
              {a.texto}
            </p>
          ))}
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={5}
            className="w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-[17px] leading-relaxed resize-none"
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Botao
              onClick={() => {
                aoGuardar(texto.trim(), n);
                feitas.current = feitas.current.concat(n);
                setTexto("");
                setGuardado(true);
                setTimeout(() => { setGuardado(false); outra(); }, 1400);
              }}
              disabled={!texto.trim()}
            >
              Guardar
            </Botao>
            <Botao tipo="segundo" onClick={outra}>Outra pergunta</Botao>
            {guardado && <span className="text-sec subir">Guardado.</span>}
          </div>
        </div>
      )}
    </div>
  );
}

function Caderno({ entradas, aoAbrir, aoMostrar }) {
  const [q, setQ] = useState("");
  const lista = q
    ? entradas.filter((e) =>
        (e.texto + " " + (e.pergunta !== null ? PERGUNTAS[e.pergunta] : "")).toLowerCase()
          .includes(q.toLowerCase()))
    : entradas;

  if (!entradas.length) {
    return (
      <div>
        <Titulo>O meu caderno</Titulo>
        <p className="text-sec">Ainda não escreveste nada. O caderno começa quando quiseres.</p>
      </div>
    );
  }

  return (
    <div>
      <Titulo>O meu caderno</Titulo>
      {entradas.length >= MIN_PESQUISA && (
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Procurar"
          className="mb-4 w-full rounded-2xl border border-contorno bg-sup px-4 py-2.5"
        />
      )}
      <div className="space-y-2">
        {lista.map((e) => (
          <button
            key={e.id}
            onClick={() => aoAbrir(e.id)}
            className="transicao block w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-left"
          >
            {e.pergunta !== null && (
              <span className="block text-[13px] italic text-rot mb-1">{PERGUNTAS[e.pergunta]}</span>
            )}
            <span className="block leading-snug line-clamp-2">{e.texto}</span>
          </button>
        ))}
        {!lista.length && <p className="text-sec">Nada com essas palavras.</p>}
      </div>
      <Botao tipo="segundo" onClick={aoMostrar} classe="mt-6 w-full">
        Escolher o que mostrar na consulta
      </Botao>
    </div>
  );
}

function VerEntrada({ entrada, aoGuardar, aoApagar, aoVoltar }) {
  const [texto, setTexto] = useState(entrada.texto);
  const [confirmar, setConfirmar] = useState(false);
  const mudou = texto.trim() !== entrada.texto && texto.trim() !== "";
  return (
    <div>
      <button onClick={aoVoltar} className="text-sec mb-4">← Voltar</button>
      {entrada.pergunta !== null && (
        <p className="text-sm italic text-rot mb-2">{PERGUNTAS[entrada.pergunta]}</p>
      )}
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={8}
        className="w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-[17px] leading-relaxed resize-none"
      />
      <div className="mt-4 flex items-center justify-between">
        <Botao onClick={() => aoGuardar(texto.trim())} disabled={!mudou}>Guardar alteração</Botao>
        <button onClick={() => setConfirmar(true)} className="text-sec underline">Apagar</button>
      </div>
      {confirmar && (
        <div className="mt-5 rounded-2xl border border-contorno bg-sup2 p-4">
          <p className="mb-4">Apagar esta entrada? Não há como recuperar.</p>
          <div className="flex gap-3">
            <Botao onClick={aoApagar}>Apagar</Botao>
            <Botao tipo="segundo" onClick={() => setConfirmar(false)}>Não</Botao>
          </div>
        </div>
      )}
    </div>
  );
}

/* A apresentação é a intervenção: rever o que se registou, não escrever.
   Termina e cala-se — sem síntese, sem contagem, sem frase de encorajamento.
   Uma frase final num dia mau inverte a apresentação em prova de contraste. */
function Apresentacao({ entradas, aoSair }) {
  const [seq] = useState(() => sortear(entradas, Math.min(5, Math.max(3, entradas.length))));
  const [i, setI] = useState(0);
  const e = seq[i];
  function avancar() {
    if (i + 1 < seq.length) setI(i + 1);
    else aoSair();
  }
  return (
    <div className="fixed inset-0 z-20 bg-fundo flex flex-col">
      <div className="flex justify-end p-4">
        <button onClick={aoSair} aria-label="Sair" className="text-sec text-2xl px-3 py-1">×</button>
      </div>
      <button onClick={avancar} className="flex-1 flex items-center justify-center px-8 pb-16 text-center">
        <span className="subir max-w-md">
          {e.pergunta !== null && (
            <span className="block text-sm italic text-rot mb-4">{PERGUNTAS[e.pergunta]}</span>
          )}
          <span className="block text-2xl leading-relaxed">{e.texto}</span>
        </span>
      </button>
    </div>
  );
}

function Mostrar({ entradas, nome, aoVoltar }) {
  const [escolhidas, setEscolhidas] = useState([]);
  const [texto, setTexto] = useState(null);
  const [copiado, setCopiado] = useState(false);

  function alternar(x) {
    setEscolhidas((s) => (s.includes(x) ? s.filter((y) => y !== x) : s.concat(x)));
  }

  function gerar() {
    const escolha = entradas.filter((e) => escolhidas.includes(e.id));
    const corpo = escolha
      .map((e) => (e.pergunta !== null ? PERGUNTAS[e.pergunta] + "\n" : "") + e.texto)
      .join("\n\n");
    setTexto(
      "Coisas Boas\n" + nome + ", " + dataPorExtenso(agora()) + "\n\n" +
      "Escolhi mostrar " + escolha.length + " das " + entradas.length +
      " coisas que tenho escritas no meu caderno.\n\n———\n\n" + corpo +
      "\n\n———\n\nEstas contas dizem só quantas coisas escolhi mostrar, de quantas tenho " +
      "escritas. Não dizem nada sobre o que me aconteceu.\n\n" +
      "Ricardina Correia · Psicologia Pediátrica"
    );
  }

  if (texto !== null) {
    return (
      <div>
        <button onClick={() => setTexto(null)} className="text-sec mb-4">← Voltar</button>
        <Titulo>Antes de enviar</Titulo>
        <pre className="whitespace-pre-wrap rounded-2xl border border-contorno bg-sup p-4 text-[15px] leading-relaxed font-sans">
          {texto}
        </pre>
        <div className="mt-4 flex flex-wrap gap-3">
          <Botao onClick={() => {
            try {
              navigator.clipboard.writeText(texto);
              setCopiado(true);
              setTimeout(() => setCopiado(false), 1600);
            } catch (err) { /* sem área de transferência: o texto está à vista para copiar à mão */ }
          }}>Copiar</Botao>
          {navigator.share && (
            <Botao tipo="segundo" onClick={() => {
              try { navigator.share({ text: texto }); } catch (err) { /* cancelado */ }
            }}>Partilhar</Botao>
          )}
          {copiado && <span className="self-center text-sec">Copiado.</span>}
        </div>
        <Assinatura classe="mt-8" />
      </div>
    );
  }

  return (
    <div>
      <button onClick={aoVoltar} className="text-sec mb-4">← Voltar</button>
      <Titulo>O que queres mostrar?</Titulo>
      <p className="mb-4">Escolhe o que quiseres. O que não escolheres não vai.</p>
      <div className="space-y-2">
        {entradas.map((e) => (
          <button
            key={e.id}
            onClick={() => alternar(e.id)}
            className={"transicao flex w-full gap-3 rounded-2xl border px-4 py-3 text-left " +
              (escolhidas.includes(e.id) ? "border-app bg-sup" : "border-contorno bg-sup")}
          >
            <span className={"mt-0.5 h-5 w-5 shrink-0 rounded-md border " +
              (escolhidas.includes(e.id) ? "border-app bg-app" : "border-contorno")} />
            <span className="min-w-0">
              {e.pergunta !== null && (
                <span className="block text-[13px] italic text-rot mb-1">{PERGUNTAS[e.pergunta]}</span>
              )}
              <span className="block leading-snug line-clamp-2">{e.texto}</span>
            </span>
          </button>
        ))}
      </div>
      <Botao onClick={gerar} disabled={!escolhidas.length} classe="mt-6 w-full">
        Ver o texto antes de enviar
      </Botao>
    </div>
  );
}

function OferecerPalavra({ aoDecidir }) {
  const [passo, setPasso] = useState(0);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const igual = a.length >= 3 && a === b;
  if (passo === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center px-6 max-w-lg mx-auto">
        <h2 className="text-2xl font-semibold mb-5 text-app">Queres pôr uma palavra à entrada?</h2>
        <p className="mb-3">Se puseres, só entras no caderno depois de a escreveres.</p>
        <p className="mb-8">
          Se a esqueceres, não há forma de a recuperar e perdes tudo o que escreveste. Não há aqui
          nenhuma conta nem servidor — está tudo só neste telemóvel.
        </p>
        <div className="flex flex-wrap gap-3">
          <Botao tipo="principal" onClick={() => aoDecidir(null)}>Não pôr</Botao>
          <Botao tipo="segundo" onClick={() => setPasso(1)}>Pôr uma palavra</Botao>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 max-w-lg mx-auto">
      <Titulo>A tua palavra</Titulo>
      <input type="password" value={a} onChange={(e) => setA(e.target.value)}
        placeholder="Escreve a palavra"
        className="mb-3 w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-lg" />
      <input type="password" value={b} onChange={(e) => setB(e.target.value)}
        placeholder="Escreve outra vez"
        className="w-full rounded-2xl border border-contorno bg-sup px-4 py-3 text-lg" />
      {a && b && !igual && <p className="mt-3 text-sec">As duas não são iguais.</p>}
      <div className="mt-6 rounded-2xl border border-contorno bg-sup2 p-4">
        <p className="font-medium mb-1">Guarda uma cópia do caderno.</p>
        <p className="text-sec text-[15px] leading-relaxed">
          Se este telemóvel se perder ou se esqueceres a palavra, a cópia é a única forma de não
          perderes o que escreveste. Podes fazê-la a qualquer momento nas definições.
        </p>
      </div>
      <div className="mt-6 flex gap-3">
        <Botao onClick={() => aoDecidir(resumo(a))} disabled={!igual}>Guardar palavra</Botao>
        <Botao tipo="segundo" onClick={() => setPasso(0)}>Voltar</Botao>
      </div>
    </div>
  );
}

function Definicoes({ def, entradas, aoMudarNome, aoMudarPalavra, aoRepor, aoVoltar }) {
  const [nome, setNome] = useState(def.nome);
  const [nova, setNova] = useState("");
  const [aviso, setAviso] = useState("");
  const ficheiro = useRef(null);

  function guardarCopia() {
    const dados = JSON.stringify({ versao: 1, entradas, definicoes: def });
    const url = URL.createObjectURL(new Blob([dados], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "coisas-boas-copia.json";
    a.click();
    setAviso("Cópia guardada.");
    setTimeout(() => setAviso(""), 2500);
  }

  function repor(ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      try {
        const d = JSON.parse(leitor.result);
        if (!d || !Array.isArray(d.entradas)) throw new Error("formato");
        aoRepor(d);
      } catch (e) {
        setAviso("Esse ficheiro não serve.");
        setTimeout(() => setAviso(""), 2500);
      }
    };
    leitor.readAsText(f);
  }

  return (
    <div>
      <button onClick={aoVoltar} className="text-sec mb-4">← Voltar</button>

      <Titulo>O meu nome</Titulo>
      <div className="flex gap-3">
        <input value={nome} onChange={(e) => setNome(e.target.value)}
          className="flex-1 rounded-2xl border border-contorno bg-sup px-4 py-3" />
        <Botao onClick={() => aoMudarNome(nome.trim())} disabled={!nome.trim() || nome.trim() === def.nome}>
          Guardar
        </Botao>
      </div>

      <Titulo>Palavra de acesso</Titulo>
      {def.palavra ? (
        <div className="flex flex-wrap gap-3">
          <input type="password" value={nova} onChange={(e) => setNova(e.target.value)}
            placeholder="Nova palavra"
            className="flex-1 rounded-2xl border border-contorno bg-sup px-4 py-3" />
          <Botao onClick={() => { aoMudarPalavra(resumo(nova)); setNova(""); }} disabled={nova.length < 3}>
            Mudar
          </Botao>
          <Botao tipo="segundo" onClick={() => aoMudarPalavra(null)}>Tirar</Botao>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3 items-center">
          <input type="password" value={nova} onChange={(e) => setNova(e.target.value)}
            placeholder="Escreve uma palavra"
            className="flex-1 rounded-2xl border border-contorno bg-sup px-4 py-3" />
          <Botao onClick={() => { aoMudarPalavra(resumo(nova)); setNova(""); }} disabled={nova.length < 3}>
            Pôr
          </Botao>
        </div>
      )}
      <p className="mt-2 text-[14px] text-sec leading-relaxed">
        Se a esqueceres, não há forma de a recuperar.
      </p>

      <Titulo>Cópia do caderno</Titulo>
      <p className="text-[15px] leading-relaxed mb-2">
        Guarda tudo o que escreveste num ficheiro. Serve para não perderes nada se mudares de telemóvel.
      </p>
      <p className="text-[15px] leading-relaxed text-sec mb-4">
        Se guardares a cópia no email ou nas notas, quem abrir esses sítios pode ler o que escreveste.
        Guarda-a num sítio em que confies.
      </p>
      <div className="flex flex-wrap gap-3">
        <Botao tipo="segundo" onClick={guardarCopia}>Guardar cópia</Botao>
        <Botao tipo="segundo" onClick={() => ficheiro.current && ficheiro.current.click()}>
          Repor a partir de uma cópia
        </Botao>
        <input ref={ficheiro} type="file" accept="application/json" onChange={repor} className="hidden" />
      </div>
      {aviso && <p className="mt-3 text-sec">{aviso}</p>}

      <Assinatura classe="mt-10" />
    </div>
  );
}

/* =============================================================================
   App
   ========================================================================== */

function App() {
  const [pronto, setPronto] = useState(false);
  const [entradas, setEntradas] = useState([]);
  const [def, setDef] = useState(null);
  const [fase, setFase] = useState("carregar");   // carregar | arranque | palavra | entrar | app
  const [aba, setAba] = useState("escrever");     // escrever | pergunta | caderno | ver
  const [ecra, setEcra] = useState(null);         // null | entrada | mostrar | definicoes
  const [aberta, setAberta] = useState(null);
  const [apresentar, setApresentar] = useState(false);
  const [convite, setConvite] = useState(false);
  const [duasColunas, setDuasColunas] = useState(false);
  const [largo, setLargo] = useState(false);
  const escreveuAgora = useRef(false);
  const [sugestao] = useState(() => SUGESTOES[Math.floor(Math.random() * SUGESTOES.length)]);

  /* --- carregar --- */
  useEffect(() => {
    let vivo = true;
    Promise.all([window.storage.get(CHAVE_ENTRADAS), window.storage.get(CHAVE_DEF)])
      .then(([e, d]) => {
        if (!vivo) return;
        const ents = e ? JSON.parse(e.value) : [];
        const defs = d ? JSON.parse(d.value) : null;
        setEntradas(ents);
        setDef(defs);
        setFase(!defs ? "arranque" : defs.palavra ? "entrar" : "app");
        setPronto(true);
      })
      .catch(() => { if (vivo) { setFase("arranque"); setPronto(true); } });
    return () => { vivo = false; };
  }, []);

  useEffect(() => {
    function medir() { setLargo(window.innerWidth >= 900); }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  const gravarEntradas = useCallback((novas) => {
    setEntradas(novas);
    window.storage.set(CHAVE_ENTRADAS, JSON.stringify(novas)).catch(() => {});
  }, []);

  const gravarDef = useCallback((nova) => {
    setDef(nova);
    window.storage.set(CHAVE_DEF, JSON.stringify(nova)).catch(() => {});
  }, []);

  /* --- convite da apresentação ---
     Só depois de a app estar montada, com material suficiente, no máximo uma
     vez por semana, e nunca na sessão em que o jovem acabou de escrever.   */
  useEffect(() => {
    if (fase !== "app" || !def) return;
    if (entradas.length < MIN_CONVITE) return;
    if (escreveuAgora.current) return;
    const ultimo = def.ultimoConvite || 0;
    if (dias(agora() - ultimo) < DIAS_CONVITE) return;
    const t = setTimeout(() => setConvite(true), 900);
    return () => clearTimeout(t);
  }, [fase, def, entradas.length]);

  if (!pronto) return null;

  if (fase === "arranque") {
    return (
      <Arranque aoTerminar={(nome) => {
        gravarDef({ nome, palavra: null, ultimoConvite: 0 });
        setFase("palavra");
      }} />
    );
  }

  if (fase === "palavra") {
    return (
      <OferecerPalavra aoDecidir={(p) => {
        gravarDef(Object.assign({}, def, { palavra: p }));
        setFase("app");
      }} />
    );
  }

  if (fase === "entrar") {
    return <Entrada palavra={def.palavra} aoEntrar={() => setFase("app")} />;
  }

  /* --- perguntas elegíveis --- */
  const respondidas = {};
  entradas.forEach((e) => {
    if (e.pergunta !== null && e.pergunta !== undefined) {
      respondidas[e.pergunta] = Math.max(respondidas[e.pergunta] || 0, e.quando);
    }
  });
  const elegiveis = PERGUNTAS.map((_, i) => i).filter(
    (i) => !respondidas[i] || dias(agora() - respondidas[i]) >= DIAS_REPETIR
  );

  function novaEntrada(texto, pergunta) {
    if (!texto) return;
    escreveuAgora.current = true;
    setConvite(false);
    gravarEntradas([{ id: id(), texto, quando: agora(), pergunta: pergunta === undefined ? null : pergunta }]
      .concat(entradas));
  }

  const entradaAberta = entradas.find((e) => e.id === aberta);

  function conteudo() {
    if (ecra === "definicoes") {
      return (
        <Definicoes
          def={def}
          entradas={entradas}
          aoMudarNome={(n) => gravarDef(Object.assign({}, def, { nome: n }))}
          aoMudarPalavra={(p) => gravarDef(Object.assign({}, def, { palavra: p }))}
          aoRepor={(d) => {
            gravarEntradas(d.entradas);
            if (d.definicoes) gravarDef(d.definicoes);
            setEcra(null);
          }}
          aoVoltar={() => setEcra(null)}
        />
      );
    }
    if (ecra === "mostrar") {
      return <Mostrar entradas={entradas} nome={def.nome} aoVoltar={() => setEcra(null)} />;
    }
    if (ecra === "entrada" && entradaAberta) {
      return (
        <VerEntrada
          entrada={entradaAberta}
          aoGuardar={(t) => {
            gravarEntradas(entradas.map((e) => (e.id === aberta ? Object.assign({}, e, { texto: t }) : e)));
            setEcra(null);
          }}
          aoApagar={() => {
            gravarEntradas(entradas.filter((e) => e.id !== aberta));
            setEcra(null);
          }}
          aoVoltar={() => setEcra(null)}
        />
      );
    }
    if (aba === "escrever") return <Escrever sugestao={sugestao} aoGuardar={novaEntrada} />;
    if (aba === "pergunta") {
      return <Pergunta perguntas={elegiveis} entradas={entradas}
        aoGuardar={(t, n) => novaEntrada(t, n)} />;
    }
    return (
      <Caderno entradas={entradas}
        aoAbrir={(x) => { setAberta(x); setEcra("entrada"); }}
        aoMostrar={() => setEcra("mostrar")} />
    );
  }

  const abas = [
    { k: "escrever", r: "Escrever" },
    { k: "pergunta", r: "Pergunta" },
    { k: "caderno", r: "Caderno" },
    { k: "ver", r: "Ver" },
  ];

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-fundo/95 backdrop-blur border-b border-contorno">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-3">
          {LOGOTIPO}
          <span className="font-semibold text-app">Coisas Boas</span>
          <span className="flex-1" />
          {largo && (
            <button onClick={() => setDuasColunas(!duasColunas)} className="text-sm text-sec">
              {duasColunas ? "Uma coluna" : "Duas colunas"}
            </button>
          )}
          <button onClick={() => setEcra(ecra === "definicoes" ? null : "definicoes")}
            aria-label="Definições" className="text-sec text-xl px-2">⚙</button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-6">
        {largo && duasColunas && ecra === null ? (
          <div className="grid grid-cols-2 gap-8 items-start">
            <div>{aba === "pergunta"
              ? <Pergunta perguntas={elegiveis} entradas={entradas} aoGuardar={novaEntrada} />
              : <Escrever sugestao={sugestao} aoGuardar={novaEntrada} />}</div>
            <div>
              <Caderno entradas={entradas}
                aoAbrir={(x) => { setAberta(x); setEcra("entrada"); }}
                aoMostrar={() => setEcra("mostrar")} />
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">{conteudo()}</div>
        )}
      </main>

      {convite && (
        <div className="fixed inset-x-0 bottom-20 z-20 px-5">
          <div className="mx-auto max-w-md rounded-2xl border border-contorno bg-sup p-5 shadow-lg subir">
            <p className="mb-4">Queres ver algumas coisas que já escreveste?</p>
            <div className="flex gap-3">
              <Botao onClick={() => {
                gravarDef(Object.assign({}, def, { ultimoConvite: agora() }));
                setConvite(false);
                setApresentar(true);
              }}>Ver</Botao>
              <Botao tipo="segundo" onClick={() => {
                gravarDef(Object.assign({}, def, { ultimoConvite: agora() }));
                setConvite(false);
              }}>Agora não</Botao>
            </div>
          </div>
        </div>
      )}

      {apresentar && entradas.length >= MIN_APRESENTAR && (
        <Apresentacao entradas={entradas} aoSair={() => setApresentar(false)} />
      )}

      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-contorno bg-sup/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl">
          {abas.map((a) => {
            const desligada = a.k === "ver" && entradas.length < MIN_APRESENTAR;
            const ativa = ecra === null && (a.k === aba || (a.k === "ver" && apresentar));
            return (
              <button
                key={a.k}
                disabled={desligada}
                onClick={() => {
                  setEcra(null);
                  if (a.k === "ver") { setConvite(false); setApresentar(true); }
                  else setAba(a.k);
                }}
                className={"transicao flex-1 py-3.5 text-center text-[15px] disabled:opacity-35 " +
                  (ativa ? "text-app font-medium" : "text-sec")}
              >
                {a.r}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);
