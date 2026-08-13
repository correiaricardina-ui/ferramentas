# Registo de alterações — Agenda escolar e mochila

## 1.1 — 13 de agosto de 2026

- **Ícone novo: é o desenho à mão da autora**, não uma reconstrução. A fotografia é limpa,
  vetorizada com `potrace` e montada no quadrado do sistema — o traço que aparece no telemóvel é o
  traço que saiu da caneta, com as irregularidades todas.
- O caminho vetorial vive em `traco-mochila.txt` (5 KB). O `icone.py` monta o ícone a partir dele,
  e refaz tudo a partir da fotografia com `python3 icone.py --refazer foto.jpeg`.
- Três coisas vindas das provas a 60 píxeis, que valem para qualquer desenho à mão:
  **reduzir a resolução antes de traçar** (a 1500 píxeis o grão do papel produz milhares de
  segmentos invisíveis); **engrossar o traço** (o traço vetorizado tal e qual desaparece quando o
  ícone encolhe); e **ocupar cerca de três quartos do quadrado**.
- Nenhuma alteração ao funcionamento da app. Quem já a tiver no ecrã principal pode ter de a
  remover e voltar a juntar para ver o ícone novo; **os dados não se perdem**, porque estão presos
  ao endereço e não ao ícone.

---

## 1.0 — 6 de agosto de 2026

Primeira versão entregue.

- Ecrã **Hoje** com um único momento por dia, em dois passos: pergunta sobre trabalhos deixados
  pelas aulas de hoje (por reconhecimento, tocando nas disciplinas) e mochila para amanhã, gerada
  do horário.
- Mochila em três blocos: *tem de estar pronto*, *material* e *extras*. Testes aparecem como aviso,
  não como item a arrumar.
- **Horário** semanal editável, com extras recorrentes por dia.
- **Marcar** acessível de qualquer ecrã: trabalho de casa, teste, trabalho de grupo, apresentação.
  Data rápida pela próxima aula da disciplina.
- **Semana** em lista única por data — *já passou*, *esta semana*, *depois* — sem secção fixa de
  dívida. Três saídas para fechar um item, nenhuma delas contada como falha.
- **Módulo de notas** fechado por omissão, aberto por palavra combinada em consulta: previsão
  bloqueada na véspera do teste, com a explicação antes de guardar; nota real perguntada sete dias
  depois; gráfico da distância entre esperado e obtido; notas de final de período.
- **Resumo** em texto corrido, com denominadores explícitos e sem índices. Descrições excluídas
  por omissão.
- **Cópia de segurança**: exportar para ficheiro e restaurar por ficheiro ou por texto colado.
- Ecrã de arranque com aviso de que a app não tem notificações e de que convém juntá-la ao ecrã
  principal do telemóvel.
- **Recompilada com a maquinaria da skill `ferramentas-clinicas`** — `compilar.js` genérico com
  `ferramenta.json`, e `icone.py` a partir do modelo da skill, que gera também a prova a 60 píxeis.
  A app não muda; o que muda é a pasta passar a ser reprodutível a partir da skill.
- **Ficha em Word para o jovem** (`Agenda-escolar-para-ti.docx`): quatro páginas com o endereço
  impresso e em código QR, instalação em iPhone e Android, como se usa dia a dia, o raciocínio por
  trás das opções de desenho, e o Resumo como via de partilha com a psicóloga. **Dirige-se a ele,
  por tu** — a app é dele e não há área de pais.
- **Secção Fundamento** no README: o mecanismo emprestado e os seus limites.
- Manifesto de Android para instalação no ecrã principal; as duas etiquetas de ícone em PNG de 512.
- Ícone próprio, `noindex/nofollow`, sem pedidos externos, `prefers-reduced-motion` respeitado.
