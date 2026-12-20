# Caderno de Bordo

Ferramenta de acompanhamento para uma criança e a sua família, entre consultas. **Ferramenta, não instrumento:**
os dados ficam no aparelho da família, ninguém os recolhe e nada é enviado automaticamente.
Um ficheiro HTML autónomo, sem conta e sem pedidos externos.

Endereço: `https://correiaricardina-ui.github.io/ferramentas/caderno-de-bordo/` (com barra final).
**O nome da pasta nunca muda depois de entregue:** os dados das famílias ficam presos ao endereço.

## Como funciona

A app é igual para todas as crianças. Pode começar-se na consulta, sem pacote (decisões 23 a 27). O que muda de caso para caso vai num **pacote** (`.json`) que a
Ricardina prepara e valida:

| Ficheiro | Quem o gera | O que faz ao abrir |
|---|---|---|
| Pacote | a Ricardina | **Junta** à app o que é novo. Nunca apaga o que a criança fez. |
| Cópia de segurança | a própria app | Repõe tudo (mudança de aparelho). |

O formato do pacote está em `pacote-v1.md`. **É provisório** até ser comparado com a Especificação v0.1.

Dentro da app, a criança vê: **Início** (o guia e a mensagem da sessão), **Missão** (escolhe uma de 2 ou 3
opções, vê um passo de cada vez), **Diário** (desenha) e **Insígnias**. Há uma **PAUSA** sempre visível.
A família tem a sua vista: o que se fez nas sessões, a missão atual, as notas da semana (se ligadas),
o Resumo e a cópia de segurança.

## Fundamento

**Mecanismo emprestado:** tarefas pequenas entre sessões, escolhidas pela própria criança entre
poucas opções, com reforço positivo da tentativa e do resultado, e com a família a acompanhar. É uma
prática corrente na intervenção cognitivo-comportamental com crianças, e o formato de aventura serve
para a criança a viver como jogo e não como monitorização.

**O que a evidência sustenta:** apoio geral para tarefas entre sessões como parte da intervenção, e
para o reforço positivo. **O que não sustenta:** não há evidência sobre esta app em concreto. A app
**nunca afirma que é eficaz nem que está validada.** Não se citam estudos que não tenham sido verificados.

## Decisões que não devem ser revertidas

1. **A PAUSA nunca é contada nem registada.** Se a criança perceber que é contada, deixa de a usar à vontade. Contá-la seria também medir a criança dentro de uma ferramenta.
2. **A insígnia só sobe.** É a mesma figura nos dois estados: contornada quando a criança diz «Tentei», cheia quando diz «Consegui» e a família confirma com «Fizemos juntos». A família nunca a retira, e o botão não se chama «Aprovar», para a confirmação não ser um juízo.
3. **A criança não escreve.** Toca, escolhe e desenha. Há resistência à escrita em alguns casos, e exigir escrita estragava o jogo.
4. **Um aparelho, uma criança.** O primeiro pacote fixa um identificador; um pacote com outro identificador é recusado, e é assim que se evita misturar casos (houve um risco real de dois casos com o mesmo nome próprio).
5. **O pacote junta, nunca substitui** o que a criança fez. Uma missão nova só entra se tiver outro identificador.
6. **Faixa «Rascunho»** em todos os ecrãs enquanto o pacote não for passado a `validado`, para um rascunho não chegar à família sem ninguém dar por isso.
7. **O Resumo** é texto que a família lê e pode alterar antes de o partilhar. Tem sempre denominador e nunca percentagem, nunca menciona objetivos de intervenção e diz o que as contagens medem (o uso do caderno, não a criança). Nada sai sem uma ação da família.
8. **Sem rótulos clínicos, sem números de avaliação e sem objetivos de intervenção** no pacote nem no ecrã.
9. **A vista da família lê-se sem a criança por perto.** O texto de «O que fizemos» tem de ser descritivo e positivo.
10. **Notas da semana desligadas por omissão**, com uma só pergunta livre. Episódios, sono e apetite já têm instrumentos próprios e não se perguntam outra vez aqui.
11. **O código do caso contém dados identificativos** (iniciais e data de nascimento), por decisão da autora. Aparece no rodapé e no topo do Resumo, e **nunca** no endereço, na pasta nem no nome da app. O pacote e o Resumo só se enviam por canais que já se usam com a família.
12. **O ícone leva o logótipo da autora na capa do caderno**, uma exceção, por decisão da autora, à regra de nunca usar o logótipo como ícone.
13. **Um guia por ambiente.** A v1.0 traz os seis: floresta (raposa), mar (tartaruga), montanha (urso), quinta (coelho), espaço (astronauta) e reino encantado (cavaleiro).

## Fronteira com a avaliação

O que a app guarda descreve **o uso do caderno** (passos marcados, «Tentei», «Consegui», desenhos). Não há
pontuações, escalas, autorrelato interpretado nem comparação com normas, e a PAUSA não se conta. A app não
produz leitura de progresso em objetivos terapêuticos. Quem lê o Resumo é que o integra, em consulta.

## Limitações conhecidas

- **Só seis ambientes: floresta (raposa), mar (tartaruga), montanha (urso), quinta (coelho), espaço (astronauta) e reino encantado (cavaleiro).** Um pacote que peça outro ambiente ou o módulo do termómetro é recusado com a mensagem para atualizar a app. Os guias e os fundos são ilustrações da autoria da Ricardina, geradas noutra ferramenta e embebidas no ficheiro (neutro, contente, a descansar). As outras três expressões de cada guia (para o termómetro) estão feitas mas ainda não entram na app.
- **Os dados dependem do navegador.** No iPhone, fora do ecrã principal, o Safari pode apagar os dados de um site pouco usado. **Juntar ao ecrã principal é o que os protege**, e a cópia de segurança é a segunda proteção.
- **«Ouvir» usa a voz do aparelho**, e a qualidade varia. Alguns aparelhos usam vozes que precisam de rede, o que a app não controla.
- **A vista criança e a vista família não têm fechadura.** Quem pega no telemóvel vê tudo. O que protege a criança é a opção «Quero mostrar na consulta», que decide o que conta no Resumo.
- **Não há sincronização** entre aparelhos. Irmãos no mesmo telemóvel não podem ter dois cadernos.
- **A opção `escrita` do pacote é aceite mas a v1.0 nunca pede escrita à criança.**
- **Testada com um só caso**, e ainda não em iPhone nem Android reais. O arranque (v1.1) foi testado em Chrome a 360 px e numa DOM simulada.
- **O formato do pacote é provisório.**
- O desenho livre pede dedo ou rato; o tamanho do diário é limitado a 60 desenhos.

## Ficheiros

`index.html` (compilado, autónomo) · `fonte.jsx` · `README.md` · `CHANGELOG.md` · `pacote-v1.md`.
Compilação: `npx tailwindcss -i entrada.css -o estilo.css --minify` e depois `node compilar.js`.

## Decisão da autora: o cavaleiro e o astronauta mostram o rosto

O cavaleiro do reino encantado e o astronauta do espaço são crianças de rosto visível (cabelo castanho, pele clara), em aguarela, ao contrário dos outros guias. Foi escolha da Ricardina, por os achar mais afetuosos, e **é uma exceção** à regra de os guias não mostrarem rosto nem pele. Consequência: uma criança que não se reveja neste rosto pode não aderir ao guia; nesse caso, prescrever outro ambiente (floresta, mar, montanha e quinta têm animais). Se um dia for trocado por uma versão de visor fechado, basta substituir as imagens no topo de `fonte.jsx`.

## Decisões da autora: consultas, sugestões e Correio

14. **As consultas descrevem o que foi trabalhado, não um sumário.** Cada consulta pode trazer três campos curtos: o que trabalhámos (linguagem para pais), o que observámos (comportamentos, nunca rótulos) e o que levamos para casa. O campo antigo `oQueFizemos` continua a funcionar como alternativa.
15. **As sugestões para os pais são cartões da psicóloga, e só aparecem depois de marcados como validados.** Cada cartão tem o porquê, o que podem fazer, o que convém evitar e, se fizer sentido, uma atividade. O fundamento clínico é que as orientações escritas aos pais seguem a sessão parental, não a antecedem. Máximo de 8 cartões por pacote.
16. **O Correio é uma página à parte, para uso entre consultas, nunca diário.** Tem um balanço geral do tempo desde a última consulta, uma lista curta de situações que a psicóloga escolhe para aquela criança, e uma entrada própria para episódios (em casa, na escola ou noutro sítio).
    - Vem desligado por omissão, e a decisão de o ligar é da psicóloga em cada pacote.
    - Sem lembretes, sem contadores e sem pontuações.
    - A lista tem no máximo 8 itens de 140 caracteres: um registo que pode alimentar a auto-observação excessiva não deve crescer sem limite.
    - Não assinalar nada é uma resposta válida.
17. **Só segue para a psicóloga o que a família marcar «Incluir no Resumo».** Nada vem marcado de origem, e o Resumo continua a ser lido, editado e enviado pela família. As contagens levam sempre denominador («1 de 3»).
18. **O Correio mostra só o período atual; o resto passa para o Histórico.** «Fechar este período» arruma o balanço, as situações assinaladas e os episódios num registo fechado, só de leitura, com as datas. As situações assinaladas guardam o texto que valia nessa altura: mudar a lista no pacote não reescreve o passado.
19. **A psicóloga só recebe o que a família enviar.** O Resumo leva o período atual e os períodos fechados que ainda não foram incluídos. Depois de a família copiar o texto ou abrir o email, esses registos ficam assinalados «incluído no Resumo de dd/mm» e não voltam nos Resumos seguintes, a não ser que a família os inclua de novo. A app não sabe se o email foi mesmo enviado: a marca diz que foi incluído, não que foi recebido.
20. **Nas consultas, a última aparece em evidência e as anteriores ficam recolhidas** em «Consultas anteriores».
21. **Os passos aparecem um de cada vez.** O ecrã mostra o passo atual, os já feitos ficam com ✓ e os seguintes não se veem. A ficha do caso aponta uma compreensão de instruções muito baixa, e uma lista de três passos de uma vez excede o que a criança consegue reter. Uma criança pode desmarcar um passo, porque o toque acidental é possível. O que o progresso nunca faz é descer na insígnia.
22. **Uma opção pode ser «repetir N vezes» (2 a 7).** A criança toca «Fiz mais uma vez» e as bolinhas enchem-se, sem contador de falhas e sem prazo na app: o «durante a semana» combina-se na consulta, não se mede aqui. O toque não se desfaz: se for acidental, a família fala com a psicóloga, e é por isso que o Resumo diz «vezes marcadas», nunca «vezes feitas». A app conta o uso, não o desempenho: não regista pontuação, tempo nem acertos de nenhum jogo. Um jogo que meça desempenho passa a ser instrumento e não se constrói aqui.

## Decisões da autora: arranque na consulta (v1.1)

23. **O caderno pode começar sem pacote, na consulta.** O primeiro ecrã tem «Começar agora, com a psicóloga»: a criança escolhe o ambiente (o guia vem com ele, um por ambiente), diz o nome e começa. O caderno não tem identificador até abrir o primeiro pacote, e **adota o desse pacote**; a partir daí aplica-se a regra «um aparelho, uma criança» (decisão 4). Um pacote aberto antes continua a funcionar como na v1.0.
24. **O ambiente e o guia que a criança escolheu prevalecem sobre os do pacote.** Escolher o seu guia é da criança e é feito com a psicóloga presente; um pacote posterior não o troca em silêncio. Quando o pacote traz outro, a app avisa que a escolha da criança se mantém. O Resumo diz o que a criança escolheu.
25. **A primeira missão é uma missão de arranque, feita pela criança com a família, sem nada a registar.** Serve para a criança se familiarizar com o guia e com a app, e a ensinar alguém a usá-la reforça o sentimento de competência. As três opções (desenhar o guia; ensinar alguém a usar o caderno; missão de explorador) são ações reais fora do ecrã, o mesmo texto serve os seis guias, e a insígnia é «Primeiro passo». Aparece enquanto não houver missão do pacote; quando chega a primeira missão do pacote, a de arranque passa para o histórico, com a insígnia e o progresso conservados.
26. **A missão de arranque não conta como missão da psicóloga.** No Resumo vem à parte («Missão de arranque… não entra nas contagens acima»), para as contagens de missões propostas, escolhidas e conseguidas continuarem a medir só o que a psicóloga propôs.
27. **O Caderno não recolhe respostas da criança**, nem por texto, nem por cartões, nem por áudio. O que a criança gostava de melhorar fala-se em consulta e regista-se na Gestão; chega ao Caderno como missões do pacote. Foi considerada e rejeitada, por decisão da autora, uma «conversa com o guia» que recolhia respostas da criança: não se pode garantir a resposta nem a recolha, e afastava o Caderno da regulação emocional, da gestão de comportamento e do que se combina em consulta. **Nenhuma das apps grava áudio.**
