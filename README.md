# Ferramentas

Ferramentas digitais de apoio ao acompanhamento clínico, criadas por
**Ricardina Correia — Psicologia Pediátrica**.

Cada ferramenta é um ficheiro HTML autónomo, sem dependências externas, que abre em qualquer
telemóvel ou computador. Os dados ficam no aparelho da família: não há contas, servidor nem recolha.
São entregues caso a caso em consulta, não estão indexadas e não se destinam a distribuição pública.

## Disponíveis

| Ferramenta | Versão | Idades | Para quê |
|---|---|---|---|
| [Pontos em Família](pontos-em-familia/) | 1.8 | 5–14 | Placar de tarefas, metas e prémios |
| [Entre Irmãos](entre-irmaos/) | 1.0 | 5–15 | Protocolo de resolução de conflitos, com registo |

## Estrutura

Uma pasta por ferramenta, com:

- `index.html` — a aplicação, pronta a abrir
- `fonte.jsx` — o código legível, a partir do qual o HTML é gerado
- `README.md` — o que faz, decisões de desenho, limitações
- `CHANGELOG.md` — registo de versões, quando aplicável

Nunca se edita o `index.html` à mão: altera-se a fonte e gera-se de novo.

## Convenções

Assinatura no cabeçalho e no rodapé · ícone próprio por ferramenta, no mesmo sistema visual ·
botão **Resumo** no fim, para partilha voluntária pelos pais · armazenamento local ·
`noindex` e `robots.txt` · português europeu · comportamentos descritos, nunca pessoas rotuladas.

## A não fazer

Mudar o nome do repositório ou das pastas depois de entregar: o endereço muda com eles e as famílias
perdem os dados guardados.
