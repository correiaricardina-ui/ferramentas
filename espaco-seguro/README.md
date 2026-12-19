# O meu espaço seguro

Cartão de segurança para uma jovem em acompanhamento, com dois planos de ação (em casa e na escola) e um registo opcional do que aconteceu. Ferramenta clínica de Ricardina Correia, Psicologia Pediátrica, prescrita caso a caso em consulta.

**Endereço:** `https://correiaricardina-ui.github.io/ferramentas/espaco-seguro/` (com a barra final). O nome da pasta é o endereço e **nunca muda** depois de entregue: os dados ficam presos ao endereço.

## O que faz

- **Preciso de ajuda:** a jovem escolhe onde está (casa ou escola) e segue os passos do plano, um de cada vez. O aviso de emergência e o botão 112 estão sempre visíveis.
- **O meu registo:** quando está em segurança, pode recordar o que aconteceu, escolher o que quer partilhar, ler o resumo e, se quiser, copiá-lo ou abri-lo no WhatsApp.
- **Editar o meu plano:** passos, sinais de aviso, nome do contacto e mensagem pronta são editáveis. Passos e sinais podem ser postos em pausa em vez de apagados.
- **Cópia de segurança:** exportar e restaurar, para salvaguarda ou mudança de telemóvel.

## Fundamento

**Mecanismo:** plano de segurança estruturado (identificar sinais de aviso, estratégias de autorregulação, pessoas e locais de apoio) combinado com técnicas de focagem sensorial (5–4–3) como estratégia de coping.
**O que a evidência sustenta:** planos de segurança escritos com o clínico são uma componente reconhecida da intervenção em risco de autolesão, e ter os passos à mão no momento reduz a carga de decisão numa altura de ativação emocional.
**O que a evidência não sustenta:** esta app não é tratamento, não avalia risco e não substitui o acompanhamento, o adulto de confiança nem o 112. Não se afirma que reduz autolesão; o que se empresta é o mecanismo, não um resultado validado.

## Decisões que não devem ser revertidas

1. **O plano de emergência nunca depende de a app funcionar.** O aviso e o 112 vivem no ecrã inicial, sem cliques prévios e sem condições. O WhatsApp nunca é apresentado como contacto de emergência.
2. **Sem ecrã de abertura.** A assinatura (logótipo e nome) está no cabeçalho desde o primeiro ecrã. Um ecrã de abertura atrasaria o acesso a quem precisa do cartão naquele momento.
3. **Só sai o que a jovem marca.** No registo há uma lista «O que quero partilhar?». O que escreveu com as suas palavras (contexto e o que ajudou) vem desligado por omissão. O texto livre é dela.
4. **Os episódios só ficam no aparelho se ela o pedir.** «Guardar neste dispositivo» vem desligado, porque um registo de episódios é o tipo de registo que pode alimentar auto-observação excessiva e pode ser lido por outra pessoa num aparelho partilhado.
5. **Cada registo guarda o que valia na altura.** Mudar o plano depois (passos, contacto) não reescreve episódios antigos: o resumo de um registo antigo mostra o número de passos e o nome do contacto que existiam nesse dia.
6. **Contagens sempre com denominador, nunca percentagem.** «1 de 3 passos». O resumo diz que os passos assinalados mostram o que a jovem usou, não o que devia ter feito. Não há contadores de falhas nem sequências.
7. **O progresso do cartão não penaliza.** Não há perda nem pontuação; a barra mostra só passos feitos nesta ocasião.
8. **Nada é enviado automaticamente, e a app não conhece o contacto.** O WhatsApp abre sem número: é a jovem a escolher a pessoa e a confirmar o envio, depois de ler o resumo. Só se guarda o *nome* do contacto, para a saudação.
9. **Pausa em vez de apagar** nos passos e nos sinais de aviso.
10. **O plano de partida é editável e o código não leva o nome da jovem.** O ponto de partida (música, irmã, pais, nome da psicóloga) é o do primeiro caso, mas o código público não contém o nome dela e a pasta tem nome neutro. Os passos adaptam-se em consulta sem recompilar.
11. **Sem IA** a julgar ou interpretar registos.

## Fronteira com a avaliação

Os episódios não são medida de risco nem de frequência: dependem de a jovem os registar, e só se partilham se ela decidir. O resumo é um apoio à conversa em consulta e não substitui a avaliação clínica. Se for preciso um registo fiável e completo de episódios, isso é um instrumento e vive noutro repositório.

## Limitações conhecidas

- Os dados vivem no `localStorage` do aparelho. Limpar os dados do navegador apaga o plano editado e os episódios; a cópia de segurança serve para isso.
- Um telemóvel gere; não há sincronização entre aparelhos.
- O WhatsApp tem de estar instalado (ou aberto no navegador). Sem ele, o resumo pode ser copiado.
- Os desencadeantes do registo («Critiquei-me», «Senti-me criticada», «Outro») são fixos e estão escritos no feminino, para este caso. Mudar exige alterar `fonte.jsx` e recompilar.
- Para juntar ao ecrã principal é preciso abrir pelo endereço `https://`, não pelo ficheiro local.
- A app não substitui o plano em papel nem a conversa com o adulto de confiança, que não se resolvem com código.

## Ficheiros

`index.html` (compilado, autónomo, não indexável) · `fonte.jsx` (código legível) · `CHANGELOG.md` · `icone.png` e `icone.py` · `ferramenta.json`, `compilar.js`, `entrada.css`, `tailwind.config.js` (compilação).

Para recompilar: `npx tailwindcss -i entrada.css -o estilo.css --minify` e `node compilar.js` (precisa de `tailwindcss@3`, `@babel/core`, `@babel/preset-react`, `react@18` e `react-dom@18`).
