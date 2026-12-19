/* =============================================================================
   compilar.js — gera o index.html autónomo de uma ferramenta

   Correr de dentro da pasta da ferramenta, que tem de conter:
     ferramenta.json   { nome, curto, descricao }
     fonte.jsx         o código legível
     icone.png         512x512, gerado por icone.py
     estilo.css        gerado pelo Tailwind CLI

   Antes de correr:
     npx tailwindcss -i entrada.css -o estilo.css --minify
     node compilar.js

   Duas armadilhas que este ficheiro evita, e que não se devem desfazer:

   1. Babel em modo CLÁSSICO, e nenhuma instrução `import` ou `export` no
      resultado. O modo automático gera `import`, e alguns fonte.jsx antigos
      trazem `import React from "react"` e `export default function App` — nos
      três casos o ficheiro deixa de abrir. Este script trata dos três.
   2. As duas etiquetas de ícone são PNG. O iPhone não aceita SVG no
      apple-touch-icon — mostraria uma miniatura cinzenta da página. E o
      manifesto de Android, gerado no fim do ficheiro, lê a etiqueta
      rel="icon" e declara-a como PNG; um SVG ali torna o manifesto inválido.
   ============================================================================= */

const fs = require("fs");
const babel = require("@babel/core");

const f = JSON.parse(fs.readFileSync("ferramenta.json", "utf8"));

/* Num ficheiro autónomo o React vem de uma etiqueta <script>, não de um módulo.
   Um `import React from "react"` ou um `export default function App` rebentam a
   app com «Cannot use import statement outside a module» — e falham no browser,
   não aqui, que é o pior sítio para se descobrir. Alguns fonte.jsx antigos
   trazem esse padrão, por isso trata-se aqui em vez de se editar a fonte. */
let fonte = fs.readFileSync("fonte.jsx", "utf8");

fonte = fonte.replace(
  /^import\s+React\s*,\s*\{([^}]*)\}\s*from\s*["']react["'];?\s*$/m,
  (_, nomes) => `const {${nomes}} = React;`
);
fonte = fonte.replace(/^import\s+React\s+from\s*["']react["'];?\s*$/m, "");
fonte = fonte.replace(/^import\s*\{([^}]*)\}\s*from\s*["']react["'];?\s*$/m,
  (_, nomes) => `const {${nomes}} = React;`);
fonte = fonte.replace(/^export\s+default\s+function\s+App\b/m, "function App");

if (/^\s*import\s/m.test(fonte)) throw new Error("sobrou uma instrução import no fonte.jsx");
if (/^\s*export\s/m.test(fonte)) throw new Error("sobrou uma instrução export no fonte.jsx");

/* Se a fonte não montar a app, monta-se aqui. */
if (!/ReactDOM\.createRoot/.test(fonte)) {
  fonte += '\nReactDOM.createRoot(document.getElementById("raiz")).render(<App />);\n';
}

const { code } = babel.transformSync(fonte, {
  presets: [["@babel/preset-react", { runtime: "classic" }]],
  configFile: false,
  babelrc: false,
});

if (code.includes("</script>")) {
  throw new Error("o código gerado fecharia a etiqueta <script> — verificar cadeias de texto");
}

const react = fs.readFileSync("node_modules/react/umd/react.production.min.js", "utf8");
const reactDom = fs.readFileSync("node_modules/react-dom/umd/react-dom.production.min.js", "utf8");
const css = fs.readFileSync("estilo.css", "utf8");
const icone = "data:image/png;base64," + fs.readFileSync("icone.png").toString("base64");

/* window.storage sobre localStorage, com interface assíncrona */
const armazenamento = `
window.storage = (function () {
  return {
    get: function (k) {
      return new Promise(function (res, rej) {
        try {
          var v = localStorage.getItem(k);
          res(v === null ? null : { key: k, value: v, shared: false });
        } catch (e) { rej(e); }
      });
    },
    set: function (k, v) {
      return new Promise(function (res, rej) {
        try { localStorage.setItem(k, v); res({ key: k, value: v, shared: false }); }
        catch (e) { rej(e); }
      });
    },
    delete: function (k) {
      return new Promise(function (res) { localStorage.removeItem(k); res({ key: k, deleted: true }); });
    },
    list: function (p) {
      return new Promise(function (res) {
        var out = [];
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (!p || k.indexOf(p) === 0) out.push(k);
        }
        res({ keys: out, prefix: p || "", shared: false });
      });
    }
  };
})();`;

/* manifesto de Android, para instalação no ecrã principal */
const manifesto = `
(function () {
  var icone = document.querySelector('link[rel="icon"]').href;
  var m = { name: ${JSON.stringify(f.nome + " — Ricardina Correia")},
    short_name: ${JSON.stringify(f.curto)},
    description: ${JSON.stringify(f.descricao)},
    start_url: ".", display: "standalone",
    background_color: "#F6F7FA", theme_color: "#F6F7FA",
    icons: [{ src: icone, sizes: "512x512", type: "image/png", purpose: "any" },
            { src: icone, sizes: "512x512", type: "image/png", purpose: "maskable" }] };
  var url = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: "application/json" }));
  var el = document.createElement("link"); el.rel = "manifest"; el.href = url;
  document.head.appendChild(el);
})();`;

const html = `<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${f.nome} — Ricardina Correia</title>
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">
<meta name="googlebot" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="description" content="${f.descricao}">
<meta name="author" content="Ricardina Correia">
<meta name="theme-color" content="#F6F7FA">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="${f.curto}">
<link rel="icon" href="${icone}">
<link rel="apple-touch-icon" href="${icone}">
<style>${css}</style>
</head>
<body>
<div id="raiz"></div>
<script>${armazenamento}</script>
<script>${manifesto}</script>
<script>${react}</script>
<script>${reactDom}</script>
<script>${code}</script>
</body>
</html>
`;

fs.writeFileSync("index.html", html);
console.log(`index.html gerado: ${(html.length / 1024).toFixed(0)} KB`);
