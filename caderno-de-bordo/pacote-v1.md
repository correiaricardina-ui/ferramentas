# Caderno de Bordo — formato do pacote (v1, provisório)

Provisório até chegar a Especificação v0.1. Parte do ficheiro `dados_v0` e só acrescenta o que faltava
(a estrutura da missão, o código do caso, o identificador e o estado). Tudo em português europeu.

## Dois tipos de ficheiro

| Tipo | Quem o gera | O que faz ao importar |
|---|---|---|
| `pacote` | a Ricardina (a partir da ficha) | **Junta** à app o que é novo. Nunca apaga o que a criança fez. |
| `copia` | a própria app | Repõe tudo (mudança de aparelho). Só entra num aparelho vazio ou com o mesmo identificador. |

## Pacote

```json
{
  "versao": 1,
  "tipo": "pacote",
  "pacote": {
    "id": "aleatório, gerado uma só vez por criança",
    "codigoCaso": "GM-070619",
    "estado": "rascunho",
    "validadoEm": null
  },
  "crianca": {
    "guia": "raposa",
    "tema": "floresta",
    "tratamentoFamilia": "Mãe e Pai",
    "escrita": false,
    "pausaVisivel": true,
    "vistas": { "crianca": true, "familia": true }
  },
  "modulos": { "termometro": false, "orientacaoPais": false, "notasSemana": false },
  "sessoes": [
    { "data": "2026-12-09", "oQueFizemos": "texto para a família", "paraACrianca": "frase curta para a criança" }
  ],
  "missao": {
    "id": "2026-12-21",
    "convite": "frase curta do guia",
    "opcoes": [
      { "id": "a", "titulo": "…", "passos": [ { "id": 1, "texto": "…" } ] },
      { "id": "b", "titulo": "…", "passos": [ { "id": 1, "texto": "…" } ] }
    ],
    "insignia": { "nome": "…", "figura": "estrela" }
  },
  "bonusFamilia": "",
  "orientacaoPais": { "…": "como no ficheiro v0; só aparece com validado: true" },
  "notasSemana": { "emailPsicologa": "…", "pergunta": "Algo a contar antes da próxima sessão?" },
  "avisos": { "naoEUrgencia": true, "textoUrgencia": "…" }
}
```

## Regras que a app aplica

1. **Missão.** 2 ou 3 opções; cada opção tem 1 a 3 passos, mostrados um de cada vez. A criança escolhe uma opção.
2. **Insígnia.** Mesma figura nos dois estados. **Contornada** quando a criança carrega em «Tentei». **Cheia** quando carrega em «Consegui» e a família confirma com «Fizemos juntos». Nunca desce, e a família nunca a retira.
3. **Estado.** Com `estado: "rascunho"` a app mostra uma faixa «Rascunho» em todos os ecrãs. Só a Ricardina a faz desaparecer, passando o estado a `validado`.
4. **Identificador.** O primeiro pacote fixa o `id`. Um pacote com outro `id` é recusado, e a mensagem diz que é de outra criança.
5. **Versão.** Um pacote com animal ou tema que a versão instalada não conhece é recusado com a mensagem «abra o endereço de novo para atualizar».
6. **Junção.** `sessoes` junta-se por data. A `missao` nova só substitui a anterior se o `id` for outro. As insígnias e o que a criança fez ficam intactos.
7. **Código do caso.** Aparece num canto discreto do ecrã e no topo de cada Resumo. Contém dados de identificação: **nunca** no endereço, na pasta nem no nome da app.
8. **Escrita.** Com `escrita: false` a criança só toca, escolhe e desenha. O texto livre fica na vista da família.
9. **PAUSA.** Sempre visível se `pausaVisivel`. O seu uso **não é contado nem registado**.
10. **Resumo.** Texto corrido: missões propostas e tentadas/conseguidas, **sempre com denominador e sem percentagem**, mais o que a criança marcou como partilhável. Nunca menciona objetivos de intervenção.

## Guias e temas

Um guia por ambiente. O ambiente decide o guia, e a app só aceita estes pares:

| Tema | Guia |
|---|---|
| floresta | raposa |
| mar | tartaruga |
| montanha | urso |
| quinta | coelho |
| espaço | astronauta |
| reino encantado | cavaleiro |

A v1.0 traz os seis ambientes (identificadores `floresta`, `mar`, `montanha`, `quinta`, `espaco`, `reino-encantado`). Um pacote com outro ambiente é recusado com a mensagem «abra o endereço de novo para atualizar».

## Campos opcionais acrescentados à v1

- `sessoes[].trabalhamos`, `observamos`, `levamos`: textos curtos; se faltarem, usa-se `oQueFizemos`.
- `orientacaoPais.cartoes[]`: `{ id, titulo, porque, fazer[], evitar[], atividade{titulo, material, duracao, passos[]}, validado }`. Só aparecem os `validado: true`. Máximo 8.
- `modulos.correio: true` liga o Correio. `correio: { intro, pergunta, itens[{ id, texto }] }`: até 8 itens, texto até 140 caracteres. A lista é escolhida pela psicóloga para cada criança.
- `missao.opcoes[].repeticoes`: inteiro de 2 a 7. A criança marca cada vez com «Fiz mais uma vez»; os `passos` (1 a 3) passam a ser instruções de «Como se faz», só de leitura. O Resumo diz «Vezes marcadas: X de N».
