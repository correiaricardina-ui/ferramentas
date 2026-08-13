# Entre Irmãos

**Autoria:** Ricardina Correia — Psicologia Pediátrica
**Versão:** 1.0 · agosto de 2026
**Aplicação:** `index.html` · **Fonte:** `fonte.jsx`

Protocolo de resolução de conflitos entre irmãos, para usar em casa no momento da disputa, com
registo curto de cada episódio. Idades 5–15.

---

## O que faz

**Agora** — protocolo guiado em seis passos: quem esteve envolvido; parar dois minutos; contar à vez
com o mesmo tempo para cada um; dizer o que sentiu e o que queria; propor ideias; combinar uma
solução e uma reparação. Termina com duas perguntas rápidas — motivo e desfecho.

**Regras** — as regras combinadas em sessão, sempre à mão, para mostrar na hora sem discussão sobre
o que estava acordado.

**Registo** — percentagem de conflitos resolvidos sem adulto, motivos mais frequentes, alturas do
dia, histórico dos episódios e **Resumo** em texto para partilha voluntária.

**Casa** — quem vive na casa, regras e motivos editáveis, cópia de segurança.

## Fundamento

**Mecanismo:** treino de resolução de problemas interpessoais, com tomada de vez estruturada e
tempo igual para cada parte. A sequência — parar, cada um contar, nomear o que se sentiu, gerar
ideias antes de escolher, combinar solução e reparação — é a estrutura clássica destes programas,
com o adulto a conduzir primeiro e a retirar-se por graus.

**O que a evidência sustenta:** ensinar às crianças um procedimento explícito de resolução de
conflitos aumenta a resolução autónoma e reduz a escalada, e a separação entre gerar ideias e
escolher uma é parte do procedimento, não um enfeite. A regulação da fala — tempo igual, sem
interrupção — é o que impede a assimetria entre um irmão mais velho ou mais verbal e o outro.

**O que a evidência não sustenta:** nada nesta app está validado como intervenção. O procedimento
ter apoio empírico não diz nada sobre esta implementação em particular, nem sobre a pausa de dois
minutos e o minuto por pessoa, que são valores de partida escolhidos por raciocínio clínico e para
rever com uso real. E a app depende de alguém a abrir no momento da zanga — que é precisamente o
momento em que ninguém se lembra de abrir aplicações. A app nunca afirma que funciona.

## Decisões de desenho

- **Não há pontos nem placar.** Pontuar conflitos transformaria a disputa em moeda e daria incentivo
  perverso a registá-los ou a escondê-los.
- **Tempo igual para cada um a contar.** É a regra que mais muda a dinâmica: o mais velho ou o mais
  verbal deixa de ocupar todo o espaço.
- **A reparação é separada da solução.** Resolver o problema e compor a relação são coisas
  diferentes, e a segunda é a que se está a ensinar.
- **A métrica em destaque é "resolvidos sem adulto".** É o objetivo terapêutico real — não é reduzir
  os conflitos a zero, é aumentar a autonomia na resolução.
- **O registo é curto de propósito.** Três toques no fim. Um formulário longo não se preenche na
  sequência de uma zanga.
- **Serve pais e crianças.** Com os mais novos, o adulto conduz; a partir dos 9 ou 10, os próprios
  podem seguir os passos sozinhos.

## Fronteira com a avaliação

O registo por episódio — quem, quando, motivo, desfecho — aproxima-se de um ABC. Fica do lado das
**ferramentas**: os dados são da família, a partilha é voluntária pelo Resumo, e por isso chegam
necessariamente incompletos. Não devem ser lidos como medida de frequência real.

## Dados

Armazenamento local do aparelho. Sem contas, sem servidor, sem recolha. Ficheiro autónomo, sem
dependências externas, não indexável.

## Como gerar o `index.html`

A partir de `fonte.jsx`, com o mesmo processo da ferramenta Pontos em Família: Babel em modo
clássico, Tailwind CLI limitado às classes usadas, React embebido.

## Ficheiros da pasta

| Ficheiro | O que é |
|---|---|
| `index.html` | A aplicação, autónoma |
| `fonte.jsx` | O código legível de onde o HTML é gerado |
| `README.md` | Este documento — notas técnicas e clínicas |
| `CHANGELOG.md` | Registo de versões |
| `Entre-Irmaos-para-os-pais.docx` | Ficha a entregar às famílias em consulta, em Word |

**A ficha traz o endereço impresso e em código QR.** Uma linha em branco para escrever à mão
perde-se e transcreve-se mal. O QR aponta para
`https://correiaricardina-ui.github.io/ferramentas/entre-irmaos/` — se o endereço mudar, o QR tem
de ser gerado outra vez.

## Ícone da app

**É o desenho à mão da autora**, vetorizado — duas figuras lado a lado, cada uma com um coração,
em magenta `#E24B78` e turquesa `#12A594` sobre quadrado branco com cantos a 22% da largura.

Gera-se com `python3 icone.py`, a partir do caminho guardado em `traco-irmaos.txt`. Para refazer
desde a fotografia: `python3 icone.py --refazer foto.jpeg`.

**As duas figuras estão ligadas pelos braços num traço só**, por isso a cor não se pode atribuir
curva a curva: o desenho é dividido por um corte vertical a meio, que cai no espaço entre as duas
cabeças.

**Nota de vetorização:** corrigir a iluminação — dividir pelo fundo desfocado e aplicar Otsu — em
vez de usar limiar adaptativo, que esvazia áreas cheias e fazia o cabelo da figura da direita sair
em contorno.

**As duas etiquetas de ícone têm de ser PNG.** O `apple-touch-icon` porque o iPhone não aceita SVG
— mostraria uma miniatura cinzenta da página em vez do ícone. O `rel="icon"` porque o manifesto de
Android, gerado no fim do `index.html`, lê essa etiqueta e declara-a como PNG de 512×512; um SVG ali
tornaria o manifesto inválido.

### Sistema de ícones entre ferramentas

O que distingue as apps no ecrã principal é a **silhueta**, e só depois a cor. A família das
silhuetas circulares fica reservada ao Pontos em Família, que é a ferramenta principal e a única
policromática. Cada ferramenta nova usa **uma silhueta não circular** e **uma só cor**.

| Ferramenta | Silhueta | Cor |
|---|---|---|
| Pontos em Família | anel de quatro arcos | as quatro acentuações |
| Entre Irmãos | duas figuras com corações | magenta `#E24B78` + turquesa `#12A594` |
| Agenda escolar e mochila | mochila | roxo `#7B5BD6` |
| Rotina da manhã e da noite | sol e lua | laranja `#D97008` |
| Vamos conversar sobre…? | balão de fala | azul `#2E6FB7` |
| Escada da coragem | degraus | verde `#4D8B31` |
