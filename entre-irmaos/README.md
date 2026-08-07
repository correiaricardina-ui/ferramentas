# Entre Irmãos

**Autoria:** Ricardina Correia — Psicologia Pediátrica
**Versão:** 2.0 · agosto de 2026
**Aplicação:** `index.html` · **Fonte:** `fonte.jsx`

Ferramenta de relação entre irmãos, para usar em casa. Tem dois canais separados: um baralho de
cartas cooperativas para o tempo bom, e um protocolo de mediação para o momento da disputa.
Idades 5–15.

---

## O que faz

**Juntos** — a entrada da app. Uma carta de cada vez, tirada à sorte de um baralho de vinte e duas
cartas cooperativas; um botão de um toque para registar um momento bom; um mosaico partilhado que
enche com as duas coisas; as regras da casa à mão.

**Agora** — protocolo de mediação em sete passos: quem esteve envolvido; parar dois minutos; contar
à vez com o mesmo tempo para cada um; **adivinhar o que o outro queria**; dizer o que se sentiu e o
que se queria mesmo; propor ideias; combinar solução, reparação e responder a duas perguntas de
registo. Cada passo traz uma linha para quem conduz.

**Registo** — contagens com denominador, soluções que mais se repetiram, motivos, alturas do dia,
histórico das cartas e dos episódios, e **Resumo** em texto para partilha voluntária.

**Casa** — quem vive na casa, idades opcionais, o par que recebe a maior parte das cartas, o
baralho editável, regras, motivos e cópia de segurança.

## Fundamento

O mecanismo emprestado é duplo.

**Do lado do conflito, mediação parental.** O protocolo segue a estrutura de treino de pais em
mediação de Smith & Ross: o adulto estrutura o processo e não decide o conteúdo; cada criança conta
à vez; cada uma diz o que acha que a outra queria antes de dizer o que queria. O que a evidência
sustenta é que este treino aumenta a negociação e a compreensão do objetivo do outro. **O que não
sustenta é que a app produza esse efeito** — nos estudos havia treino ao vivo, não um ecrã.

**Do lado positivo, envolvimento e competências fraternas.** A literatura de Kramer mostra que calor
e conflito são dimensões relativamente independentes: baixar o conflito não produz uma boa relação,
e os programas que só treinam gestão de conflito têm efeitos mais fracos do que os que também
ensinam a estar bem juntos. O baralho é uma tentativa de trazer isso para casa.

**A app nunca afirma que é eficaz nem que está validada.** Nada aqui foi testado.

## Decisões que não se revertem

- **Os dois canais estão separados.** Nada do que se registe em Agora muda o que a app faz em
  Juntos. Se um conflito valesse peças, haveria razão para o encenar; se custasse peças, haveria
  razão para o esconder. A ligação está cortada de propósito.
- **Não há pontos nem placar por criança.** As peças do mosaico são da casa. Pontuação individual
  reproduz dentro da app a comparação entre irmãos que se está a tentar desmontar.
- **Nada se retira depois de ganho.** Nenhum caminho da app tira peças. Se tirasse, a app passava a
  poder ser usada como ameaça no dia mau.
- **A carta sai à sorte e não se escolhe.** Uma carta escolhida pelo adulto é um pedido do adulto, e
  passa a haver o que negociar. *Trocar de carta* e *Hoje não* não custam nada.
- **Sem percentagens.** As contagens da app dizem respeito ao que a família registou, não ao que
  aconteceu. Uma percentagem sobre esse denominador oscila com a adesão e não com o comportamento.
  Todas as contagens saem com denominador explícito.
- **Tempo igual para cada um a contar.** É a regra que mais muda a dinâmica.
- **A reparação é separada da solução.** Resolver o problema e compor a relação são coisas
  diferentes, e a segunda é a que se está a ensinar.
- **O palpite vem antes da resposta.** Se viesse depois, já se ouviu o que o outro queria e o
  exercício não é nada.
- **As linhas para quem conduz dizem a jogada, não apontam a quem falha nela.** Infinitivo
  impessoal, e a etiqueta é «Para quem conduz» — quem está em casa às sete da tarde tanto pode ser
  a mãe como uma avó.
- **O par que recebe a maior parte das cartas não tem nome no ecrã.** Rotular a relação é rotular as
  crianças.
- **O par indica-se à mão, e não se deriva dos episódios.** A app sabe qual é o par que mais aparece
  no registo e não o usa: derivá-lo voltaria a ligar os dois canais.

## Dose, com três ou mais irmãos

Com dois irmãos não há nada a decidir. Com três ou mais, pode indicar-se em Casa o par que está a
ser trabalhado: **duas em cada três cartas saem a esse par**, e a terceira alterna pelos outros
pares e pelas cartas de casa toda.

A razão de não serem três em três: o par em crise é o que menos tolera proximidade forçada, e cada
carta falhada confirma às duas crianças que não conseguem estar juntas. A razão de não ser
igualitário: se a ferramenta foi prescrita por causa daquelas duas, distribuir por todos dilui a
dose onde ela é precisa.

O Resumo separa a dose entregue ao par indicado da dose entregue aos outros. **Se o par indicado
recusa quase tudo e os outros cumprem, isso é informação clínica** — e a app não empurra com mais
força quando há recusa.

## Idades

O campo é opcional. Sem idades preenchidas, saem todas as cartas. Com idades, o baralho exclui as
cartas desajustadas à diferença de idades do par — um irmão de catorze anos acha *O bilhete
escondido* infantilizante, e a recusa dele custa a carta ao mais novo.

## Fronteira com a avaliação

O registo por episódio — quem, quando, motivo, desfecho — aproxima-se de um ABC. Fica do lado das
**ferramentas**: os dados são da família, a partilha é voluntária pelo Resumo, e por isso chegam
necessariamente incompletos. Não devem ser lidos como medida de frequência real. O Resumo leva
sempre a linha que o diz.

A app **não rastreia agressão entre irmãos** e não o deve fazer: seria instrumento. O que tem é uma
frase discreta no primeiro passo do protocolo, a dizer que estes passos servem discussões entre
pessoas com poder parecido, e que quando há medo ou é sempre na mesma direção o assunto é para
falar na consulta.

## Dados

Armazenamento local do aparelho, na chave `entre-irmaos:v1`. **A chave não mudou na versão 2.0** —
as famílias que já usavam a app abrem-na com o histórico intacto e com o baralho acrescentado. Sem
contas, sem servidor, sem recolha. Ficheiro autónomo, não indexável.

## Como gerar o `index.html`

```bash
npm i -D tailwindcss@3 @babel/core @babel/preset-react react@18 react-dom@18 jsdom
npx tailwindcss -i entrada.css -o estilo.css --minify
node compilar.js
```

`compilar.js` foi acrescentado nesta versão para retirar do `fonte.jsx` a linha `import` e o
`export default`, substituir `MARCA_TOKEN` pelo logótipo e acrescentar a montagem do React — o
script genérico da skill não fazia nenhuma destas três coisas, e o `index.html` gerado sem elas não
abre.

## Ficheiros da pasta

| Ficheiro | O que é |
|---|---|
| `index.html` | A aplicação, autónoma |
| `fonte.jsx` | O código legível de onde o HTML é gerado |
| `README.md` | Este documento — notas técnicas e clínicas |
| `CHANGELOG.md` | Registo de versões |
| `Entre-Irmaos-para-os-pais.docx` | Ficha a entregar às famílias em consulta, em Word |

**A ficha em Word foi refeita na versão 2.0** e cobre a app inteira: as duas partes, os sete
passos com os tempos reais, o baralho e o mosaico, a regra dos três ou mais irmãos, o Resumo sem
percentagens e uma pergunta frequente para quem já tinha a versão anterior. Cinco páginas.
Gera-se com `node ficha.js`, depois de `python3 gerar-qr.py <endereço>`.

**A ficha traz o endereço impresso e em código QR.** O QR aponta para
`https://correiaricardina-ui.github.io/ferramentas/entre-irmaos/` — se o endereço mudar, o QR tem
de ser gerado outra vez. O endereço não deve mudar.

## Ícone da app

Inalterado na versão 2.0. Duas figuras de alturas diferentes, lado a lado, em magenta `#E24B78` e
turquesa `#12A594`, sobre quadrado branco com cantos a 22% da largura.

**As duas etiquetas de ícone têm de ser PNG.** O `apple-touch-icon` porque o iPhone não aceita SVG.
O `rel="icon"` porque o manifesto de Android, gerado no fim do `index.html`, lê essa etiqueta e
declara-a como PNG de 512×512.

### Sistema de ícones entre ferramentas

O que distingue as apps no ecrã principal é a **silhueta**, e só depois a cor. A família das
silhuetas circulares fica reservada ao Pontos em Família. Cada ferramenta nova usa **uma silhueta
não circular** e **uma só cor**.

| Ferramenta | Silhueta | Cor |
|---|---|---|
| Pontos em Família | anel de quatro arcos | as quatro acentuações |
| Entre Irmãos | duas figuras lado a lado | magenta `#E24B78` + turquesa `#12A594` |
| Agenda escolar e mochila | mochila | roxo `#7B5BD6` |
| Rotina da manhã e da noite | sol e lua | laranja `#D97008` |
| Vamos conversar sobre…? | balão de fala | azul `#2E6FB7` |
| Escada da coragem | degraus | verde `#4D8B31` |
