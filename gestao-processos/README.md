# Gestão de processos

Ferramenta de uso pessoal e profissional. Ficheiro HTML autónomo, sem dependências externas, sem servidor, sem contas e sem envio automático. Os dados ficam no armazenamento local do aparelho.

## Ficheiros

- `index.html`: aplicação compilada.
- `fonte.jsx`: código legível (React/JSX).

## Compilação

Babel com preset-react em modo clássico (`runtime: "classic"`), Tailwind CLI limitado às classes usadas, React e ReactDOM (UMD de produção) embebidos. O resultado não pode conter `import` nem `export`.

## Armazenamento

Chave `gp:v1` (dados) em `localStorage`, através de `window.storage`. Não há código de acesso (retirado na v1.8). A chave antiga `gp:codigo`, se existir, é apagada ao abrir. Cópia de segurança: exportar e restaurar.

## Notas técnicas

- O nome da pasta é o endereço e não muda.
- Não indexável: etiquetas `noindex, nofollow` e `robots.txt` na raiz do repositório.
