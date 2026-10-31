/* ===========================================================================
   OS TRABALHOS DE CASA SEM GUERRA — versão 1.4
   Ricardina Correia · Psicologia Pediátrica

   Pensada para os 6 aos 12 anos (a idade aceita dos 5 aos 14). Vive no telemóvel
   do adulto; quem toca é a criança.

   O alvo não é o desempenho: é ARRANCAR e é TER FIM. O conflito dos trabalhos
   de casa tem quase sempre a mesma estrutura — a criança adia começar, o adulto
   insiste e escala, e depois a tarefa expande-se até ocupar a noite toda. Ao fim
   de meses a mesa ficou associada a zanga e a criança evita-a antes de abrir o
   caderno.

   A app não faz os trabalhos todos: faz só a parte difícil, a que se adia.
   =========================================================================== */

const { useState, useEffect, useRef, useMemo } = React;

const VERSAO = "1.4";
const CHAVE = "trabalhos-de-casa:v1";

/* --------------------------------------------------------------------------
   ASSINATURA — o logótipo é um marcador de posição
   -------------------------------------------------------------------------- */
const LOGOTIPO = (
  <svg viewBox="0 0 40 40" className="h-5 w-5 shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M20 11 v9 h7" fill="none" stroke="currentColor" strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
/* --------------------------------------------------------------------------
   O DESENHO — é um desenho à mão, vetorizado, e não uma reconstrução

   Uma casa com um coração no telhado e um livro aberto lá dentro, com o
   «a/b/c/d» por cima. É o mesmo desenho do ícone da app: quem a junta ao ecrã
   principal encontra-o outra vez ao abrir, e é assim que uma criança de 6 anos
   sabe que carregou na coisa certa. Substituiu a ampulheta da versão 1.0.

   O caminho é gerado por `icone.py` e está em `traco-casa.txt`. Não se edita
   à mão: as irregularidades todas são do traço original e é isso que o faz
   parecer um desenho e não um símbolo.
   -------------------------------------------------------------------------- */
const CAMINHO_CASA = "M31.8 89.8C31.1 89.7 29.3 89.7 28.0 89.7C25.0 89.8 24.9 89.7 25.1 88.7C25.1 88.1 25.1 87.9 24.9 87.5C24.6 87.1 24.6 86.6 24.8 81.5C24.8 78.4 24.9 74.2 24.8 72.0C24.7 67.3 24.8 62.8 24.9 58.8C24.9 57.1 25.0 53.4 25.1 50.6L25.2 45.4L23.8 45.3C23.0 45.2 22.2 45.0 21.9 44.9C21.5 44.6 21.4 44.5 21.4 43.7L21.3 42.8L22.9 41.1C26.3 37.6 29.7 33.5 29.7 33.0C29.7 32.9 30.0 32.4 30.5 31.8C31.0 31.1 31.3 30.6 31.3 30.5C31.3 30.4 31.7 30.0 32.0 29.6C32.4 29.2 33.0 28.6 33.3 28.2C33.7 27.8 34.5 26.7 35.3 25.8C37.1 23.6 37.4 23.1 38.6 21.5C39.7 20.0 42.1 17.0 43.1 16.1C43.4 15.8 43.7 15.4 43.7 15.3C43.7 15.2 43.8 15.1 44.0 15.0C44.4 14.8 47.7 11.0 47.8 10.7C47.9 10.1 48.2 10.0 50.0 10.0C51.7 10.0 51.7 10.0 52.2 10.5C52.4 10.8 52.8 11.4 53.1 11.9C54.5 14.7 56.4 17.4 58.8 19.8C59.4 20.4 60.0 21.2 60.3 21.6C60.6 22.0 61.3 22.8 61.9 23.5C62.6 24.2 63.8 25.6 64.6 26.6C65.4 27.6 66.9 29.4 68.0 30.6C70.2 33.2 71.3 34.5 72.4 35.8C74.6 38.4 75.8 39.7 77.0 40.7C77.7 41.4 78.3 42.0 78.5 42.2C78.6 42.4 78.7 43.1 78.7 43.7C78.7 44.7 78.6 44.8 78.2 45.0C78.0 45.1 77.3 45.2 76.6 45.2L75.4 45.2L75.3 46.5C75.2 47.3 75.1 48.7 75.0 49.8C74.8 52.6 74.6 57.2 74.6 63.2C74.6 66.5 74.5 69.5 74.3 70.6C74.1 72.6 74.2 77.4 74.5 84.7C74.7 88.6 74.6 88.9 73.9 89.6L73.6 90.0L53.4 90.0C42.3 89.9 32.6 89.9 31.8 89.8ZM65.8 87.5L71.3 87.5L71.4 87.1C71.6 86.5 71.5 83.9 71.3 78.3C71.1 74.2 71.1 72.7 71.3 70.8C71.4 69.4 71.6 64.8 71.6 59.8C71.6 53.8 71.7 50.5 71.9 49.2C72.0 48.1 72.1 46.8 72.1 46.3L72.1 45.3L70.7 45.4C69.4 45.5 69.2 45.4 68.7 45.2C67.8 44.6 67.6 43.7 68.3 43.0C68.7 42.6 68.9 42.5 71.3 42.3L73.8 42.1L73.3 41.7C73.1 41.5 72.4 40.8 71.9 40.1C71.4 39.5 70.9 38.7 70.6 38.5C70.4 38.3 69.9 37.7 69.6 37.2C69.2 36.8 68.1 35.5 67.1 34.3C66.0 33.2 64.2 30.9 62.9 29.3C60.8 26.7 59.4 25.1 55.6 20.9C54.9 20.2 54.0 19.2 53.6 18.7C52.2 16.8 51.2 15.5 51.2 15.4C51.2 15.4 50.9 14.9 50.5 14.5C50.1 14.0 49.8 13.5 49.8 13.3C49.8 12.8 43.7 19.7 41.3 22.9C40.7 23.7 39.5 25.3 38.5 26.5C37.6 27.7 36.5 29.1 36.2 29.6C35.8 30.2 35.1 31.2 34.6 31.9C32.8 34.4 31.2 36.7 30.4 37.6C30.1 38.1 29.3 39.0 28.8 39.7C28.3 40.3 27.7 41.2 27.4 41.5C27.0 41.9 26.9 42.2 27.0 42.2C27.4 42.2 29.2 42.1 30.3 42.1C31.4 42.0 31.9 42.2 32.6 43.2C33.1 43.9 33.1 44.3 32.5 44.9C32.1 45.3 31.9 45.4 31.4 45.3C31.0 45.2 30.1 45.2 29.4 45.3L28.1 45.4L28.2 46.9C28.2 47.7 28.3 48.5 28.2 48.5C28.0 48.9 27.7 64.2 27.7 72.7C27.7 76.6 27.6 80.7 27.6 81.8C27.6 83.0 27.6 84.6 27.6 85.4L27.7 86.8L28.3 86.7C28.7 86.7 29.5 86.7 30.2 86.8C31.0 87.0 34.8 87.1 41.2 87.1C46.5 87.1 52.8 87.3 55.1 87.4C57.4 87.5 59.5 87.6 59.8 87.5C60.0 87.5 62.7 87.5 65.8 87.5ZM45.8 80.4C44.6 79.8 43.4 79.5 39.9 78.7C37.5 78.1 35.3 77.7 34.9 77.7C33.8 77.7 33.6 77.4 33.7 76.3C33.8 75.7 33.9 75.2 34.0 75.0C34.5 74.1 35.0 69.7 35.2 65.3C35.3 63.5 35.4 61.1 35.4 60.0C35.5 58.7 35.5 58.1 35.4 58.0C35.0 57.6 35.2 57.1 35.9 56.5C36.4 56.0 36.6 55.8 36.9 55.9C37.1 56.0 37.8 56.1 38.4 56.1C38.9 56.2 39.6 56.4 39.8 56.5C40.1 56.6 40.7 56.7 41.2 56.7C41.7 56.8 42.9 57.0 44.0 57.2C47.5 57.8 49.9 57.6 53.2 56.6C54.0 56.4 55.4 56.0 56.5 55.8C62.0 54.8 63.2 54.5 63.6 54.2C64.2 53.7 64.4 53.7 64.8 54.2C65.2 54.6 65.3 55.2 64.9 55.5C64.7 55.7 64.6 56.2 64.7 60.3C64.9 67.3 65.1 72.9 65.4 73.3C65.8 74.1 64.8 75.0 63.5 75.0C63.1 75.0 62.4 75.1 62.0 75.2C61.1 75.4 57.7 76.6 55.3 77.6C54.3 78.0 52.5 78.8 51.3 79.2C50.2 79.7 48.9 80.3 48.5 80.6C48.1 80.9 47.7 81.2 47.6 81.2C47.5 81.2 46.7 80.8 45.8 80.4ZM47.0 73.2C47.1 72.6 47.2 70.6 47.3 68.8L47.4 65.4L45.9 65.4C43.3 65.4 38.3 63.9 37.1 62.9C36.9 62.6 36.8 62.7 36.8 63.7L36.8 64.8L37.3 64.6C37.7 64.5 38.0 64.5 38.6 64.7C39.1 64.9 39.8 65.1 40.2 65.2C44.0 66.0 46.2 66.5 46.4 66.7C46.8 67.0 46.7 67.6 46.3 67.8L46.0 68.0L46.3 68.3C46.8 68.6 46.8 69.1 46.3 69.3C45.7 69.7 44.7 69.6 41.8 68.9C40.3 68.5 38.8 68.1 38.4 68.1C38.0 68.0 37.6 67.9 37.3 67.7C36.8 67.5 36.7 67.6 36.7 68.2C36.7 68.6 36.7 68.7 36.9 68.6C37.2 68.5 41.5 69.4 43.2 69.9C43.7 70.1 44.5 70.2 45.1 70.2C46.4 70.2 47.0 70.5 47.0 71.0C47.0 71.2 46.8 71.5 46.6 71.6C46.0 72.0 44.8 71.9 41.2 71.0C39.6 70.6 38.2 70.3 38.0 70.3C37.9 70.3 37.5 70.2 37.1 70.0L36.5 69.7L36.5 70.1C36.5 70.3 36.6 70.5 36.7 70.4C36.8 70.4 37.4 70.5 38.2 70.7C40.2 71.3 42.9 72.0 44.4 72.2C45.2 72.3 45.9 72.4 46.1 72.5C46.9 72.8 46.3 73.8 45.3 73.8L44.8 73.8L45.1 74.1C45.6 74.4 45.6 74.9 45.1 75.2C44.7 75.4 44.1 75.3 41.8 74.8C40.8 74.5 39.5 74.2 38.8 74.1C38.0 73.9 37.1 73.7 36.8 73.5C36.4 73.3 36.1 73.2 36.1 73.3C36.0 73.5 36.8 73.9 37.9 74.2C40.3 74.7 43.4 75.5 43.6 75.7C44.0 76.0 43.9 76.5 43.4 76.7C43.1 76.8 42.6 76.8 41.0 76.4C39.8 76.1 38.7 75.8 38.3 75.7C38.0 75.7 37.3 75.5 36.8 75.3C36.2 75.1 35.8 75.0 35.7 75.0C35.7 75.0 35.7 75.2 35.7 75.4C35.7 75.7 35.8 75.8 36.5 75.9C36.9 76.0 38.3 76.3 39.6 76.7C42.1 77.3 43.4 77.6 43.9 77.6C44.4 77.6 45.8 78.1 46.2 78.4L46.6 78.7L46.7 76.5C46.7 75.4 46.9 73.9 47.0 73.2ZM52.2 76.9L53.4 76.4L52.5 76.4C51.4 76.4 50.8 76.1 50.8 75.6C50.8 75.1 51.3 74.8 52.0 74.8C52.8 74.8 54.5 74.3 56.9 73.4C58.0 73.0 59.5 72.4 60.2 72.2C60.9 71.9 61.7 71.6 62.0 71.4C62.3 71.3 62.7 71.2 62.8 71.3C63.1 71.3 63.2 71.3 63.2 70.9C63.2 70.7 63.1 70.5 63.1 70.5C63.0 70.5 62.6 70.7 62.0 71.0C61.3 71.4 55.4 73.4 52.4 74.2C51.7 74.4 50.9 74.1 50.9 73.6C50.8 73.0 51.2 72.8 53.6 72.2C57.5 71.1 60.4 70.2 61.7 69.5C62.4 69.2 63.0 68.9 63.0 68.9C63.1 69.0 63.0 64.8 62.9 63.6L62.8 62.7L62.3 63.0C61.2 63.6 54.5 65.7 52.6 66.0C52.0 66.0 51.2 65.5 51.4 65.1C51.6 64.6 52.3 64.3 54.7 63.7C57.5 63.1 59.5 62.5 61.0 61.9C61.9 61.5 62.0 61.5 62.4 61.7L62.8 62.0L62.9 60.7C63.1 58.5 63.0 56.5 62.8 56.5C62.7 56.5 62.0 56.7 61.2 56.8C60.4 57.0 58.9 57.3 57.9 57.5C55.5 57.9 50.3 59.3 50.3 59.6C50.3 59.7 50.3 63.8 50.3 68.7C50.2 77.6 50.2 77.6 50.6 77.5C50.8 77.4 51.5 77.1 52.2 76.9ZM60.5 73.8C61.3 73.6 62.2 73.3 62.6 73.2C63.0 73.2 63.2 73.0 63.2 72.8C63.2 72.6 62.8 72.7 60.9 73.5C59.6 74.0 58.5 74.4 58.5 74.5C58.5 74.5 58.6 74.5 58.8 74.4C58.9 74.4 59.7 74.1 60.5 73.8ZM44.4 73.7C44.3 73.7 44.1 73.7 44.0 73.7C43.8 73.8 43.9 73.8 44.2 73.8C44.4 73.8 44.5 73.8 44.4 73.7ZM38.8 72.4C38.4 72.3 37.9 72.2 37.8 72.2C37.6 72.2 37.8 72.3 38.2 72.4C39.1 72.7 39.6 72.7 38.8 72.4ZM36.8 71.9C36.8 71.9 36.7 71.8 36.6 71.8C36.4 71.7 36.3 71.8 36.3 71.9C36.3 72.1 36.4 72.1 36.6 72.1C36.7 72.0 36.8 71.9 36.8 71.9ZM51.2 71.9C50.8 71.6 50.7 71.1 51.1 70.9C51.2 70.8 52.2 70.4 53.3 70.1C55.1 69.6 59.4 68.1 61.2 67.4C61.8 67.2 62.1 67.1 62.4 67.3C63.1 67.6 62.9 68.2 61.8 68.7C60.3 69.5 53.3 71.9 52.1 72.1C51.8 72.2 51.4 72.1 51.2 71.9ZM50.9 67.9C50.0 67.3 50.7 66.7 52.6 66.6C54.7 66.4 58.8 65.5 60.6 64.7C61.7 64.2 62.2 64.4 62.1 65.1C62.1 65.7 60.9 66.3 58.5 67.0C56.0 67.7 54.8 68.0 52.9 68.1C51.5 68.2 51.2 68.1 50.9 67.9ZM43.8 67.6C43.2 67.4 42.7 67.4 42.6 67.4C42.4 67.5 43.8 67.8 44.3 67.8C44.6 67.8 44.3 67.7 43.8 67.6ZM41.6 67.1C41.6 67.0 41.4 67.0 41.3 67.1C41.2 67.1 41.2 67.1 41.4 67.2C41.6 67.2 41.7 67.1 41.6 67.1ZM38.5 66.5C39.0 66.6 39.4 66.6 39.5 66.6C39.5 66.5 39.4 66.5 39.3 66.5C39.1 66.5 38.5 66.2 37.9 65.9L36.8 65.4L36.8 66.0C36.8 66.6 36.8 66.7 37.3 66.5C37.6 66.3 37.9 66.3 38.5 66.5ZM47.4 62.7C47.4 62.7 46.0 62.6 44.2 62.5C40.3 62.3 39.4 62.2 38.6 61.8C37.9 61.4 37.8 61.0 38.4 60.6C38.7 60.4 39.0 60.4 40.3 60.6C41.2 60.7 42.9 60.9 44.0 60.9C45.1 61.0 46.4 61.0 46.9 61.1C47.6 61.2 47.7 61.2 47.7 60.8C47.7 60.6 47.7 60.2 47.8 60.0C47.9 59.7 47.8 59.7 46.8 59.7C45.9 59.7 40.8 58.9 39.2 58.5C38.2 58.2 37.1 58.0 37.1 58.0C37.1 58.1 37.0 58.9 37.0 59.9C36.9 61.5 36.9 61.8 37.2 61.7C37.3 61.6 37.7 61.7 38.3 62.0C39.4 62.5 43.3 63.6 45.2 63.8C45.8 63.9 46.6 64.1 46.9 64.3L47.4 64.6L47.5 63.7C47.5 63.2 47.5 62.8 47.4 62.7ZM52.4 63.1C51.9 62.7 51.9 62.2 52.4 61.9C52.8 61.6 52.8 61.6 52.5 61.4C52.3 61.3 52.2 61.0 52.2 60.7C52.2 60.2 52.7 60.0 55.2 59.3C56.2 59.1 58.0 58.6 59.1 58.2C60.7 57.7 61.1 57.7 61.4 57.8C62.0 58.1 62.1 58.5 61.7 58.8C61.4 59.1 57.7 60.3 54.5 61.3L53.4 61.7L54.3 61.6C55.5 61.4 57.6 60.8 59.5 60.1C61.3 59.4 61.9 59.4 62.0 60.2C62.0 60.6 61.9 60.7 60.9 61.2C57.0 62.9 53.3 63.7 52.4 63.1ZM41.1 54.5C40.8 54.3 40.2 53.8 39.7 53.3C39.1 52.6 38.8 52.2 38.8 51.8C38.8 51.3 39.3 50.8 39.8 50.8C39.9 50.8 40.5 51.3 41.0 51.9C41.6 52.4 41.9 52.8 41.8 52.5C41.4 52.1 41.3 50.7 41.7 50.1C41.9 49.9 42.2 49.6 42.4 49.6C43.0 49.4 44.3 50.0 44.5 50.5C44.6 50.8 44.8 51.0 44.9 51.2C45.3 51.5 45.2 52.4 44.8 52.7C44.6 52.9 44.4 52.9 44.2 52.8C44.0 52.8 43.7 52.8 43.4 52.9C43.0 53.1 42.7 53.1 42.5 53.0C42.2 52.8 42.2 52.8 42.4 53.1C42.6 53.6 42.4 54.3 41.9 54.6C41.6 54.8 41.5 54.8 41.1 54.5ZM55.2 54.2C54.9 53.9 54.5 53.7 54.4 53.7C54.0 53.7 52.8 52.7 52.8 52.4C52.8 52.3 52.8 52.2 52.7 52.2C52.5 52.2 52.4 52.4 52.2 53.3C52.0 54.3 50.8 54.4 50.6 53.4L50.5 53.0L50.0 53.3C49.4 53.8 48.5 53.8 47.8 53.2C47.3 52.7 47.2 52.6 46.9 50.8C46.6 48.4 46.6 48.4 47.1 48.1C47.5 47.8 47.5 47.8 47.9 48.1C48.3 48.3 48.3 48.5 48.3 49.1L48.3 49.8L48.9 49.7C49.9 49.6 50.8 50.3 50.8 51.2C50.8 51.3 50.9 51.5 51.0 51.5C51.1 51.5 51.3 50.6 51.6 49.6C52.0 48.0 52.1 47.6 52.5 47.3C52.8 47.0 52.9 47.0 53.2 47.2C53.8 47.6 53.9 47.9 53.7 48.5C53.6 48.8 53.4 49.3 53.3 49.5L53.2 50.0L53.7 49.7C54.4 49.3 54.8 49.2 55.3 49.6C55.8 49.9 55.8 51.1 55.4 51.3C55.1 51.5 55.1 51.5 55.4 51.7C55.6 51.9 55.8 52.0 55.9 51.9C56.0 51.9 56.4 51.2 56.9 50.3C57.8 48.6 58.2 48.3 58.9 48.7C59.3 49.0 59.3 49.1 59.3 49.5C59.2 49.7 59.0 50.1 58.9 50.2C58.8 50.4 58.6 50.7 58.4 50.9L58.1 51.3L58.8 51.0C59.1 50.8 59.6 50.7 59.9 50.7C60.3 50.8 60.3 50.7 60.5 50.2C60.5 49.9 60.8 49.5 61.0 49.3C61.4 49.0 61.6 49.0 61.9 49.1C62.4 49.4 62.4 49.8 62.1 51.1C62.0 51.5 61.8 52.3 61.7 52.7C61.6 53.7 60.9 54.6 60.4 54.4C60.2 54.2 59.9 54.3 59.7 54.4C59.4 54.6 59.1 54.7 58.9 54.7C58.5 54.7 57.5 53.6 57.5 53.1L57.5 52.8L57.2 53.2C57.0 53.4 56.8 53.7 56.8 53.8C56.8 54.0 56.0 54.7 55.8 54.7C55.7 54.7 55.4 54.4 55.2 54.2ZM55.0 51.4C55.0 51.3 54.5 51.2 54.4 51.3C54.4 51.4 54.5 51.5 54.7 51.5C54.8 51.5 55.0 51.5 55.0 51.4ZM46.5 38.6C44.2 36.1 42.6 34.0 42.0 32.6C41.8 31.8 41.7 30.1 41.9 29.4C42.3 28.0 44.0 26.7 45.6 26.6C46.4 26.5 46.7 26.5 47.5 27.0L48.5 27.4L49.2 26.9C50.1 26.1 51.8 25.3 52.4 25.3C53.5 25.3 54.6 25.8 55.3 26.5C56.1 27.5 56.5 29.1 56.2 30.7C55.7 33.5 52.2 38.4 50.0 39.5C49.6 39.7 49.0 39.8 48.5 39.8C47.7 39.8 47.7 39.8 46.5 38.6ZM49.7 36.0C50.8 34.9 51.7 33.5 52.3 32.4C52.6 31.6 52.8 31.2 52.8 30.3C52.8 28.9 52.7 28.8 52.0 28.9C51.6 29.0 51.1 29.3 50.4 30.0C48.8 31.6 47.9 31.7 46.6 30.1C45.9 29.3 45.6 29.2 45.1 29.6C44.3 30.3 45.1 32.3 47.3 35.1C48.1 36.1 48.8 36.8 48.8 36.8C48.9 36.8 49.3 36.5 49.7 36.0Z";
function Desenho({ tamanho = 60, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" width={tamanho} height={tamanho} className={className} aria-hidden="true">
      <path fill={TIJOLO} fillRule="evenodd" d={CAMINHO_CASA} />
    </svg>
  );
}

const AUTORIA = "Ricardina Correia · Psicologia Pediátrica";
function Assinatura({ className = "" }) {
  return (
    <div className={"flex items-center justify-center gap-2 text-rot " + className}>
      {LOGOTIPO}<span className="text-[11px] leading-tight">{AUTORIA}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   OS BARALHOS
   O prémio é sempre TEMPO COM O ADULTO, nunca uma coisa. A mesa dos trabalhos
   é onde a relação com o adulto se estraga — ele é quem insiste, quem corrige,
   quem está por cima. Se o que se ganha por trabalhar bem for tempo bom com
   essa mesma pessoa, o prémio não é só reforço: é reparação.

   A carta é SURPRESA. Reforço imprevisível sustenta durante meses onde uma
   lista fixa se gasta em duas semanas.

   O pequeno é de 5 a 10 minutos, para caber numa terça-feira às 19h40. O grande
   é para o fim de semana. Um prémio prometido e não dado faz mais estrago do
   que não ter havido prémio nenhum — por isso o pequeno é pequeno de propósito.
   -------------------------------------------------------------------------- */
const FAMILIAS = {
  dois: "Tempo a dois",
  escolha: "Escolha",
  disparate: "Movimento e disparate",
  jogo: "Jogo",
};

const BARALHO_PEQUENO = [
  { id: "p1", f: "dois", t: "Deitares-te ao lado de alguém e ficarem cinco minutos a falar do dia" },
  { id: "p2", f: "dois", t: "Uma conversa no escuro, à hora de deitar" },
  { id: "p3", f: "dois", t: "Alguém te lê um bocadinho a mais do livro" },
  { id: "p4", f: "dois", t: "Contarem os dois a parte mais engraçada do vosso dia" },
  { id: "p5", f: "dois", t: "Alguém te faz festas na cabeça enquanto adormeces" },
  { id: "p6", f: "dois", t: "Sentarem-se os dois à janela a ver o que se passa lá fora" },
  { id: "p7", f: "dois", t: "Alguém te conta uma história de quando era pequeno" },
  { id: "p8", f: "dois", t: "Ficam os dois quietos cinco minutos, sem fazer nada" },
  { id: "p9", f: "escolha", t: "Escolhes a música que toca ao jantar" },
  { id: "p10", f: "escolha", t: "Escolhes o livro da história de hoje" },
  { id: "p11", f: "escolha", t: "Escolhes o que se come ao pequeno-almoço amanhã" },
  { id: "p12", f: "escolha", t: "Escolhes a roupa que vais vestir amanhã" },
  { id: "p13", f: "escolha", t: "Escolhes onde se senta cada um ao jantar" },
  { id: "p15", f: "escolha", t: "Escolhes o que se faz nos cinco minutos antes de deitar" },
  { id: "p16", f: "escolha", t: "Escolhes a próxima história para amanhã" },
  { id: "p17", f: "disparate", t: "Trinta segundos de dança na cozinha, todos" },
  { id: "p18", f: "disparate", t: "Uma guerra de almofadas de dois minutos" },
  { id: "p19", f: "disparate", t: "Fazerem os dois as caretas mais feias que conseguirem" },
  { id: "p20", f: "disparate", t: "Corrida de gatas até ao fim do corredor" },
  { id: "p21", f: "disparate", t: "Cinco minutos lá fora, mesmo que esteja frio" },
  { id: "p22", f: "disparate", t: "Uma luta de cócegas" },
  { id: "p23", f: "disparate", t: "Andarem pela casa a falar só a cantar" },
  { id: "p24", f: "disparate", t: "Cinco saltos à corda, ou cinco polichinelos, com companhia" },
  { id: "p25", f: "jogo", t: "Uma partida rápida de cartas" },
  { id: "p26", f: "jogo", t: "Um desenho feito a dois, cada um faz metade" },
  { id: "p27", f: "jogo", t: "Adivinhas, cinco minutos" },
  { id: "p28", f: "jogo", t: "Fazerem juntos o puzzle mais rápido que houver em casa" },
  { id: "p29", f: "jogo", t: "Uma partida de jogo do galo, à melhor de três" },
  { id: "p30", f: "jogo", t: "Alguém desenha e tu adivinhas o que é" },
  { id: "p31", f: "jogo", t: "Escondem um objeto e o outro procura" },
  { id: "p32", f: "jogo", t: "Inventarem juntos o princípio de uma história — e ficam por aí" },
];

const BARALHO_GRANDE = [
  { id: "g33", f: "dois", t: "Um pequeno-almoço só vosso, fora de casa" },
  { id: "g34", f: "dois", t: "Uma tarde a fazer uma coisa que tu escolhes" },
  { id: "g35", f: "dois", t: "Um passeio a pé, só vocês os dois, sem pressa" },
  { id: "g36", f: "dois", t: "Alguém te ensina uma coisa que sabe fazer bem" },
  { id: "g37", f: "dois", t: "Verem juntos as fotografias de quando eras bebé" },
  { id: "g38", f: "dois", t: "Uma noite a dormir num sítio diferente da casa — no sofá, numa tenda" },
  { id: "g39", f: "escolha", t: "Escolhes o que se janta no sábado, e ajudas a fazer" },
  { id: "g40", f: "escolha", t: "Escolhes o plano do domingo de manhã" },
  { id: "g41", f: "escolha", t: "Escolhes o filme que se vê em família" },
  { id: "g43", f: "escolha", t: "Escolhes uma coisa para mudar no teu quarto" },
  { id: "g44", f: "disparate", t: "Uma tarde no parque, com quem tu quiseres" },
  { id: "g45", f: "disparate", t: "Um passeio de bicicleta ou de trotinete" },
  { id: "g46", f: "disparate", t: "Uma manhã na piscina, no rio ou na praia" },
  { id: "g47", f: "disparate", t: "Um piquenique, mesmo que seja no chão da sala" },
  { id: "g48", f: "disparate", t: "Um jogo de bola no jardim, com um adulto a jogar a sério" },
  { id: "g49", f: "jogo", t: "Uma tarde de jogos de tabuleiro" },
  { id: "g50", f: "jogo", t: "Fazerem juntos um bolo, do princípio ao fim" },
  { id: "g51", f: "jogo", t: "Construírem uma coisa juntos — uma cabana, um puzzle grande" },
  { id: "g52", f: "jogo", t: "Uma tarde a fazer uma coisa com as mãos: pintar, coser, montar" },
];

/* Desligadas por omissão. Os ecrãs porque estragam a hora de deitar e são o que
   a Rotina está a tentar arrumar; a comida porque usar doces como reforço tem
   custos que se decidem caso a caso. */
const CARTAS_EXTRA = {
  ecras: [
    { id: "e1", f: "escolha", grande: true, t: "Um episódio a mais, ao sábado" },
    { id: "e2", f: "jogo", grande: true, t: "Meia hora de jogo com um adulto a jogar também" },
    { id: "e3", f: "escolha", grande: true, t: "Escolhes o filme e veem com pipocas" },
  ],
  doces: [
    { id: "d1", f: "jogo", grande: true, t: "Ajudares a fazer uma sobremesa, e escolheres qual" },
    { id: "d2", f: "escolha", grande: false, t: "Escolhes o gelado" },
    { id: "d3", f: "escolha", grande: true, t: "Escolhes uma coisa pequena numa ida às compras" },
  ],
};

/* Cartas escritas pelos pais: ficam em `dados.cartasProprias`, cada uma com a
   família e o baralho a que pertence. Desligam-se e ligam-se como as outras. */
function propriasDe(dados, grande) {
  return (dados.cartasProprias || []).filter((c) => !!c.grande === !!grande);
}

function baralhoDe(dados, grande) {
  const base = grande ? BARALHO_GRANDE : BARALHO_PEQUENO;
  const extra = [];
  ["ecras", "doces"].forEach((k) => {
    if (dados.cartasExtra && dados.cartasExtra[k]) {
      CARTAS_EXTRA[k].filter((c) => !!c.grande === !!grande).forEach((c) => extra.push(c));
    }
  });
  const fora = (dados.cartasDesligadas || {})[grande ? "grande" : "pequeno"] || [];
  return [...base, ...extra, ...propriasDe(dados, grande)].filter((c) => !fora.includes(c.id));
}

/* Não repete uma carta enquanto não tiver passado por todas as outras, e nunca
   repete as dos últimos dias (nem logo a seguir ao baralho recomeçar): o prémio
   tem de ser sempre uma surpresa. `evitar` é um id ou uma lista de ids. */
function tirarCarta(dados, grande, evitar) {
  const baralho = baralhoDe(dados, grande);
  if (!baralho.length) return null;
  const ev = Array.isArray(evitar) ? evitar : [evitar];
  const usadas = (dados.baralho || {})[grande ? "grandeUsadas" : "pequenoUsadas"] || [];
  let livres = baralho.filter((c) => !usadas.includes(c.id) && !ev.includes(c.id));
  if (!livres.length) livres = baralho.filter((c) => !ev.includes(c.id));
  if (!livres.length) livres = baralho;
  return livres[Math.floor(Math.random() * livres.length)];
}

/* as cartas do dia que saíram nas últimas sessões */
function cartasRecentes(dados, data, quantas = 4) {
  return Object.keys(dados.sessoes || {}).filter((k) => k !== data).sort().slice(-quantas)
    .map((k) => dados.sessoes[k].carta && dados.sessoes[k].carta.id).filter(Boolean);
}

/* --------------------------------------------------------------------------
   BLOCOS POR IDADE
   Ponto de partida, não medida. A regra dos «dez minutos por ano de idade» é
   largamente difundida e NÃO tem base empírica sólida: o tempo de trabalho
   depende muito mais da dificuldade da tarefa e do estado da criança do que da
   idade. O que se sustenta melhor é o FORMATO — blocos curtos com pausas
   produzem melhor trabalho e menos desistência do que blocos longos.

   Por isso: a app propõe, o adulto decide, e o número afina-se com o que
   acontece nesta criança.
   -------------------------------------------------------------------------- */
function blocoSugerido(idade) {
  if (idade <= 7) return 10;
  if (idade <= 9) return 15;
  if (idade <= 11) return 20;
  return 25;
}

/* --------------------------------------------------------------------------
   A PAUSA
   Um ecrã não descansa a atenção: captura-a. Depois de cinco minutos de vídeos,
   voltar custa muito mais do que depois de cinco minutos a andar pela cozinha.
   -------------------------------------------------------------------------- */
const PAUSA_PODE = [
  "Beber água", "Comer qualquer coisa", "Ir à casa de banho",
  "Levantar-te e mexer o corpo", "Espreguiçar-te", "Ir à janela",
  "Fazer festas ao cão", "Deitar-te no chão a olhar para o teto",
];
const PAUSA_NAO_PODE = [
  "Telemóvel, tablet, televisão ou consola", "Começar um jogo",
  "Começar outra tarefa", "Sair de casa",
];

/* --------------------------------------------------------------------------
   DATAS
   -------------------------------------------------------------------------- */
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
               "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const NOME_DIA = { dom: "domingo", seg: "segunda", ter: "terça", qua: "quarta",
                   qui: "quinta", sex: "sexta", sab: "sábado" };
const ORDEM_DIAS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];

/* Idade escrita pelos pais: aceita qualquer valor de 5 a 14. O limite aplica-se
   só ao confirmar, nunca a cada tecla — escrever «11» passa por «1». */
function idadeValida(texto, anterior) {
  const n = parseInt(String(texto).trim(), 10);
  if (Number.isNaN(n)) return anterior;
  return Math.max(5, Math.min(14, n));
}
function minutosValidos(texto, anterior, min, max) {
  const n = parseInt(String(texto).trim(), 10);
  if (Number.isNaN(n)) return anterior;
  return Math.max(min, Math.min(max, n));
}

function iso(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function daIso(s) { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); }
function hojeLogico() { const d = new Date(); if (d.getHours() < 4) d.setDate(d.getDate() - 1); return iso(d); }
function diaSemana(s) { return DIAS[daIso(s).getDay()]; }
function distanciaDias(a, b) { return Math.round((daIso(b) - daIso(a)) / 86400000); }
function dataPorExtenso(s) {
  const d = daIso(s);
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}
function agoraMinutos() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function emMinutos(h) { const [a, b] = (h || "17:30").split(":").map(Number); return a * 60 + b; }
function paraHora(m) {
  const t = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function mmss(seg) {
  const s = Math.max(0, Math.round(seg));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* --------------------------------------------------------------------------
   ESTADO
   -------------------------------------------------------------------------- */
const CORES = ["#E24B78", "#12A594", "#D97008", "#7B5BD6", "#2E6FB7", "#4D8B31", "#A4553A", "#5B6BD6"];
const novoId = () => Math.random().toString(36).slice(2, 10);

/* Lista de partida das disciplinas — só para instalações novas, e editável.
   Quem já usa a app mantém a sua lista, que nunca é tocada. */
const DISCIPLINAS_DE_PARTIDA = ["Português", "Matemática", "Estudo do Meio", "Inglês"];

function horasIguais(h) {
  const o = {};
  ORDEM_DIAS.forEach((d) => { o[d] = h; });
  return o;
}

function estadoInicial() {
  return {
    versao: 1,
    criadoEm: hojeLogico(),
    config: {
      nome: "", idade: 8, codigo: "", horaCombinada: "17:30",
      /* uma hora por dia da semana; "" = sem sessão prevista nesse dia */
      horasPorDia: horasIguais("17:30"),
      bloco: 15, pausa: 5, mostrarBarra: true,
      /* opções pensadas para quem reage mal ao tempo visível; desligadas por omissão */
      esconderTempo: false,
      /* sinal de arranque no bloco: a primeira ação combinada. Sem efeito no carimbo. */
      primeiraAcao: false, primeiraAcaoTexto: "Escrever a primeira linha",
      /* se a criança pode juntar uma disciplina que não está na lista */
      criancaJuntaDisciplinas: false,
      carimbosPorCartao: 8, arranqueVisto: false,
      /* Nível 1: o prémio abre com um mínimo de blocos começados e fechados.
         Nível 2: abre quando se fazem todos os blocos planeados. Quem muda de nível
         são os pais, depois de a criança ver «Como funciona». */
      nivel: 1,
      /* Nível 3: depois dos blocos, o adulto assinala no PAPEL o que há para corrigir
         e a criança faz um bloco de correção. A app não sabe o que está certo nem
         quantas correções há: só estrutura o bloco e a recuperação. Abre-se depois de
         a criança ver «A correção», e só os pais o ligam. */
      blocoCorrecao: 10,
      /* conferência antes de entregar: desligada por omissão (pode alimentar
         auto-observação excessiva) */
      conferir: false, correcaoVista: false,
      /* 0 = automático: metade dos blocos previstos, no mínimo 1 */
      minimoBlocos: 0,
      comoFuncionaVisto: false,
    },
    disciplinas: DISCIPLINAS_DE_PARTIDA.map((nome, i) => ({ id: novoId(), nome, cor: CORES[i % CORES.length] })),
    cartasDesligadas: { pequeno: [], grande: [] },
    cartasExtra: { ecras: false, doces: false },
    cartasProprias: [],    // [{ id, f, grande, t }] escritas pelos pais
    baralho: { pequenoUsadas: [], grandeUsadas: [] },
    cartao: [],            // [{ data, disciplinaId, aHoras }]
    cartoesCompletos: [],  // [{ data, premio }]
    sessoes: {},           // "data": ver sessaoVazia
    aberturas: {},
  };
}

/* Cada trabalho escrito tem um `modo`: "adulto" (o difícil, com um adulto ao pé:
   vai para os blocos), "sozinha" (a criança faz por si) ou nenhum (por arrumar).
   `comApp` mantém-se como espelho de modo === "adulto", e é o que as sessões
   guardadas antes da 1.2 já têm. */
function normalizarTpc(t) {
  const modo = t.modo || (t.comApp ? "adulto" : undefined);
  /* um trabalho com adulto pode dividir-se em 1 a 3 partes; cada parte é um bloco */
  const partes = Math.max(1, Math.min(3, Number(t.partes) || 1));
  return { ...t, modo, comApp: modo === "adulto", partes };
}

/* Os blocos do dia: um por parte de cada trabalho «com adulto ao pé». */
function blocosDe(tpcs) {
  const l = [];
  tpcs.filter((t) => t.modo === "adulto").forEach((t) => {
    const n = t.partes || 1;
    for (let p = 1; p <= n; p++) {
      l.push({ chave: t.id + "#" + p, tpcId: t.id, disciplinaId: t.disciplinaId,
               texto: t.texto, parte: p, de: n });
    }
  });
  return l;
}

/* O mínimo de blocos para o prémio do nível 1: o que os pais fixaram, ou metade
   dos previstos (no mínimo 1). Nunca mais do que os previstos. */
function minimoDe(cfg, planeados) {
  if (!planeados) return 0;
  const fixo = Number(cfg.minimoBlocos) || 0;
  return fixo ? Math.min(fixo, planeados) : Math.max(1, Math.ceil(planeados / 2));
}
/* Quantos blocos fecham o prémio numa sessão (o nível e o mínimo ficam guardados
   nela quando arranca: mudar o nível depois não reescreve o passado). */
function alvoDaSessao(s) {
  return (s.nivel === 2 || s.nivel === 3) ? (s.planeados || 0) : (s.minimo || 0);
}
const SESSOES_PARA_SUGERIR_NIVEL_2 = 5;

/* o que o ecrã diz à criança sobre quando abre o prémio */
function textoPremio(cfg, n) {
  if (cfg.nivel === 2 || cfg.nivel === 3) {
    const extra = cfg.nivel === 3 ? " e a correção, se houver" : "";
    return n === 1 ? `O prémio abre quando fizeres este bloco${extra}.`
                   : `O prémio abre quando fizeres os ${n} blocos${extra}.`;
  }
  const m = minimoDe(cfg, n);
  return m === 1 ? "O prémio abre depois de 1 bloco." : `O prémio abre depois de ${m} blocos.`;
}

function sessaoVazia() {
  return { tpcs: [], comApp: [], abertaEm: null, inicioEm: null, previsao: null,
           blocoAtual: 0, blocos: 0, terminou: false, acabouTudo: null,
           porque: null, carta: null, trocas: 0,
           /* um registo por bloco fechado: { chave, tpcId, disciplinaId, parte, de,
              resposta: "acabei" | "mais" | null, porque } */
           feitos: [], planeados: 0, nivel: 1, minimo: 0 };
}

async function lerArquivo() {
  try {
    const r = await window.storage.get(CHAVE);
    if (!r || !r.value) return estadoInicial();
    const d = JSON.parse(r.value), base = estadoInicial();
    const cfg = { ...base.config, ...(d.config || {}) };
    /* Quem já usa a app tinha uma só hora combinada: passa a valer nos sete dias,
       e o comportamento fica igual até os pais mudarem alguma. */
    if (!(d.config && d.config.horasPorDia)) cfg.horasPorDia = horasIguais(cfg.horaCombinada || "17:30");
    return { ...base, ...d,
      config: cfg,
      cartasDesligadas: { ...base.cartasDesligadas, ...(d.cartasDesligadas || {}) },
      cartasExtra: { ...base.cartasExtra, ...(d.cartasExtra || {}) },
      baralho: { ...base.baralho, ...(d.baralho || {}) } };
  } catch (e) { return estadoInicial(); }
}
async function escreverArquivo(d) {
  try { await window.storage.set(CHAVE, JSON.stringify(d)); return true; }
  catch (e) { return false; }
}

function sessaoDe(dados, data) { return dados.sessoes[data] || sessaoVazia(); }
function disciplinaPorId(dados, id) { return dados.disciplinas.find((d) => d.id === id) || null; }

/* Começou dentro de quinze minutos da hora combinada. Não tira nada a ninguém:
   só acrescenta uma estrela ao carimbo. Chegar tarde nunca custa o carimbo —
   penalizar uma tarde má é a forma mais rápida de perder a criança. */
/* A hora combinada é do DIA da semana, não da disciplina. Dia sem hora = sem
   sessão prevista: a criança pode fazê-la na mesma, só não há estrela. */
function horaDoDia(dados, data) {
  const h = (dados.config.horasPorDia || {})[diaSemana(data)];
  return h || "";
}

/* A hora que valia quando a sessão arrancou fica guardada nela: mudar as horas
   depois não reescreve o passado. Sessões anteriores à 1.2 usam a do dia. */
function horaDaSessao(dados, sessao, data) {
  return sessao.horaCombinada !== undefined ? sessao.horaCombinada : horaDoDia(dados, data);
}

function comecouAHoras(dados, sessao, data) {
  if (!sessao.inicioEm) return false;
  const h = horaDaSessao(dados, sessao, data);
  if (!h) return false;
  const d = new Date(sessao.inicioEm);
  return (d.getHours() * 60 + d.getMinutes()) <= emMinutos(h) + 15;
}

/* --------------------------------------------------------------------------
   PEÇAS DE INTERFACE
   -------------------------------------------------------------------------- */
const TIJOLO = "#B33A3A";

function Rotulo({ children, className = "" }) {
  return <div className={"text-[11px] uppercase tracking-[0.18em] text-rot " + className}>{children}</div>;
}
function Cartao({ children, className = "", ...r }) {
  return <div className={"rounded-2xl border border-contorno bg-sup " + className} {...r}>{children}</div>;
}
function Botao({ children, tom = "neutro", className = "", ...r }) {
  const tons = {
    neutro: "bg-sup2 text-texto border border-contorno active:bg-contorno",
    forte: "text-white border active:opacity-90",
    linha: "bg-transparent text-sec border border-contorno active:bg-sup2",
    perigo: "bg-transparent text-magenta border border-magenta/40 active:bg-magenta/5",
  };
  const estilo = tom === "forte" ? { background: TIJOLO, borderColor: TIJOLO } : {};
  return <button style={estilo}
    className={`rounded-xl px-3.5 py-2.5 text-[14px] font-medium transicao ${tons[tom]} ${className}`} {...r}>{children}</button>;
}
function Campo({ etiqueta, className = "", ...r }) {
  return (
    <label className={"block " + className}>
      {etiqueta && <div className="mb-1 text-[12px] text-sec">{etiqueta}</div>}
      <input className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto placeholder:text-rot outline-none focus:border-magenta" {...r} />
    </label>
  );
}
function Ponto({ cor, className = "" }) {
  return <span className={"inline-block h-2.5 w-2.5 shrink-0 rounded-full " + className} style={{ background: cor }} />;
}
function Vazio({ children }) {
  return <div className="py-6 text-center text-[14px] text-rot">{children}</div>;
}
function Seccao({ titulo, resumo, aberta, aoAlternar, children }) {
  return (
    <Cartao className="overflow-hidden">
      <button className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              onClick={aoAlternar} aria-expanded={aberta}>
        <div>
          <div className="text-[15px] font-semibold text-texto">{titulo}</div>
          {resumo && <div className="mt-0.5 text-[12px] text-sec">{resumo}</div>}
        </div>
        <span className={"text-rot transicao " + (aberta ? "rotate-90" : "")}>›</span>
      </button>
      {aberta && <div className="border-t border-contorno px-4 py-4">{children}</div>}
    </Cartao>
  );
}

/* --------------------------------------------------------------------------
   MOVIMENTO
   Animações só para quem não pediu menos movimento: com prefers-reduced-motion,
   nada se mexe e a confetti nem aparece. O CSS da app não é recompilado, por isso
   estas regras vão aqui, no próprio ficheiro.
   -------------------------------------------------------------------------- */
const ESTILO = `
.confete { display: none; position: absolute; top: 0; pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .pop { animation: pop 0.6s cubic-bezier(.2,1.6,.4,1) both; }
  .tremer { animation: tremer 1.4s ease-in-out infinite; }
  .abrir { animation: abrir 0.7s cubic-bezier(.2,1.4,.4,1) both; }
  .confete { display: block; animation-name: cair; animation-timing-function: ease-in; animation-fill-mode: both; }
  @keyframes pop { 0% { transform: scale(0.2); opacity: 0; } 70% { transform: scale(1.25); opacity: 1; } 100% { transform: scale(1); } }
  @keyframes tremer { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-6deg); } 40% { transform: rotate(6deg); }
                      60% { transform: rotate(-4deg); } 80% { transform: rotate(3deg); } }
  @keyframes abrir { 0% { transform: scale(0.4) rotate(-6deg); opacity: 0; } 100% { transform: scale(1) rotate(0); opacity: 1; } }
  @keyframes cair { 0% { transform: translateY(-30px) rotate(0); opacity: 0; } 10% { opacity: 1; }
                    100% { transform: translateY(380px) rotate(540deg); opacity: 0; } }
}
`;

/* Três conjuntos de chuva, para que a revelação não seja sempre igual. */
const CHUVAS = [["🎉", "✨", "🎊"], ["⭐", "🌟", "💫"], ["🎈", "🎁", "🌈"]];

function Confete({ simbolos }) {
  const [pecas] = useState(() => Array.from({ length: 30 }, (_, i) => ({
    esq: Math.random() * 96, atraso: Math.random() * 0.8, dur: 1.8 + Math.random() * 1.6,
    s: simbolos[i % simbolos.length], tam: 16 + Math.round(Math.random() * 14),
  })));
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 0, overflow: "visible" }}>
      {pecas.map((p, i) => (
        <span key={i} className="confete"
              style={{ left: p.esq + "%", fontSize: p.tam, animationDelay: p.atraso + "s", animationDuration: p.dur + "s" }}>
          {p.s}
        </span>
      ))}
    </div>
  );
}

/* O prémio chega fechado: a criança toca e ele abre, com chuva de festa. Se o
   prémio já foi aberto antes (reabrir o fim do dia), aparece logo aberto. */
function Revelacao({ rotulo, cor, simbolos, jaAberta, aoAbrir, children }) {
  const [veioAberta] = useState(!!jaAberta);   // fixo: o prop muda quando se guarda
  const [aberta, setAberta] = useState(!!jaAberta);
  if (aberta) {
    return (
      <div className="relative">
        {!veioAberta && <Confete simbolos={simbolos} />}
        <div className={veioAberta ? "" : "abrir"}>{children}</div>
      </div>
    );
  }
  return (
    <div className="mt-6 w-full text-center">
      <Rotulo className="text-center">{rotulo}</Rotulo>
      <button onClick={() => { setAberta(true); if (aoAbrir) aoAbrir(); }}
        className="mt-3 w-full rounded-3xl border-2 px-5 py-8 transicao active:scale-[0.98]"
        style={{ borderColor: cor, background: cor + "12" }}>
        <div className="tremer inline-block leading-none" style={{ fontSize: 64 }}>🎁</div>
        <div className="mt-3 text-[19px] font-semibold text-texto">Toca para abrir</div>
        <div className="mt-1 text-[13px] text-sec">O que ganhaste hoje está aqui dentro.</div>
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------------
   O CARTÃO DE CARIMBOS
   Um carimbo por BLOCO, ganho no fim do bloco — começar e parar, NUNCA por
   acabar. Uma criança que não acabou porque o exercício era difícil ganha o
   carimbo na mesma; o que se está a instalar é começar e ter fim, não terminar.
   Nunca recua.

   Há dois cartões: o do dia, com um lugar por bloco planeado, e o grande, que
   conta UM carimbo por dia em que o prémio abriu. Se o grande contasse um por
   bloco, compensava dividir tudo em partes pequenas.
   -------------------------------------------------------------------------- */
function CartaoCarimbos({ carimbos, total, dados, className = "", animarUltimo = false }) {
  const colunas = total <= 8 ? 4 : total <= 12 ? 4 : 5;
  return (
    <div className={"grid gap-2 " + className} style={{ gridTemplateColumns: `repeat(${colunas}, minmax(0,1fr))` }}>
      {Array.from({ length: total }, (_, i) => {
        const c = carimbos[i];
        if (!c) {
          return <div key={i} className="aspect-square rounded-full border-2 border-dashed border-contorno" />;
        }
        const d = disciplinaPorId(dados, c.disciplinaId);
        return (
          <div key={i} className={"relative flex aspect-square items-center justify-center rounded-full" +
                                  (animarUltimo && i === carimbos.length - 1 ? " pop" : "")}
               style={{ background: (d ? d.cor : TIJOLO) + "22", border: `2px solid ${d ? d.cor : TIJOLO}` }}>
            <span className="text-[15px] font-bold" style={{ color: d ? d.cor : TIJOLO }}>✓</span>
            {c.aHoras && (
              <span className="absolute -right-0.5 -top-0.5 text-[11px]" style={{ color: "#D9A008" }}>★</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   BARRA QUE ENCOLHE
   Sem números. Um cronómetro em dígitos é ansiogénico em quem já está ansioso,
   e a app pode ser usada por crianças que ainda não leem horas.
   Desligável nas definições: fica só o bloco.
   -------------------------------------------------------------------------- */
function Barra({ fracao, cor }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-sup2">
      <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(1, fracao)) * 100}%`, background: cor, transition: "width 1s linear" }} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   A SESSÃO
   preparar → mesa → previsão → blocos e pausas → fim → carta
   -------------------------------------------------------------------------- */
const MESA = [
  "O material que precisas está em cima da mesa",
  "Uma garrafa de água por perto",
  "Telemóveis e tablets noutra divisão",
  "Foste à casa de banho",
];

function Sessao({ dados, data, atualizar, aoSair }) {
  const s = sessaoDe(dados, data);
  const cfg = dados.config;
  const [passo, setPasso] = useState(s.terminou ? "fim" : "tpc");
  const [tpcs, setTpcs] = useState(() => (s.tpcs || []).map(normalizarTpc));
  const [novo, setNovo] = useState({ disciplinaId: "", texto: "" });
  const [aviso, setAviso] = useState("");
  const [avisoContinuar, setAvisoContinuar] = useState("");
  const [outra, setOutra] = useState({ aberta: false, nome: "" });
  const [mesa, setMesa] = useState([]);
  const [restam, setRestam] = useState(0);
  const [bloco, setBloco] = useState(0);
  const [primeiraFeita, setPrimeiraFeita] = useState(false);
  const fim = useRef(0);

  const ativas = dados.disciplinas;
  const escolhidos = tpcs.filter((t) => t.modo === "adulto");
  const porMim = tpcs.filter((t) => t.modo === "sozinha");
  const porArrumar = tpcs.filter((t) => !t.modo);
  /* um bloco por parte de cada trabalho com adulto */
  const lista = blocosDe(tpcs);
  const feitos = s.feitos || [];
  /* nível 3: o bloco de correção acrescenta-se depois de o adulto assinalar */
  const corr = s.correcao && (s.correcao.itens || []).length ? s.correcao : null;
  const listaT = corr ? [...lista, { chave: "correcao", tipo: "correcao", disciplinaId: null,
                                     texto: "", parte: 1, de: 1 }] : lista;
  const duracao = (b) => (b && b.tipo === "correcao" ? (cfg.blocoCorrecao || 10) : cfg.bloco);
  const [conf, setConf] = useState([]);
  const [selCorr, setSelCorr] = useState([]);
  const [treinoRecup, setTreinoRecup] = useState([]);
  const resto = useRef(0);

  function gravar(campos) {
    atualizar((d) => {
      d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), ...campos } };
    });
  }

  /* A lista escreve-se e guarda-se logo: sair a meio e voltar não a apaga. */
  function guardarLista(lista) {
    setTpcs(lista);
    gravar({ tpcs: lista, comApp: lista.filter((t) => t.modo === "adulto").map((t) => t.id) });
  }

  /* relógio dos blocos e das pausas */
  useEffect(() => {
    if (passo !== "bloco" && passo !== "pausa") return;
    const t = setInterval(() => {
      const r = Math.max(0, (fim.current - Date.now()) / 1000);
      setRestam(r);
      if (r <= 0) {
        clearInterval(t);
        if (passo === "bloco") {
          /* o bloco acabou: o carimbo ganha-se já, antes de qualquer pergunta */
          fecharBloco();
        } else {
          setBloco((b) => b + 1);
          setPrimeiraFeita(false);
          setPasso("bloco"); arrancarRelogio(duracao(listaT[bloco + 1]));
        }
      }
    }, 1000);
    return () => clearInterval(t);
  }, [passo, bloco, listaT.length]);

  /* Fecha o bloco: regista-o (começou e parou) e mostra o carimbo. */
  function fecharBloco() {
    const b = listaT[bloco];
    if (b) {
      atualizar((d) => {
        const ses = sessaoDe(d, data);
        const ja = ses.feitos || [];
        if (ja.some((x) => x.chave === b.chave)) return;
        d.sessoes = { ...d.sessoes, [data]: { ...ses, blocoAtual: bloco + 1,
          feitos: [...ja, { chave: b.chave, tpcId: b.tpcId, disciplinaId: b.disciplinaId,
                            parte: b.parte, de: b.de, resposta: null, porque: null,
                            ...(b.tipo ? { tipo: b.tipo, pausasCurtas: (ses.correcao && ses.correcao.pausas) || 0 } : {}) }] } };
      });
    }
    setPasso("carimbo");
  }
  /* o que a criança diz sobre o bloco que fechou; não muda nada no carimbo */
  function responderBloco(campos) {
    atualizar((d) => {
      const ses = sessaoDe(d, data);
      const l = [...(ses.feitos || [])];
      if (!l.length) return;
      l[l.length - 1] = { ...l[l.length - 1], ...campos };
      d.sessoes = { ...d.sessoes, [data]: { ...ses, feitos: l } };
    });
  }
  function seguir() {
    const b = listaT[bloco];
    const ultimo = bloco + 1 >= listaT.length;
    /* nível 3: acabados os blocos de trabalho, entrega-se ao adulto */
    if (ultimo && s.nivel === 3 && b && !b.tipo) { setPasso(cfg.conferir ? "conferir" : "entrega"); return; }
    if (ultimo) terminar();
    else { setPasso("pausa"); arrancarRelogio(cfg.pausa); }
  }
  /* o adulto assinalou correções: acrescenta-se um bloco de correção */
  function iniciarCorrecao() {
    if (!selCorr.length) return;
    const total = lista.length + 1;
    gravar({ correcao: { itens: selCorr, pausas: 0 }, planeados: total, blocos: total, semCorrecoes: false });
    setBloco(lista.length); setPrimeiraFeita(false); setPasso("bloco"); arrancarRelogio(cfg.blocoCorrecao || 10);
  }
  function semCorrecoes() { gravar({ semCorrecoes: true }); terminar(); }
  /* «preciso de uma pausa curta» no bloco de correção: não custa o carimbo e o
     tempo que faltava fica guardado */
  function recuperar() {
    resto.current = Math.max(restam, 30);
    gravar({ correcao: { ...(s.correcao || {}), pausas: ((s.correcao || {}).pausas || 0) + 1 } });
    setTreinoRecup([]); setPasso("recup");
  }
  function voltarDaRecuperacao() { arrancarRelogio(resto.current / 60); setPasso("bloco"); }

  function arrancarRelogio(minutos) {
    fim.current = Date.now() + minutos * 60000;
    setRestam(minutos * 60);
  }

  /* «Juntar» diz sempre o que falta. Não se escolhe uma disciplina por omissão:
     ficava registada uma disciplina que ninguém escolheu, e o Resumo diz em que
     disciplinas o trabalho para. */
  function juntarTpc() {
    if (!novo.disciplinaId) {
      setAviso("Falta escolher a disciplina — toca numa das de cima, e depois em Juntar.");
      return;
    }
    if (!novo.texto.trim()) {
      setAviso("Falta escrever o que é — por exemplo, uma cópia ou a ficha da página 12.");
      return;
    }
    setAviso("");
    guardarLista([...tpcs, normalizarTpc({ id: novoId(), disciplinaId: novo.disciplinaId,
                                           texto: novo.texto.trim() })]);
    /* a disciplina fica escolhida: pode haver várias coisas na mesma */
    setNovo((n) => ({ ...n, texto: "" }));
  }
  function juntarDisciplina() {
    const nome = outra.nome.trim();
    if (!nome) return;
    const existente = ativas.find((x) => x.nome.toLowerCase() === nome.toLowerCase());
    const id = existente ? existente.id : novoId();
    if (!existente) {
      atualizar((d) => {
        d.disciplinas = [...d.disciplinas, { id, nome, cor: CORES[d.disciplinas.length % CORES.length] }];
      });
    }
    setNovo((n) => ({ ...n, disciplinaId: id }));
    setOutra({ aberta: false, nome: "" });
    setAviso("");
  }
  /* Tocar outra vez no mesmo botão desfaz: o trabalho volta a «por arrumar». */
  function arrumar(id, modo) {
    guardarLista(tpcs.map((t) => {
      if (t.id !== id) return t;
      const novoModo = t.modo === modo ? undefined : modo;
      return { ...t, modo: novoModo, comApp: novoModo === "adulto", quisMostrar: false };
    }));
    setAvisoContinuar("");
  }
  function mudarPartes(id, n) {
    guardarLista(tpcs.map((t) => t.id === id ? { ...t, partes: n } : t));
  }
  function alternarMostrar(id) {
    guardarLista(tpcs.map((t) => t.id === id ? { ...t, quisMostrar: !t.quisMostrar } : t));
  }
  function tirar(id) { guardarLista(tpcs.filter((t) => t.id !== id)); }

  function comecar(previsao) {
    const agora = Date.now();
    const planeados = listaT.length;
    /* se saiu a meio e voltou, os blocos já fechados contam e retoma-se no seguinte */
    const jaFeitos = (s.feitos || []).filter((x) => listaT.some((b) => b.chave === x.chave));
    /* o tempo até começar conta desde o PRIMEIRO arranque do dia: sair a meio e
       voltar mais tarde não o empurra para a frente */
    gravar({ tpcs, comApp: escolhidos.map((t) => t.id), previsao,
             inicioEm: s.inicioEm || agora,
             ...(s.inicioEm ? {} : { horaCombinada: horaDoDia(dados, data) }),
             blocoMin: cfg.bloco, pausaMin: cfg.pausa,
             /* o nível e o mínimo ficam na sessão: mudá-los depois não reescreve o passado */
             nivel: [1, 2, 3].includes(cfg.nivel) ? cfg.nivel : 1, minimo: minimoDe(cfg, planeados), planeados,
             feitos: jaFeitos, blocos: planeados, blocoAtual: jaFeitos.length });
    const primeiro = listaT.findIndex((b) => !jaFeitos.some((x) => x.chave === b.chave));
    if (primeiro === -1) {
      if (cfg.nivel === 3 && !s.correcao && !s.semCorrecoes) setPasso(cfg.conferir ? "conferir" : "entrega");
      else terminar();
      return;
    }
    setBloco(primeiro); setPrimeiraFeita(false); setPasso("bloco"); arrancarRelogio(duracao(listaT[primeiro]));
  }

  function terminar() {
    setPasso("fim");
    atualizar((d) => {
      const base = sessaoDe(d, data);
      const f = base.feitos || [];
      /* o prémio abre se se chegou ao alvo do nível (mínimo, ou todos os blocos) */
      const alvo = alvoDaSessao(base);
      const ganhou = alvo > 0 && f.length >= alvo;
      /* a derivação mantém o Resumo antigo útil: «acabou tudo» = disse «acabei» em todos */
      const respondidos = f.length > 0 && f.every((x) => x.resposta);
      const algumMais = f.find((x) => x.resposta === "mais");
      const ses = { ...base, terminou: true, premio: ganhou,
        acabouTudo: respondidos ? !algumMais : base.acabouTudo,
        porque: (algumMais && algumMais.porque) || base.porque };
      d.sessoes = { ...d.sessoes, [data]: ses };
      /* UM carimbo por dia com prémio vai para o cartão grande */
      if (ganhou && !(d.cartao || []).some((c) => c.data === data)) {
        const disciplinaId = ((ses.tpcs || []).find((t) => t.comApp || t.modo === "adulto") || {}).disciplinaId || null;
        d.cartao = [...(d.cartao || []), { data, disciplinaId, aHoras: comecouAHoras(d, ses, data) }];
      }
    });
  }

  /* ---------- ecrãs ---------- */
  if (passo === "tpc") {
    if (!ativas.length) {
      return (
        <Envelope aoSair={aoSair} titulo="Trabalhos de hoje">
          <Vazio>Ainda não há disciplinas escritas. Escrevem-se na área dos adultos.</Vazio>
        </Envelope>
      );
    }
    const semAdulto = !escolhidos.length;
    const razao = tpcs.length
      ? "Para continuar, marca «Com adulto ao pé» em pelo menos uma coisa da tabela — é com essas que se fazem os blocos."
      : "Para continuar, escreve primeiro o que há para hoje.";
    const discSel = disciplinaPorId(dados, novo.disciplinaId);

    return (
      <Envelope aoSair={aoSair} titulo="Trabalhos de hoje">
        <div className="text-[14px] leading-relaxed text-sec">
          Escolhe a disciplina, escreve o que há para fazer — uma cópia, a ficha da página 12… — e
          toca em <span className="font-semibold text-texto">Juntar</span>. Pode haver várias coisas
          na mesma disciplina. Depois, na tabela, marca quem faz cada uma:{" "}
          <span className="font-semibold text-texto">por mim</span> ou{" "}
          <span className="font-semibold text-texto">com um adulto ao pé</span>. Só as que ficam com
          o adulto — as difíceis, as que costumas deixar para o fim — fazem a sessão com a app.
          Cada uma pode ter até <span className="font-semibold text-texto">3 partes</span>: cada
          parte é um bloco de tempo, e cada bloco dá um carimbo.
        </div>

        <Rotulo className="mt-5">Juntar o que há para fazer</Rotulo>
        <div className="mt-2 rounded-xl border p-3"
             style={{ borderColor: aviso ? TIJOLO : "#E2E7EF" }}>
          <div className="flex flex-wrap gap-1.5">
            {ativas.map((d) => (
              <button key={d.id} onClick={() => { setNovo((n) => ({ ...n, disciplinaId: d.id })); setAviso(""); }}
                className={"flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[13px] " +
                  (novo.disciplinaId === d.id ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                style={novo.disciplinaId === d.id ? { background: d.cor } : {}}>
                <Ponto cor={novo.disciplinaId === d.id ? "#fff" : d.cor} /> {d.nome}
              </button>
            ))}
            {cfg.criancaJuntaDisciplinas && !outra.aberta && (
              <button onClick={() => setOutra({ aberta: true, nome: "" })}
                className="rounded-full border border-contorno bg-sup px-2.5 py-1 text-[13px] text-sec">
                + Outra
              </button>
            )}
          </div>
          {outra.aberta && (
            <div className="mt-2 flex gap-2">
              <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
                placeholder="nome da disciplina" value={outra.nome}
                onChange={(e) => setOutra((o) => ({ ...o, nome: e.target.value }))}
                onKeyDown={(e) => { if (e.key === "Enter") juntarDisciplina(); }} />
              <Botao onClick={juntarDisciplina}>Pôr</Botao>
            </div>
          )}
          <div className="mt-3 text-[13px] text-sec">
            {discSel ? <><span className="font-semibold text-texto">{discSel.nome}</span> — o que tens para fazer?</>
                     : "Escolhe primeiro a disciplina."}
          </div>
          <div className="mt-1.5 flex gap-2">
            <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
              placeholder="o que é: uma cópia, a ficha da página 12…" value={novo.texto}
              onChange={(e) => { setNovo((n) => ({ ...n, texto: e.target.value })); setAviso(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") juntarTpc(); }} />
            <Botao onClick={juntarTpc}>Juntar</Botao>
          </div>
          {aviso && <div className="mt-2 text-[12px] leading-relaxed text-laranja">{aviso}</div>}
        </div>

        <Rotulo className="mt-6">O que há para fazer hoje</Rotulo>
        {!tpcs.length ? (
          <Vazio>Nada escrito ainda.</Vazio>
        ) : (
          <>
            <table className="mt-2 w-full text-left" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th className="text-[11px] uppercase tracking-[0.18em] text-rot" style={{ fontWeight: 400, paddingBottom: 6, paddingRight: 8 }}>O que é</th>
                  <th className="text-[11px] uppercase tracking-[0.18em] text-rot" style={{ fontWeight: 400, paddingBottom: 6 }}>Quem faz</th>
                </tr>
              </thead>
              <tbody>
                {tpcs.map((t) => {
                  const d = disciplinaPorId(dados, t.disciplinaId);
                  return (
                    <tr key={t.id} className="border-t border-contorno" style={{ verticalAlign: "top" }}>
                      <td className="py-2.5" style={{ paddingRight: 8 }}>
                        <div className="flex items-start gap-2">
                          <span className="mt-1.5"><Ponto cor={d ? d.cor : "#9FB6D0"} /></span>
                          <span className="min-w-0 flex-1" style={{ overflowWrap: "anywhere" }}>
                            <span className="block text-[14px] font-medium text-texto">{d ? d.nome : "—"}</span>
                            {t.texto && <span className="block text-[13px] text-sec">{t.texto}</span>}
                            {t.modo === "sozinha" && (
                              <button onClick={() => alternarMostrar(t.id)}
                                className="mt-1 text-[12px]" style={{ color: t.quisMostrar ? TIJOLO : "#6E86A6" }}>
                                {t.quisMostrar ? "✓ Quero mostrar" : "Quero mostrar"}
                              </button>
                            )}
                          </span>
                          <button className="px-1 text-[13px] text-magenta" aria-label="Tirar esta linha"
                                  onClick={() => tirar(t.id)}>×</button>
                        </div>
                      </td>
                      <td className="py-2.5" style={{ width: 120 }}>
                        <div className="space-y-1.5">
                          <button onClick={() => arrumar(t.id, "sozinha")}
                            className={"w-full rounded-lg border px-2 py-1.5 text-[13px] transicao " +
                              (t.modo === "sozinha" ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                            style={t.modo === "sozinha" ? { background: "#6E86A6" } : {}}>
                            Faço por mim
                          </button>
                          <button onClick={() => arrumar(t.id, "adulto")}
                            className={"w-full rounded-lg border px-2 py-1.5 text-[13px] transicao " +
                              (t.modo === "adulto" ? "border-transparent text-white" : "text-texto")}
                            style={t.modo === "adulto" ? { background: TIJOLO } : { borderColor: TIJOLO, background: TIJOLO + "12" }}>
                            Com adulto ao pé
                          </button>
                          {t.modo === "adulto" && (
                            <div>
                              <div className="text-[11px] text-rot">Em quantas partes?</div>
                              <div className="mt-1 flex gap-1">
                                {[1, 2, 3].map((n) => (
                                  <button key={n} onClick={() => mudarPartes(t.id, n)}
                                    aria-label={n === 1 ? "1 parte" : `${n} partes`}
                                    className={"flex-1 rounded-md border py-1 text-[13px] transicao " +
                                      (t.partes === n ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                                    style={t.partes === n ? { background: TIJOLO } : {}}>{n}</button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="border-t border-contorno text-[12px] text-sec" style={{ paddingTop: 8 }}>
              Faço por mim: {porMim.length} · Com adulto ao pé: {escolhidos.length} · Por escolher: {porArrumar.length}
            </div>
          </>
        )}

        {lista.length > 0 && (
          <div className="mt-3 rounded-xl bg-sup2 px-3 py-2.5 text-[13px] leading-relaxed text-texto">
            Hoje: <span className="font-semibold">{lista.length} {lista.length === 1 ? "bloco" : "blocos"}</span>.
            {" "}{textoPremio(cfg, lista.length)}
          </div>
        )}

        {lista.length >= 4 && (
          <div className="mt-3 rounded-xl bg-laranja/10 px-3 py-2.5 text-[12px] leading-relaxed text-laranja">
            Há {lista.length} blocos. A app é para a parte difícil, não para a tarde toda — com
            tantos blocos, a sessão fica longa e deixa de se cumprir.
          </div>
        )}

        <Botao tom="forte" className={"mt-5 w-full " + (semAdulto ? "opacity-40" : "")}
               onClick={() => { if (semAdulto) setAvisoContinuar(razao); else setPasso("mesa"); }}>
          Continuar
        </Botao>
        {semAdulto && (
          <div className={"mt-2 text-center text-[12px] leading-relaxed " + (avisoContinuar ? "text-laranja" : "text-rot")}>
            {razao}
          </div>
        )}
      </Envelope>
    );
  }

  if (passo === "mesa") {
    const pronto = mesa.length >= MESA.length;
    return (
      <Envelope aoSair={aoSair} titulo="Preparar a mesa">
        <div className="text-[14px] leading-relaxed text-sec">
          Isto leva um minuto e poupa vinte. Toca em cada coisa quando estiver feita.
        </div>
        <div className="mt-4 space-y-1.5">
          {MESA.map((m, i) => {
            const feito = mesa.includes(i);
            return (
              <button key={i} onClick={() => setMesa((l) => feito ? l.filter((x) => x !== i) : [...l, i])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
        <Botao tom="forte" className={"mt-6 w-full " + (pronto ? "" : "opacity-40")}
               disabled={!pronto} onClick={() => setPasso("previsao")}>Está tudo pronto</Botao>
      </Envelope>
    );
  }

  if (passo === "previsao") {
    const total = lista.length * dados.config.bloco + (lista.length - 1) * dados.config.pausa;
    return (
      <Envelope aoSair={aoSair} titulo="Antes de começar">
        <div className="text-center text-[19px] font-semibold text-texto">
          Achas que acabas dentro do tempo?
        </div>
        <div className="mt-1 text-center text-[13px] text-sec">
          {cfg.esconderTempo
            ? (lista.length === 1 ? "Um bloco." : `${lista.length} blocos.`)
            : <>
                {lista.length === 1 ? "Um bloco" : `${lista.length} blocos`} de {dados.config.bloco} minutos.
                {" "}Acaba por volta das {paraHora(agoraMinutos() + total)}.
              </>}
        </div>
        <div className="mt-2 text-center text-[13px] text-texto">
          {textoPremio(cfg, lista.length)}
        </div>
        <div className="mt-6 flex gap-3">
          {[["acaba", "👍", "Acho que sim"], ["nao", "🤔", "Não sei"]].map(([v, e, t]) => (
            <button key={v} onClick={() => comecar(v)}
              className="flex flex-1 flex-col items-center gap-2 rounded-2xl border border-contorno bg-sup py-6 transicao active:bg-sup2">
              <span className="text-[38px] leading-none">{e}</span>
              <span className="text-[14px] text-texto">{t}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 text-center text-[12px] leading-relaxed text-rot">
          Não há resposta certa e isto não conta para nada. É só para depois veres o que achavas.
        </div>
      </Envelope>
    );
  }

  if (passo === "bloco") {
    const t = listaT[bloco];
    const ehCorrecao = !!(t && t.tipo === "correcao");
    const d = t ? disciplinaPorId(dados, t.disciplinaId) : null;
    const cor = ehCorrecao ? "#7B5BD6" : (d ? d.cor : TIJOLO);
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-fundo">
        <div className="flex items-center justify-between px-4 pt-4">
          <button className="px-2 py-1 text-[13px] text-rot" onClick={aoSair}>Sair</button>
          <div className="text-[12px] text-sec">
            {listaT.length > 1 ? `Bloco ${bloco + 1} de ${listaT.length}` : "A trabalhar"}
          </div>
          <span className="w-10" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8">
          <Ponto cor={cor} className="h-4 w-4" />
          <div className="text-center">
            <div className="text-[26px] font-semibold text-texto">{ehCorrecao ? "A correção" : (d ? d.nome : "Trabalho")}</div>
            {ehCorrecao && (
              <div className="mt-1 text-[15px] text-sec">
                Corrige o que o adulto assinalou no papel.
                <div className="mt-2 text-[13px] text-rot" style={{ overflowWrap: "anywhere" }}>
                  {tpcs.filter((x) => (corr.itens || []).includes(x.id))
                        .map((x) => { const dd = disciplinaPorId(dados, x.disciplinaId); return (dd ? dd.nome : "—") + (x.texto ? " · " + x.texto : ""); }).join("  |  ")}
                </div>
              </div>
            )}
            {t && t.texto && <div className="mt-1 text-[15px] text-sec" style={{ overflowWrap: "anywhere" }}>{t.texto}</div>}
            {t && t.de > 1 && <div className="mt-1 text-[13px] text-rot">Parte {t.parte} de {t.de}</div>}
          </div>
          {dados.config.mostrarBarra && !cfg.esconderTempo && (
            <div className="w-full max-w-[320px]"><Barra fracao={restam / (duracao(t) * 60)} cor={cor} /></div>
          )}
          {cfg.primeiraAcao && !ehCorrecao && (
            <button onClick={() => setPrimeiraFeita(true)}
              className="w-full max-w-[320px] rounded-2xl border border-contorno bg-sup px-4 py-4 text-center transicao active:bg-sup2">
              <div className="text-[11px] uppercase tracking-[0.18em] text-rot">Para começar</div>
              <div className="mt-1 text-[16px] text-texto">{cfg.primeiraAcaoTexto || "Escrever a primeira linha"}</div>
              <div className="mt-2 text-[13px]" style={{ color: primeiraFeita ? "#12A594" : TIJOLO }}>
                {primeiraFeita ? "✓ Já fiz" : "Toca quando fizeres"}
              </div>
            </button>
          )}
        </div>

        <div className="px-6 pb-8">
          <Botao tom="forte" className="w-full" onClick={() => { fim.current = Date.now(); setRestam(0); }}>
            Parar este bloco
          </Botao>
          {ehCorrecao && (
            <Botao className="mt-2 w-full" onClick={recuperar}>Preciso de uma pausa curta</Botao>
          )}
          <div className="mt-3 text-center text-[12px] text-rot">
            Quando o tempo acabar, o bloco acaba — mesmo que a parte não esteja acabada.
          </div>
        </div>
      </div>
    );
  }

  /* O carimbo do bloco: ganha-se por ter começado e parado. A pergunta vem DEPOIS
     e não muda nada — as duas respostas estão bem. */
  if (passo === "carimbo") {
    const ult = feitos[feitos.length - 1] || {};
    const alvo = alvoDaSessao(s);
    const faltam = Math.max(0, alvo - feitos.length);
    const ultimo = bloco + 1 >= listaT.length;
    const total = Math.max(s.planeados || listaT.length, feitos.length);
    const podeParar = !ultimo && (s.nivel || 1) === 1 && feitos.length >= alvo;
    const aEntregar = ultimo && s.nivel === 3 && !ult.tipo;
    const dd = disciplinaPorId(dados, ult.disciplinaId);
    return (
      <Envelope aoSair={aoSair} titulo="Carimbo">
        <div className="text-center">
          <div className="text-[26px] font-semibold text-texto">Ganhaste um carimbo.</div>
          <div className="mt-1 text-[14px] text-sec">
            {ult.tipo ? "Começaste e paraste a correção." : `Começaste e paraste${dd ? ` em ${dd.nome}` : ""}.`} É isso que conta.
          </div>
        </div>
        <div className="mx-auto mt-5 max-w-[280px]">
          <CartaoCarimbos carimbos={feitos.map((f) => ({ disciplinaId: f.disciplinaId, aHoras: false }))}
                          total={total} dados={dados} animarUltimo />
        </div>
        <div className="mt-2 text-center text-[13px] text-sec">
          {feitos.length} de {total} {total === 1 ? "bloco" : "blocos"}
          {faltam > 0
            ? ` · faltam ${faltam} para abrir o prémio`
            : aEntregar ? " · falta entregar ao adulto" : " · já podes abrir o prémio de hoje"}
        </div>

        <div className="mt-7">
          <div className="text-center text-[17px] font-semibold text-texto">{ult.tipo ? "Como correu a correção?" : "Como correu esta parte?"}</div>
          <div className="mt-3 space-y-2">
            {[["acabei", ult.tipo ? "Acabei a correção" : "Acabei esta parte"], ["mais", "Preciso de mais tempo"]].map(([v, t]) => (
              <button key={v} onClick={() => responderBloco({ resposta: ult.resposta === v ? null : v,
                                                              porque: v === "mais" && ult.resposta !== v ? ult.porque : null })}
                className={"w-full rounded-xl border px-4 py-3 text-[15px] transicao " +
                  (ult.resposta === v ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                style={ult.resposta === v ? { background: TIJOLO } : {}}>{t}</button>
            ))}
          </div>
          <div className="mt-2 text-center text-[12px] leading-relaxed text-rot">
            As duas respostas estão bem e o carimbo já é teu. Responder é opcional.
          </div>
          {ult.resposta === "mais" && (
            <div className="mt-4">
              <div className="text-center text-[13px] text-sec">Se quiseres, diz porquê:</div>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {PORQUES.filter((p) => ult.tipo || p.id !== "corrigir").map((p) => (
                  <button key={p.id} onClick={() => responderBloco({ porque: ult.porque === p.id ? null : p.id })}
                    className={"rounded-full border px-3 py-1.5 text-[13px] transicao " +
                      (ult.porque === p.id ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                    style={ult.porque === p.id ? { background: "#6E86A6" } : {}}>{p.t}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        <Botao tom="forte" className="mt-7 w-full" onClick={seguir}>
          {aEntregar ? "Continuar: entregar ao adulto" : ultimo ? "Abrir o prémio de hoje" : "Continuar, depois da pausa"}
        </Botao>
        {podeParar && (
          <Botao className="mt-2 w-full" onClick={terminar}>Já chega por hoje — abrir o prémio</Botao>
        )}
      </Envelope>
    );
  }

  if (passo === "pausa") {
    return (
      <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-fundo">
        <div className="px-6 pt-8 text-center">
          <Rotulo>Pausa</Rotulo>
          {cfg.esconderTempo
            ? <div className="mt-2 text-[17px] text-sec">Quando a pausa acabar, o bloco recomeça.</div>
            : <div className="mt-2 text-[34px] font-semibold text-texto">{mmss(restam)}</div>}
        </div>
        <div className="mx-auto w-full max-w-[420px] px-6 py-6">
          <div className="rounded-2xl border border-contorno bg-sup p-4">
            <div className="text-[13px] font-semibold text-turquesa">Podes</div>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
              {PAUSA_PODE.map((x) => <div key={x} className="text-[13px] text-texto">· {x}</div>)}
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-contorno bg-sup p-4">
            <div className="text-[13px] font-semibold text-magenta">Não podes</div>
            <div className="mt-2 space-y-1">
              {PAUSA_NAO_PODE.map((x) => <div key={x} className="text-[13px] text-texto">· {x}</div>)}
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
            Um ecrã não descansa a atenção: captura-a. Depois de cinco minutos de vídeos, voltar
            custa muito mais do que depois de cinco minutos a andar pela cozinha.
          </div>
          <Botao className="mt-4 w-full" onClick={() => { fim.current = Date.now(); setRestam(0); }}>
            Voltar já ao trabalho
          </Botao>
        </div>
      </div>
    );
  }

  /* ---------- nível 3: conferir, entregar, assinalar, recuperar ---------- */
  if (passo === "conferir") {
    const PASSOS = ["Reli o que escrevi", "Comparei com o que era para fazer", "Pus uma marca onde fiquei com dúvida"];
    return (
      <Envelope aoSair={aoSair} titulo="Antes de entregar">
        <div className="text-[15px] leading-relaxed text-sec">
          Se quiseres, antes de entregar ao adulto. Isto não conta para nada: é só para ti.
        </div>
        <div className="mt-4 space-y-1.5">
          {PASSOS.map((m, i) => {
            const feito = conf.includes(i);
            return (
              <button key={i} onClick={() => setConf((l) => feito ? l.filter((x) => x !== i) : [...l, i])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
        <Botao tom="forte" className="mt-6 w-full" onClick={() => setPasso("entrega")}>Entregar ao adulto</Botao>
      </Envelope>
    );
  }

  if (passo === "entrega") {
    return (
      <Envelope aoSair={aoSair} titulo="Entregar ao adulto">
        <div className="text-center text-[22px] font-semibold text-texto">Agora o adulto olha.</div>
        <div className="mt-3 text-[15px] leading-relaxed text-sec">
          O adulto vê o que fizeste e assinala <span className="font-semibold text-texto">no papel</span> o
          que há para corrigir. Assinalar não é um castigo: é só uma marca. A app não sabe o que está
          certo ou errado.
        </div>
        <Botao tom="forte" className="mt-6 w-full" onClick={() => { setSelCorr([]); setPasso("correcoes"); }}>
          O adulto já assinalou: há correções
        </Botao>
        <Botao className="mt-2 w-full" onClick={semCorrecoes}>Não há nada a corrigir</Botao>
      </Envelope>
    );
  }

  if (passo === "correcoes") {
    return (
      <Envelope aoSair={aoSair} titulo="O que tem correções">
        <div className="text-[15px] leading-relaxed text-sec">
          Toca nos trabalhos que têm marcas no papel. Vão todos para o mesmo bloco de correção.
        </div>
        <div className="mt-4 space-y-2">
          {tpcs.map((t) => {
            const d = disciplinaPorId(dados, t.disciplinaId);
            const ligado = selCorr.includes(t.id);
            return (
              <button key={t.id} onClick={() => setSelCorr((l) => ligado ? l.filter((x) => x !== t.id) : [...l, t.id])}
                className="flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transicao"
                style={ligado ? { borderColor: TIJOLO, background: TIJOLO + "12" } : { borderColor: "#E2E7EF", background: "#fff" }}>
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white " +
                  (ligado ? "border-transparent" : "border-contorno")}
                  style={ligado ? { background: TIJOLO } : {}}>{ligado ? "✓" : ""}</span>
                <span className="min-w-0 flex-1" style={{ overflowWrap: "anywhere" }}>
                  <span className="block text-[14px] font-medium text-texto">{d ? d.nome : "—"}</span>
                  {t.texto && <span className="block text-[13px] text-sec">{t.texto}</span>}
                </span>
              </button>
            );
          })}
        </div>
        <Botao tom="forte" className={"mt-6 w-full " + (selCorr.length ? "" : "opacity-40")}
               onClick={iniciarCorrecao}>Corrigir agora</Botao>
        {!selCorr.length && <div className="mt-2 text-center text-[12px] text-rot">Escolhe pelo menos um trabalho.</div>}
        <button className="mt-3 block w-full py-2 text-center text-[13px] text-sec" onClick={() => setPasso("entrega")}>Voltar</button>
      </Envelope>
    );
  }

  if (passo === "recup") {
    const PASSOS = ["Reparei que me custa", "Respirei devagar três vezes", "Escolhi uma só coisa para corrigir"];
    return (
      <Envelope aoSair={aoSair} titulo="Uma pausa curta">
        <div className="text-[15px] leading-relaxed text-sec">
          É normal custar. Faz isto ao teu ritmo. Não custa o carimbo.
        </div>
        <div className="mt-4 space-y-1.5">
          {PASSOS.map((m, i) => {
            const feito = treinoRecup.includes(i);
            return (
              <button key={i} onClick={() => setTreinoRecup((l) => feito ? l.filter((x) => x !== i) : [...l, i])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
        <Botao tom="forte" className="mt-6 w-full" onClick={voltarDaRecuperacao}>Voltar à correção</Botao>
      </Envelope>
    );
  }

  return <Fim dados={dados} data={data} atualizar={atualizar} aoSair={aoSair} />;
}

function Envelope({ titulo, aoSair, children }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-fundo">
      <div className="sticky top-0 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
        <div className="text-[15px] font-semibold text-texto">{titulo}</div>
        <button className="px-2 py-1 text-[14px] text-sec" onClick={aoSair}>Sair</button>
      </div>
      <div className="mx-auto w-full max-w-[460px] px-4 py-5">{children}</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   O FIM
   A pergunta do porquê é À CRIANÇA e NÃO TEM CONSEQUÊNCIA NENHUMA. Se tivesse,
   tornava-se um formulário de desculpas e deixava de valer nada. E o carimbo
   já foi ganho antes de ela responder: não há veredicto de esforço, nem do
   adulto nem da app.
   -------------------------------------------------------------------------- */
const PORQUES = [
  { id: "dificil", t: "Era difícil" },
  { id: "muito", t: "Era muito" },
  { id: "comecar", t: "Custou-me começar" },
  { id: "corrigir", t: "Custou-me corrigir" },   // só no bloco de correção
];

function Carta({ carta, grande, podeTrocar, aoTrocar, cor, semMargem }) {
  return (
    <div className={(semMargem ? "" : "mt-6 ") + "w-full"}>
      <Rotulo className="text-center">{grande ? "O super prémio é" : "O prémio de hoje é"}</Rotulo>
      <div className="mt-3 rounded-3xl border-2 px-5 py-7 text-center subir"
           style={{ borderColor: cor, background: cor + "12" }}>
        <div className="text-[19px] font-semibold leading-snug text-texto">{carta.t}</div>
        <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-rot">{FAMILIAS[carta.f]}</div>
      </div>
      {podeTrocar ? (
        <button onClick={aoTrocar} className="mt-3 block w-full py-2 text-center text-[13px] text-sec">
          Adulto: tirar outra carta
        </button>
      ) : (
        <div className="mt-3 text-center text-[12px] text-rot">É esta.</div>
      )}
    </div>
  );
}

function Fim({ dados, data, atualizar, aoSair }) {
  const s = sessaoDe(dados, data);
  const cartao = dados.cartao || [];
  const cheio = cartao.length >= dados.config.carimbosPorCartao;
  const [cartaGrande, setCartaGrande] = useState(null);
  const [trocasGrande, setTrocasGrande] = useState(0);
  const tirou = useRef(false);
  /* o que a criança marcou «quero mostrar»: fica no ecrã dela e só aqui —
     não vai para o Resumo, porque o que ela escreve é dela */
  const paraMostrar = (s.tpcs || []).filter((t) => t.modo === "sozinha" && t.quisMostrar);

  /* tira a carta do dia uma vez */
  useEffect(() => {
    if (s.carta || tirou.current) return;
    tirou.current = true;
    if (s.premio === false) return;      // o prémio não abriu nesta sessão
    atualizar((d) => {
      const c = tirarCarta(d, false, cartasRecentes(d, data));
      if (!c) return;
      const usadas = [...(d.baralho.pequenoUsadas || []), c.id];
      const baralho = baralhoDe(d, false);
      d.baralho = { ...d.baralho, pequenoUsadas: usadas.length >= baralho.length ? [] : usadas };
      d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), carta: c } };
    });
  }, []);

  /* se o cartão ficou cheio, tira a carta grande e recomeça o cartão */
  /* A carta é escolhida FORA do mutador: o mutador de `atualizar` corre dentro
     do setState e só é executado no render seguinte, por isso um valor
     atribuído lá dentro chega vazio a quem o lê logo a seguir. */
  useEffect(() => {
    if (!cheio || cartaGrande) return;
    const c = tirarCarta(dados, true, ((dados.cartoesCompletos || []).slice(-1)[0] || {}).premioId);
    if (!c) return;
    setCartaGrande(c);
    atualizar((d) => {
      const usadas = [...(d.baralho.grandeUsadas || []), c.id];
      const baralho = baralhoDe(d, true);
      d.baralho = { ...d.baralho, grandeUsadas: usadas.length >= baralho.length ? [] : usadas };
      d.cartoesCompletos = [...(d.cartoesCompletos || []), { data, premio: c.t, premioId: c.id }];
      d.cartao = [];
    });
  }, [cheio]);

  function trocarPequena() {
    atualizar((d) => {
      const atual = sessaoDe(d, data);
      const c = tirarCarta(d, false, [...cartasRecentes(d, data), atual.carta && atual.carta.id]);
      if (!c) return;
      d.baralho = { ...d.baralho, pequenoUsadas: [...(d.baralho.pequenoUsadas || []), c.id] };
      d.sessoes = { ...d.sessoes, [data]: { ...atual, carta: c, trocas: (atual.trocas || 0) + 1 } };
    });
  }
  function trocarGrande() {
    const c = tirarCarta(dados, true, cartaGrande && cartaGrande.id);
    if (!c) return;
    setCartaGrande(c); setTrocasGrande((n) => n + 1);
    atualizar((d) => {
      d.baralho = { ...d.baralho, grandeUsadas: [...(d.baralho.grandeUsadas || []), c.id] };
      d.cartoesCompletos = d.cartoesCompletos.map((x, i) =>
        i === d.cartoesCompletos.length - 1 ? { ...x, premio: c.t, premioId: c.id } : x);
    });
  }
  function responder(campos) {
    atualizar((d) => { d.sessoes = { ...d.sessoes, [data]: { ...sessaoDe(d, data), ...campos } }; });
  }

  const carimbosMostrar = cartaGrande ? Array.from({ length: dados.config.carimbosPorCartao },
    (_, i) => ({ disciplinaId: null, aHoras: false })) : cartao;

  /* Sessões feitas antes da 1.3 não têm blocos registados e mantêm o fim antigo. */
  const feitos = s.feitos || [];
  const comBlocos = feitos.length > 0;
  /* a festa muda de dia para dia */
  const simbolos = CHUVAS[Object.values(dados.sessoes || {}).filter((x) => x.terminou).length % CHUVAS.length];
  const [grandeAberta, setGrandeAberta] = useState(false);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-fundo">
      <div className="mx-auto w-full max-w-[460px] px-5 py-8">
        <div className="text-center">
          <div className="text-[26px] font-semibold text-texto">
            {comBlocos ? (s.premio === false ? "Por hoje ficamos aqui." : "Conseguiste!") : "Acabou o tempo."}
          </div>
          <div className="mt-1.5 text-[15px] text-sec">
            {comBlocos
              ? `Começaste e paraste ${feitos.length} ${feitos.length === 1 ? "bloco" : "blocos"}${s.planeados ? ` de ${s.planeados}` : ""}. Isso é que conta.`
              : "Cumpriste o combinado: começaste e paraste. Isso é que conta."}
          </div>
        </div>

        {comBlocos && (
          <div className="mt-6">
            <Rotulo className="text-center">Os carimbos de hoje</Rotulo>
            <div className="mx-auto mt-3 max-w-[280px]">
              <CartaoCarimbos carimbos={feitos.map((f) => ({ disciplinaId: f.disciplinaId, aHoras: false }))}
                              total={Math.max(s.planeados || 0, feitos.length)} dados={dados} />
            </div>
          </div>
        )}

        <div className="mt-7">
          <Rotulo className="text-center">O teu cartão</Rotulo>
          <div className="mx-auto mt-3 max-w-[280px]">
            <CartaoCarimbos carimbos={carimbosMostrar} total={dados.config.carimbosPorCartao} dados={dados} />
          </div>
          <div className="mt-2 text-center text-[13px] text-sec">
            {cartaGrande ? "O cartão ficou cheio." : `${cartao.length} de ${dados.config.carimbosPorCartao} carimbos`}
          </div>
        </div>

        {!comBlocos && s.acabouTudo === null ? (
          <div className="mt-8">
            <div className="text-center text-[17px] font-semibold text-texto">Acabaste tudo?</div>
            <div className="mt-3 flex gap-3">
              <Botao tom="forte" className="flex-1" onClick={() => responder({ acabouTudo: true })}>Sim</Botao>
              <Botao className="flex-1" onClick={() => responder({ acabouTudo: false })}>Ainda não</Botao>
            </div>
          </div>
        ) : !comBlocos && s.acabouTudo === false && !s.porque ? (
          <div className="mt-8">
            <div className="text-center text-[17px] font-semibold text-texto">Ficou por acabar porquê?</div>
            <div className="mt-3 space-y-2">
              {PORQUES.map((p) => (
                <Botao key={p.id} className="w-full" onClick={() => responder({ porque: p.id })}>{p.t}</Botao>
              ))}
            </div>
            <div className="mt-3 text-center text-[12px] leading-relaxed text-rot">
              Isto não muda nada no cartão — o carimbo já é teu. É só para se perceber o que ajuda.
            </div>
          </div>
        ) : (
          <>
            {s.carta && (
              <Revelacao rotulo="O prémio de hoje" cor={TIJOLO} simbolos={simbolos} jaAberta={!!s.revelada}
                         aoAbrir={() => responder({ revelada: true })}>
                <Carta carta={s.carta} cor={TIJOLO} podeTrocar={(s.trocas || 0) < 1}
                       aoTrocar={trocarPequena} />
              </Revelacao>
            )}
            {s.premio === false && (
              <div className="mt-6 rounded-2xl bg-sup2 px-4 py-4 text-center text-[14px] leading-relaxed text-sec">
                Hoje o prémio não abriu. Amanhã há outro dia, e o cartão não perdeu nada.
              </div>
            )}
            {cartaGrande && (
              <Revelacao rotulo="O super prémio" cor="#D9A008" simbolos={CHUVAS[(CHUVAS.indexOf(simbolos) + 1) % CHUVAS.length]}
                         jaAberta={false} aoAbrir={() => setGrandeAberta(true)}>
                <Carta carta={cartaGrande} grande cor="#D9A008" podeTrocar={trocasGrande < 1}
                       aoTrocar={trocarGrande} />
              </Revelacao>
            )}
            {paraMostrar.length > 0 && (
              <div className="mt-6 rounded-2xl border border-contorno bg-sup px-4 py-3">
                <Rotulo>Quero mostrar</Rotulo>
                <div className="mt-1.5 space-y-1">
                  {paraMostrar.map((t) => {
                    const dd = disciplinaPorId(dados, t.disciplinaId);
                    return (
                      <div key={t.id} className="text-[14px] text-texto">
                        {dd ? dd.nome : "—"}{t.texto ? " · " + t.texto : ""}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <Botao tom="forte" className="mt-7 w-full" onClick={aoSair}>Fechar</Botao>
          </>
        )}

        <Assinatura className="mt-8" />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   COMO FUNCIONA — para a criança
   É o momento de treino: explica, em comportamentos, como se trabalha num bloco.
   A app ENSINA isto, não o MEDE: ninguém é avaliado por fazer o treino, e o
   nível 2 só se abre depois de a criança o ter visto.
   -------------------------------------------------------------------------- */
const PASSOS_CRIANCA = [
  { t: "O que vais fazer",
    c: "Escreves o que tens para fazer hoje. Depois escolhes o que fazes por ti e o que fazes com um adulto ao pé. É com o adulto que usas esta app." },
  { t: "Partes e blocos",
    c: "Cada coisa que fazes com o adulto pode ter 1, 2 ou 3 partes. Cada parte é um bloco de tempo, e depois de cada bloco há uma pausa." },
  { t: "Como se trabalha num bloco",
    c: "O material à frente. A caneta na mão. Só esta parte, mais nada. Se te perderes ou não percebes, dizes «preciso de ajuda» — isso também é trabalhar neste bloco. Não precisas de acabar." },
  { t: "Treino de um minuto", treino: true,
    c: "Experimenta agora, sem tempo e sem ninguém a avaliar. Toca em cada coisa quando a fizeres." },
  { t: "O carimbo",
    c: "No fim de cada bloco ganhas um carimbo. Ganhas por teres começado e por teres parado quando o tempo acabou — mesmo que a parte não esteja acabada. Depois dizes como correu: «Acabei esta parte» ou «Preciso de mais tempo». As duas estão bem." },
  { t: "O prémio",
    c: "Quando tiveres os blocos combinados para hoje, abres o prémio do dia. Nunca é igual ao de ontem e é sempre tempo com um adulto." },
];
const TREINO = [
  "Pôr o material à minha frente",
  "Pegar na caneta",
  "Ler o que é para fazer",
  "Dizer em voz alta a primeira coisa que vou fazer",
];

function ComoFunciona({ aoFechar }) {
  const [i, setI] = useState(0);
  const [feitas, setFeitas] = useState([]);
  const p = PASSOS_CRIANCA[i];
  const ultimo = i === PASSOS_CRIANCA.length - 1;
  return (
    <Envelope aoSair={() => aoFechar(false)} titulo="Como funciona">
      <div className="flex justify-center gap-1.5">
        {PASSOS_CRIANCA.map((_, k) => (
          <span key={k} className="h-2 w-2 rounded-full"
                style={{ background: k === i ? TIJOLO : "#E2E7EF" }} />
        ))}
      </div>
      <div className="mt-6 text-center text-[11px] uppercase tracking-[0.18em] text-rot">
        {i + 1} de {PASSOS_CRIANCA.length}
      </div>
      <div className="mt-2 text-center text-[22px] font-semibold text-texto">{p.t}</div>
      <div className="mt-3 text-center text-[16px] leading-relaxed text-texto">{p.c}</div>
      {p.treino && (
        <div className="mt-4 space-y-1.5">
          {TREINO.map((m, k) => {
            const feito = feitas.includes(k);
            return (
              <button key={k} onClick={() => setFeitas((l) => feito ? l.filter((x) => x !== k) : [...l, k])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
      )}
      <div className="mt-8 flex gap-3">
        {i > 0 && <Botao className="flex-1" onClick={() => setI(i - 1)}>Anterior</Botao>}
        {ultimo
          ? <Botao tom="forte" className="flex-1" onClick={() => aoFechar(true)}>Percebi</Botao>
          : <Botao tom="forte" className="flex-1" onClick={() => setI(i + 1)}>Seguinte</Botao>}
      </div>
      <Assinatura className="mt-8" />
    </Envelope>
  );
}

/* --------------------------------------------------------------------------
   A CORREÇÃO — para a criança (nível 3)
   Momento de treino antes do nível 3: como se recebe uma correção sem se
   desorganizar. Descreve comportamentos; ninguém é avaliado por o ver.
   -------------------------------------------------------------------------- */
const PASSOS_CORRECAO = [
  { t: "Depois de fazeres, alguém olha",
    c: "Quando acabas os blocos, o adulto olha para o que fizeste e assinala no papel o que há para corrigir. Corrigir faz parte de qualquer trabalho, para toda a gente." },
  { t: "Assinalar não é um castigo",
    c: "O adulto só põe uma marca. Não está a dizer que estás mal. E a app não sabe o que está certo ou errado: quem assinala é o adulto, no papel." },
  { t: "Se custar", treino: true,
    c: "É normal custar. Quando custar, podes tocar em «Preciso de uma pausa curta». Experimenta agora, sem tempo e sem ninguém a avaliar:" },
  { t: "O carimbo da correção",
    c: "A correção é um bloco como os outros, mais curto. Ganhas o carimbo por teres começado e parado, não por teres corrigido tudo. Se precisares de mais tempo, está bem." },
];
const TREINO_RECUP = ["Reparei que me custa", "Respirei devagar três vezes", "Escolhi uma só coisa para corrigir"];

function ComoCorrigir({ aoFechar }) {
  const [i, setI] = useState(0);
  const [feitas, setFeitas] = useState([]);
  const p = PASSOS_CORRECAO[i];
  const ultimo = i === PASSOS_CORRECAO.length - 1;
  return (
    <Envelope aoSair={() => aoFechar(false)} titulo="A correção">
      <div className="flex justify-center gap-1.5">
        {PASSOS_CORRECAO.map((_, k) => (
          <span key={k} className="h-2 w-2 rounded-full" style={{ background: k === i ? TIJOLO : "#E2E7EF" }} />
        ))}
      </div>
      <div className="mt-6 text-center text-[11px] uppercase tracking-[0.18em] text-rot">{i + 1} de {PASSOS_CORRECAO.length}</div>
      <div className="mt-2 text-center text-[22px] font-semibold text-texto">{p.t}</div>
      <div className="mt-3 text-center text-[16px] leading-relaxed text-texto">{p.c}</div>
      {p.treino && (
        <div className="mt-4 space-y-1.5">
          {TREINO_RECUP.map((m, k) => {
            const feito = feitas.includes(k);
            return (
              <button key={k} onClick={() => setFeitas((l) => feito ? l.filter((x) => x !== k) : [...l, k])}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transicao active:bg-sup2">
                <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-[13px] text-white transicao " +
                  (feito ? "border-transparent" : "border-contorno")}
                  style={feito ? { background: TIJOLO } : {}}>{feito ? "✓" : ""}</span>
                <span className={"text-[15px] " + (feito ? "text-rot line-through" : "text-texto")}>{m}</span>
              </button>
            );
          })}
        </div>
      )}
      <div className="mt-8 flex gap-3">
        {i > 0 && <Botao className="flex-1" onClick={() => setI(i - 1)}>Anterior</Botao>}
        {ultimo
          ? <Botao tom="forte" className="flex-1" onClick={() => aoFechar(true)}>Percebi</Botao>
          : <Botao tom="forte" className="flex-1" onClick={() => setI(i + 1)}>Seguinte</Botao>}
      </div>
      <Assinatura className="mt-8" />
    </Envelope>
  );
}

/* --------------------------------------------------------------------------
   VISTA DA CRIANÇA
   -------------------------------------------------------------------------- */
function VistaCrianca({ dados, data, aoComecar, aoAdultos, aoComoFunciona, aoCorrecao }) {
  const s = sessaoDe(dados, data);
  const cartao = dados.cartao || [];
  const feito = s.terminou;
  const feitosHoje = s.feitos || [];

  return (
    <div className="px-5 py-6">
      {!dados.disciplinas.length ? (
        <Cartao className="px-5 py-6 text-center">
          <div className="text-[16px] text-texto">Ainda não há disciplinas escritas.</div>
          <div className="mt-1.5 text-[13px] text-sec">Escrevem-se na área dos adultos, na consulta.</div>
          <Botao tom="forte" className="mt-4 w-full" onClick={aoAdultos}>Área dos adultos</Botao>
        </Cartao>
      ) : (
        <button onClick={aoComecar}
          className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 px-6 py-9 transicao active:scale-[0.98]"
          style={{ borderColor: TIJOLO, background: TIJOLO + "0F" }}>
          <Desenho tamanho={64} />
          <div className="text-[22px] font-semibold text-texto">
            {feito ? "Já está feito hoje" : "Começar"}
          </div>
          {!feito && (
            <div className="text-[13px] text-sec">
              {horaDoDia(dados, data) ? `Combinado para as ${horaDoDia(dados, data)}` : "Hoje não há hora combinada"}
            </div>
          )}
        </button>
      )}

      <button onClick={aoComoFunciona} className="mt-3 block w-full py-1.5 text-center text-[13px] text-sec">
        Como funciona
      </button>
      {dados.config.nivel === 3 && (
        <button onClick={aoCorrecao} className="block w-full py-1 text-center text-[13px] text-sec">A correção</button>
      )}

      {s.planeados > 0 && (
        <div className="mt-5">
          <Rotulo>Os carimbos de hoje</Rotulo>
          <div className="mt-3 max-w-[280px]">
            <CartaoCarimbos carimbos={feitosHoje.map((f) => ({ disciplinaId: f.disciplinaId, aHoras: false }))}
                            total={Math.max(s.planeados, feitosHoje.length)} dados={dados} />
          </div>
          <div className="mt-2 text-[13px] text-sec">
            {feitosHoje.length} de {Math.max(s.planeados, feitosHoje.length)} {s.planeados === 1 ? "bloco" : "blocos"}.
          </div>
        </div>
      )}

      <div className="mt-6">
        <Rotulo>O teu cartão</Rotulo>
        <div className="mt-3"><CartaoCarimbos carimbos={cartao} total={dados.config.carimbosPorCartao} dados={dados} /></div>
        <div className="mt-2 text-[13px] text-sec">
          {cartao.length} de {dados.config.carimbosPorCartao} carimbos.
          {cartao.length < dados.config.carimbosPorCartao && " Quando o cartão ficar cheio, há um super prémio."}
        </div>
      </div>

      {(dados.cartoesCompletos || []).length > 0 && (
        <div className="mt-7">
          <Rotulo>Os cartões que já encheste</Rotulo>
          <div className="mt-2 space-y-1.5">
            {[...dados.cartoesCompletos].reverse().slice(0, 6).map((c, i) => (
              <div key={i} className="rounded-xl bg-sup2 px-3 py-2">
                <div className="text-[13px] text-texto">{c.premio}</div>
                <div className="text-[11px] text-rot">{dataPorExtenso(c.data)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={aoAdultos} className="mt-7 block w-full py-2 text-center text-[12px] text-rot">
        Área dos adultos
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------------
   RESUMO
   O melhor dado desta ferramenta é o TEMPO ATÉ COMEÇAR, e deriva-se sozinho:
   é a distância entre a hora combinada e a hora a que o primeiro bloco arrancou.
   Zero carga para a família.

   Um sinal que a app não pode dar e a psicóloga pode: uma criança que
   sistematicamente não acaba dentro do tempo pode estar com dificuldade de
   aprendizagem, não com falta de vontade. A app nunca o diz.
   -------------------------------------------------------------------------- */
function sessoesFeitas(dados, hoje) {
  return Object.keys(dados.sessoes || {})
    .filter((d) => d <= hoje && dados.sessoes[d].inicioEm)
    .sort();
}

function mediana(l) {
  if (!l.length) return null;
  const s = [...l].sort((a, b) => a - b), m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function gerarResumo(dados, hoje) {
  const L = [];
  const nome = (dados.config.nome || "").trim();
  L.push("OS TRABALHOS DE CASA — RESUMO");
  if (nome) L.push(`De ${nome}.`);
  L.push(`Gerado a ${dataPorExtenso(hoje)}. Registos desde ${dataPorExtenso(dados.criadoEm || hoje)}.`);
  L.push("");

  const dias = sessoesFeitas(dados, hoje);
  const abertas = Object.keys(dados.aberturas || {}).filter((d) => d < hoje);

  L.push("SESSÕES");
  if (!dias.length) {
    L.push("Ainda não há sessões registadas.");
  } else {
    const ateAoFim = dias.filter((d) => dados.sessoes[d].terminou).length;
    const nDias = abertas.length || dias.length;
    L.push(`${dias.length === 1 ? "Foi feita 1 sessão" : `Foram feitas ${dias.length} sessões`} em ${nDias} ${nDias === 1 ? "dia" : "dias"} em que a app foi aberta.`);
    L.push(`Chegaram ao fim ${ateAoFim} de ${dias.length}.`);
    /* cada sessão guarda os minutos que valiam quando arrancou */
    const blocos = [...new Set(dias.map((d) => dados.sessoes[d].blocoMin || dados.config.bloco))].sort((a, b) => a - b);
    const pausas = [...new Set(dias.map((d) => dados.sessoes[d].pausaMin || dados.config.pausa))].sort((a, b) => a - b);
    const faixa = (l) => l.length === 1 ? `${l[0]}` : `entre ${l[0]} e ${l[l.length - 1]}`;
    L.push(`Blocos de ${faixa(blocos)} minutos, com pausas de ${faixa(pausas)}.`);
  }
  L.push("");

  if (dias.length) {
    /* só entram as sessões de dias com hora combinada */
    const comHora = dias.filter((d) => horaDaSessao(dados, dados.sessoes[d], d));
    L.push("TEMPO ATÉ COMEÇAR");
    if (!comHora.length) {
      L.push("Nenhuma destas sessões foi num dia com hora combinada.");
    } else {
      const horas = [...new Set(comHora.map((d) => horaDaSessao(dados, dados.sessoes[d], d)))];
      L.push(horas.length === 1
        ? `Hora combinada: ${horas[0]}.`
        : "Hora combinada: " + ORDEM_DIAS.filter((k) => (dados.config.horasPorDia || {})[k])
            .map((k) => `${NOME_DIA[k]} ${dados.config.horasPorDia[k]}`).join(", ") + ".");
      const atrasos = comHora.map((d) => {
        const s = dados.sessoes[d];
        const i = new Date(s.inicioEm);
        return (i.getHours() * 60 + i.getMinutes()) - emMinutos(horaDaSessao(dados, s, d));
      });
      const med = mediana(atrasos);
      L.push(med <= 0
        ? `Costuma começar à hora ou antes (mediana de ${Math.abs(med)} minutos antes).`
        : `Mediana de ${med} minutos depois da hora combinada.`);
      const aHoras = comHora.filter((d) => comecouAHoras(dados, dados.sessoes[d], d)).length;
      L.push(`Começou dentro dos quinze minutos combinados em ${aHoras} de ${comHora.length} sessões com hora combinada.`);
      if (comHora.length < dias.length) {
        L.push(`(${dias.length - comHora.length} sessões foram em dias sem hora combinada e não entram nesta conta.)`);
      }
    }
    L.push("");

    /* Blocos e prémio: a partir da 1.3 cada bloco fechado fica registado. */
    const comBlocos = dias.filter((d) => (dados.sessoes[d].feitos || []).length > 0);
    if (comBlocos.length) {
      const S = (d) => dados.sessoes[d];
      const planeados = comBlocos.reduce((n, d) => n + (S(d).planeados || 0), 0);
      const fechados = comBlocos.reduce((n, d) => n + S(d).feitos.length, 0);
      const n2 = comBlocos.filter((d) => S(d).nivel === 2).length;
      const n3 = comBlocos.filter((d) => S(d).nivel === 3).length;
      const n1 = comBlocos.length - n2 - n3;
      const premios = comBlocos.filter((d) => S(d).premio === true).length;
      L.push("BLOCOS E PRÉMIO");
      L.push(`Em ${comBlocos.length} ${comBlocos.length === 1 ? "sessão" : "sessões"} com blocos registados, a criança começou e fechou ${fechados} de ${planeados} blocos planeados.`);
      L.push(`Nível 1 (mínimo de blocos): ${n1} ${n1 === 1 ? "sessão" : "sessões"}. Nível 2 (todos os blocos planeados): ${n2} ${n2 === 1 ? "sessão" : "sessões"}. Nível 3 (com correção): ${n3} ${n3 === 1 ? "sessão" : "sessões"}.`);
      L.push(`O prémio abriu em ${premios} de ${comBlocos.length} ${comBlocos.length === 1 ? "sessão" : "sessões"}.`);
      const todos = comBlocos.flatMap((d) => S(d).feitos);
      const acabei = todos.filter((f) => f.resposta === "acabei").length;
      const mais = todos.filter((f) => f.resposta === "mais").length;
      const semResp = todos.length - acabei - mais;
      L.push(`Em ${todos.length} blocos fechados, a criança disse «acabei esta parte» em ${acabei}, «preciso de mais tempo» em ${mais}` +
             (semResp ? ` e não respondeu em ${semResp}.` : "."));
      if (mais) {
        const c = {};
        todos.filter((f) => f.resposta === "mais" && f.porque).forEach((f) => { c[f.porque] = (c[f.porque] || 0) + 1; });
        const ditos = PORQUES.filter((p) => c[p.id]).map((p) => `${p.t.toLowerCase()} ${c[p.id]}`);
        if (ditos.length) L.push("Quando disse que precisava de mais tempo e quis explicar: " + ditos.join(", ") + ".");
      }
      const porDisc = {};
      todos.forEach((f) => {
        const x = disciplinaPorId(dados, f.disciplinaId);
        if (!x) return;
        const o = porDisc[x.nome] || (porDisc[x.nome] = { total: 0, mais: 0 });
        o.total += 1; if (f.resposta === "mais") o.mais += 1;
      });
      const ordD = Object.entries(porDisc).filter(([, o]) => o.mais > 0).sort((a, b) => b[1].mais - a[1].mais).slice(0, 3);
      if (ordD.length) {
        L.push("Onde disse mais vezes que precisava de mais tempo: " +
          ordD.map(([n, o]) => `${n} (${o.mais} de ${o.total} blocos)`).join(", ") + ".");
      }
      L.push("(O carimbo de cada bloco ganha-se por começar e parar, nunca por acabar. A resposta é o que a criança disse, não uma medida do que consegue fazer.)");
      L.push("");

      /* nível 3: só o que a app sabe — blocos de correção e pausas pedidas. Não sabe o
         que estava errado nem quantas correções havia: o adulto assinala no papel. */
      const corrs = todos.filter((f) => f.tipo === "correcao");
      const sessCorr = comBlocos.filter((d) => S(d).feitos.some((f) => f.tipo === "correcao"));
      const entreguesSem = comBlocos.filter((d) => S(d).nivel === 3 && S(d).semCorrecoes).length;
      if (n3) {
        L.push("A CORREÇÃO");
        L.push(`Em ${n3} ${n3 === 1 ? "sessão" : "sessões"} do nível 3, houve bloco de correção em ${sessCorr.length} e o adulto não assinalou correções em ${entreguesSem}.`);
        if (corrs.length) {
          const mais = corrs.filter((f) => f.resposta === "mais").length;
          const acab = corrs.filter((f) => f.resposta === "acabei").length;
          L.push(`A criança começou e fechou ${corrs.length} ${corrs.length === 1 ? "bloco de correção" : "blocos de correção"}: disse «acabei a correção» em ${acab} e «preciso de mais tempo» em ${mais}.`);
          const comPausa = corrs.filter((f) => (f.pausasCurtas || 0) > 0).length;
          L.push(`Pediu uma pausa curta durante a correção em ${comPausa} de ${corrs.length} blocos.`);
          const custou = corrs.filter((f) => f.porque === "corrigir").length;
          if (custou) L.push(`Quando quis explicar, disse «custou-me corrigir» em ${custou} dos blocos.`);
        }
        L.push("(A app não sabe o que estava certo ou errado nem quantas correções havia: quem as assinala é o adulto, no papel. Pedir uma pausa curta é a criança a usar uma estratégia, não uma medida de dificuldade.)");
        L.push("");
      }
    }

    const comPergunta = dias.filter((d) => dados.sessoes[d].acabouTudo !== null && dados.sessoes[d].acabouTudo !== undefined);
    const naoAcabou = comPergunta.filter((d) => dados.sessoes[d].acabouTudo === false);
    if (comPergunta.length) L.push("O QUE FICOU POR ACABAR");
    if (comPergunta.length) L.push(`Ficou trabalho por acabar em ${naoAcabou.length} de ${comPergunta.length} ${comPergunta.length === 1 ? "sessão com resposta" : "sessões com resposta"}.`);
    if (naoAcabou.length) {
      const c = {};
      naoAcabou.forEach((d) => { const p = dados.sessoes[d].porque; if (p) c[p] = (c[p] || 0) + 1; });
      const ditos = PORQUES.filter((p) => c[p.id]).map((p) => `${p.t.toLowerCase()} ${c[p.id]}`);
      if (ditos.length) L.push("O que a criança disse: " + ditos.join(", ") + ".");
      const porDisc = {};
      naoAcabou.forEach((d) => {
        (dados.sessoes[d].tpcs || []).filter((t) => t.comApp || t.modo === "adulto").forEach((t) => {
          const x = disciplinaPorId(dados, t.disciplinaId);
          if (x) porDisc[x.nome] = (porDisc[x.nome] || 0) + 1;
        });
      });
      const ord = Object.entries(porDisc).sort((a, b) => b[1] - a[1]).slice(0, 3);
      if (ord.length) {
        L.push("Disciplinas feitas com um adulto ao pé nessas sessões: " + ord.map(([n, k]) => `${n} ${k}x`).join(", ") + ".");
        L.push("(Quando há mais de um bloco na sessão, não se sabe qual deles ficou por acabar.)");
      }
    }
    L.push("");

    /* Como a criança arrumou os trabalhos do dia. É um padrão do que ela escolheu,
       não um veredicto: não diz se fez bem nem o que era capaz de fazer por si. */
    const itens = [];
    dias.forEach((d) => (dados.sessoes[d].tpcs || []).map(normalizarTpc).forEach((t) => {
      if (t.modo) itens.push(t);
    }));
    if (itens.length) {
      const porSi = itens.filter((t) => t.modo === "sozinha").length;
      const comAdulto = itens.filter((t) => t.modo === "adulto").length;
      L.push("COMO ARRUMOU OS TRABALHOS");
      L.push(`Entre os ${itens.length} trabalhos que escreveu nestas sessões e arrumou numa das duas listas: ${porSi} para fazer por si, ${comAdulto} com um adulto ao pé.`);
      const disc = {};
      itens.forEach((t) => {
        const x = disciplinaPorId(dados, t.disciplinaId);
        if (!x) return;
        const o = disc[x.nome] || (disc[x.nome] = { total: 0, adulto: 0 });
        o.total += 1; if (t.modo === "adulto") o.adulto += 1;
      });
      const ordD = Object.entries(disc).filter(([, o]) => o.adulto > 0)
        .sort((a, b) => b[1].adulto - a[1].adulto).slice(0, 3);
      if (ordD.length) {
        L.push("Onde pediu mais vezes um adulto ao pé: " +
          ordD.map(([n, o]) => `${n} (${o.adulto} de ${o.total})`).join(", ") + ".");
      }
      L.push("(É o que a criança escolheu em cada dia. Não diz se fez bem, nem o que seria capaz de fazer por si.)");
      L.push("");
    }

    const comPrev = dias.filter((d) => dados.sessoes[d].previsao && dados.sessoes[d].acabouTudo !== null);
    if (comPrev.length) {
      const acertou = comPrev.filter((d) => {
        const s = dados.sessoes[d];
        return (s.previsao === "acaba") === (s.acabouTudo === true);
      }).length;
      L.push("O QUE A CRIANÇA ACHAVA ANTES DE COMEÇAR");
      L.push(`Em ${comPrev.length} ${comPrev.length === 1 ? "sessão com resposta" : "sessões com resposta"}, o que achava bateu certo com o que aconteceu em ${acertou}.`);
      L.push("");
    }
  }

  L.push("O CARTÃO");
  L.push(`Cartões cheios: ${(dados.cartoesCompletos || []).length}. No cartão atual: ${(dados.cartao || []).length} de ${dados.config.carimbosPorCartao} carimbos.`);
  L.push("(Cada bloco fechado dá um carimbo no cartão do dia. O cartão grande conta um carimbo por dia em que o prémio abriu. Ganha-se por começar e parar, nunca por acabar o trabalho.)");
  L.push("");
  L.push("(As contagens acima medem utilização da app nos dias em que ela foi aberta, não a capacidade da criança.)");
  L.push("");
  L.push("—");
  L.push("Os trabalhos de casa sem guerra · " + AUTORIA);
  return L.filter((x, i) => !(x === "" && L[i - 1] === "")).join("\n");
}

/* --------------------------------------------------------------------------
   COMO FUNCIONA — para os adultos
   Está no primeiro ecrã e, para quem já usa a app, na área dos adultos.
   -------------------------------------------------------------------------- */
function ExplicacaoAdultos() {
  const passos = [
    ["Escrever o dia", "A criança escreve o que há para fazer e escolhe o que faz por si e o que faz com um adulto ao pé. Cada coisa «com adulto» pode ter 1 a 3 partes; cada parte é um bloco."],
    ["Preparar e prever", "Preparam a mesa e a criança diz se acha que acaba dentro do tempo. Não há resposta certa e não conta para nada."],
    ["Trabalhar em blocos", "Um bloco de tempo, uma pausa, outro bloco. O adulto fica ao pé. No fim de cada bloco a criança ganha um carimbo e diz «acabei esta parte» ou «preciso de mais tempo». Ambas as respostas estão bem."],
    ["Abrir o prémio", "Quando se chega ao número de blocos combinado, o prémio do dia abre. É sempre tempo com um adulto e nunca repete as cartas dos últimos dias."],
  ];
  return (
    <div className="space-y-4 text-[14px] leading-relaxed text-texto">
      <p>
        Isto não serve para fazer os trabalhos todos. Serve para a <span className="font-semibold">parte
        difícil</span> — a que se adia — ter uma hora para começar e um fim marcado. O que se ganha é por{" "}
        <span className="font-semibold">começar e parar</span>, nunca por acabar.
      </p>
      <div>
        <Rotulo>Como corre um dia</Rotulo>
        <div className="mt-2 space-y-2">
          {passos.map(([t, c], i) => (
            <div key={i} className="flex gap-3 rounded-xl border border-contorno bg-sup px-3 py-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                    style={{ background: TIJOLO }}>{i + 1}</span>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-texto">{t}</div>
                <div className="text-[13px] text-sec">{c}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Rotulo>Três níveis</Rotulo>
        <div className="mt-2 space-y-2 text-[13px]">
          <div className="rounded-xl border border-contorno bg-sup px-3 py-2.5">
            <span className="font-semibold">Nível 1 — começar e parar.</span> É o ponto de partida e o
            mais importante. O prémio abre com um mínimo de blocos começados e fechados, em relação ao
            que há nesse dia (por omissão, metade dos blocos previstos).
          </div>
          <div className="rounded-xl border border-contorno bg-sup px-3 py-2.5">
            <span className="font-semibold">Nível 2 — cumprir o que se planeou.</span> O prémio abre
            quando se fazem todos os blocos planeados. Está fechado até a criança ver «Como funciona»
            (no ecrã da criança), e são os adultos que o ligam, quando o nível 1 já corre bem.
          </div>
          <div className="rounded-xl border border-contorno bg-sup px-3 py-2.5">
            <span className="font-semibold">Nível 3 — fazer e corrigir.</span> Depois dos blocos, o adulto
            assinala <b>no papel</b> o que há para corrigir e a criança faz um bloco de correção, com uma
            pausa curta de recuperação se custar. A aplicação não sabe o que está certo ou errado. Abre-se
            depois de a criança ver «A correção» e só por decisão dos adultos, em consulta.
          </div>
        </div>
      </div>
      <p className="text-[13px] text-sec">
        <span className="font-semibold text-texto">Estar a trabalhar num bloco</span> é material à
        frente, caneta na mão, só aquela parte — e pedir ajuda quando se perde. A app explica isto à
        criança, mas não o mede: quem vê é o adulto que está ao pé.
      </p>
      <p className="text-[13px] text-sec">
        Tudo fica só neste telemóvel. Nada é enviado a ninguém e não há notificações.
      </p>
    </div>
  );
}

/* Versão curta, só para o primeiro ecrã: o resto (níveis) fica em «Como funciona», na área dos adultos. */
function ExplicacaoCurta() {
  const passos = [
    ["✏️", "Escrever o dia", "A criança escreve o que há para fazer."],
    ["⏱️", "Trabalhar em blocos", "Um bloco, uma pausa, outro bloco. O adulto fica ao pé."],
    ["⭐", "Ganhar o carimbo", "No fim de cada bloco, um carimbo."],
    ["🎁", "Abrir o prémio", "Tempo com um adulto, sempre diferente."],
  ];
  return (
    <div className="space-y-4 text-[14px] leading-relaxed text-texto">
      <p>
        Serve para a <span className="font-semibold">parte difícil</span> dos trabalhos de casa, a que se
        adia. O que se ganha é por <span className="font-semibold">começar e parar</span>, nunca por acabar.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {passos.map(([ic, t, c], i) => (
          <div key={i} className="rounded-xl border border-contorno bg-sup px-3 py-3">
            <div style={{ fontSize: 28, lineHeight: 1 }} aria-hidden="true">{ic}</div>
            <div className="mt-2 text-[14px] font-semibold text-texto">{t}</div>
            <div className="mt-0.5 text-[13px] text-sec">{c}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   ÁREA DOS ADULTOS
   -------------------------------------------------------------------------- */
/* Campo numérico que só valida ao sair: escrever «11» passa por «1» sem saltos. */
function CampoNumero({ valor, min, max, aoConfirmar, className = "" }) {
  const [txt, setTxt] = useState(String(valor));
  useEffect(() => { setTxt(String(valor)); }, [valor]);
  function confirmar() {
    const n = minutosValidos(txt, valor, min, max);
    setTxt(String(n));
    if (n !== valor) aoConfirmar(n);
  }
  return (
    <input type="text" inputMode="numeric" value={txt} className={className}
      onChange={(e) => setTxt(e.target.value.replace(/\D/g, "").slice(0, 2))}
      onBlur={confirmar}
      onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }} />
  );
}

function Opcao({ ligada, aoAlternar, titulo, nota }) {
  return (
    <button onClick={aoAlternar}
      className="flex w-full items-start gap-2.5 rounded-xl border border-contorno bg-sup px-3 py-3 text-left">
      <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
        (ligada ? "border-transparent" : "border-contorno")}
        style={ligada ? { background: TIJOLO } : {}}>{ligada ? "✓" : ""}</span>
      <span className="text-[13px] text-texto">
        {titulo}
        {nota && <span className="block text-[12px] text-rot">{nota}</span>}
      </span>
    </button>
  );
}

function EditorBaralho({ dados, atualizar, grande }) {
  const [nova, setNova] = useState({ f: "dois", t: "" });
  const proprias = propriasDe(dados, grande);
  function juntarCarta() {
    const t = nova.t.trim();
    if (!t) return;
    atualizar((d) => {
      d.cartasProprias = [...(d.cartasProprias || []), { id: "c" + novoId(), f: nova.f, grande: !!grande, t }];
    });
    setNova((n) => ({ ...n, t: "" }));
  }
  function removerCarta(id) {
    atualizar((d) => { d.cartasProprias = (d.cartasProprias || []).filter((c) => c.id !== id); });
  }

  const chave = grande ? "grande" : "pequeno";
  const base = grande ? BARALHO_GRANDE : BARALHO_PEQUENO;
  const fora = (dados.cartasDesligadas || {})[chave] || [];
  const extra = [];
  ["ecras", "doces"].forEach((k) => CARTAS_EXTRA[k]
    .filter((c) => !!c.grande === !!grande).forEach((c) => extra.push({ ...c, grupo: k })));

  function alternar(id) {
    atualizar((d) => {
      const l = d.cartasDesligadas[chave] || [];
      d.cartasDesligadas = { ...d.cartasDesligadas,
        [chave]: l.includes(id) ? l.filter((x) => x !== id) : [...l, id] };
    });
  }

  const ativas = baralhoDe(dados, grande).length;

  return (
    <div>
      <div className="text-[13px] leading-relaxed text-sec">
        {ativas} cartas no baralho. Desligar uma carta tira-a do baralho para sempre — é o que evita
        andar a trocar de carta à frente da criança.
      </div>
      {Object.keys(FAMILIAS).map((f) => {
        const cartas = [...base, ...proprias].filter((c) => c.f === f);
        if (!cartas.length) return null;
        return (
          <div key={f} className="mt-4">
            <Rotulo>{FAMILIAS[f]}</Rotulo>
            <div className="mt-1.5 space-y-1">
              {cartas.map((c) => {
                const desligada = fora.includes(c.id);
                return (
                  <button key={c.id} onClick={() => alternar(c.id)}
                    className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transicao active:bg-sup2">
                    <span className={"mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white " +
                      (desligada ? "border-contorno" : "border-transparent")}
                      style={desligada ? {} : { background: TIJOLO }}>{desligada ? "" : "✓"}</span>
                    <span className={"min-w-0 flex-1 text-[13px] leading-snug " + (desligada ? "text-rot line-through" : "text-texto")}>{c.t}</span>
                    {proprias.some((x) => x.id === c.id) && (
                      <span role="button" aria-label="Apagar esta carta"
                        className="shrink-0 px-1 text-[13px] text-magenta"
                        onClick={(e) => { e.stopPropagation(); removerCarta(c.id); }}>×</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="mt-5 rounded-xl border border-contorno p-3">
        <Rotulo>Escrever uma carta</Rotulo>
        <div className="mt-1.5 text-[12px] leading-relaxed text-rot">
          Uma carta é sempre tempo com um adulto, nunca uma coisa — por exemplo, «Desenharmos juntos
          uma página». Nenhuma dá à criança comando sobre um adulto ou sobre a rotina.
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {Object.keys(FAMILIAS).map((f) => (
            <button key={f} onClick={() => setNova((n) => ({ ...n, f }))}
              className={"rounded-full border px-2.5 py-1 text-[12px] " +
                (nova.f === f ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
              style={nova.f === f ? { background: TIJOLO } : {}}>{FAMILIAS[f]}</button>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
            placeholder="a carta" value={nova.t}
            onChange={(e) => setNova((n) => ({ ...n, t: e.target.value }))}
            onKeyDown={(e) => { if (e.key === "Enter") juntarCarta(); }} />
          <Botao onClick={juntarCarta}>Juntar</Botao>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-contorno p-3">
        <Rotulo>Desligadas por omissão</Rotulo>
        <div className="mt-2 space-y-3">
          {["ecras", "doces"].map((k) => (
            <div key={k}>
              <button onClick={() => atualizar((d) => {
                d.cartasExtra = { ...d.cartasExtra, [k]: !d.cartasExtra[k] }; })}
                className="flex w-full items-start gap-2.5 text-left">
                <span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[12px] text-white " +
                  (dados.cartasExtra[k] ? "border-transparent" : "border-contorno")}
                  style={dados.cartasExtra[k] ? { background: TIJOLO } : {}}>{dados.cartasExtra[k] ? "✓" : ""}</span>
                <span className="text-[13px] text-texto">
                  {k === "ecras" ? "Cartas com ecrãs" : "Cartas com doces ou compras"}
                  <span className="block text-[12px] text-rot">
                    {k === "ecras"
                      ? "Ficam de fora por omissão: os ecrãs estragam a hora de deitar, que é o que a Rotina está a tentar arrumar."
                      : "Ficam de fora por omissão: usar comida como reforço tem custos que se decidem caso a caso."}
                  </span>
                </span>
              </button>
              {dados.cartasExtra[k] && (
                <div className="mt-1.5 space-y-0.5 pl-7">
                  {extra.filter((c) => c.grupo === k).map((c) => (
                    <div key={c.id} className="text-[12px] text-sec">· {c.t}</div>
                  ))}
                  {!extra.filter((c) => c.grupo === k).length && (
                    <div className="text-[12px] text-rot">(nenhuma neste baralho)</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeccaoDisciplinas({ dados, atualizar }) {
  const cfg = dados.config;
  const [nova, setNova] = useState("");
  function juntar() {
    if (!nova.trim()) return;
    atualizar((d) => {
      d.disciplinas = [...d.disciplinas, { id: novoId(), nome: nova.trim(),
        cor: CORES[d.disciplinas.length % CORES.length] }];
    });
    setNova("");
  }
  function remover(id) {
    atualizar((d) => { d.disciplinas = d.disciplinas.filter((x) => x.id !== id); });
  }
  return (
    <div>
      <div className="space-y-1">
        {dados.disciplinas.map((d) => (
          <div key={d.id} className="flex items-center gap-2.5 rounded-xl bg-sup2 px-3 py-2.5">
            <Ponto cor={d.cor} />
            <span className="flex-1 text-[14px] text-texto">{d.nome}</span>
            <button className="px-1 text-[13px] text-magenta" onClick={() => remover(d.id)}>×</button>
          </div>
        ))}
        {!dados.disciplinas.length && <Vazio>Ainda não há disciplinas.</Vazio>}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto placeholder:text-rot outline-none focus:border-magenta"
          placeholder="Matemática, Português…" value={nova}
          onChange={(e) => setNova(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") juntar(); }} />
        <Botao tom="forte" onClick={juntar}>Juntar</Botao>
      </div>
      <div className="mt-3">
        <Opcao ligada={!!cfg.criancaJuntaDisciplinas}
               aoAlternar={() => atualizar((d) => { d.config = { ...d.config, criancaJuntaDisciplinas: !d.config.criancaJuntaDisciplinas }; })}
               titulo="A criança pode juntar uma disciplina nova"
               nota="Desligada por omissão. Aparece «+ Outra» ao escolher a disciplina de um trabalho; a nova entra nesta lista e pode ser apagada aqui." />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SUGESTÃO DE AJUSTE DO BLOCO
   O número inicial é convenção declarada; o número que fica é empírico para
   esta criança. A app sugere, o adulto decide — a app nunca muda nada sozinha.
   -------------------------------------------------------------------------- */
function sugestaoBloco(dados, hoje) {
  const dias = sessoesFeitas(dados, hoje).slice(-6);
  if (dias.length < 4) return null;
  const acabou = dias.filter((d) => dados.sessoes[d].acabouTudo === true).length;
  const dificil = dias.filter((d) => dados.sessoes[d].porque === "dificil"
    || dados.sessoes[d].porque === "muito").length;
  if (acabou >= dias.length - 1) {
    return { sentido: "subir", texto: `Nas últimas ${dias.length} sessões acabou quase sempre dentro do tempo. Talvez o bloco possa subir cinco minutos.` };
  }
  if (dificil >= Math.ceil(dias.length * 0.7)) {
    return { sentido: "descer", texto: `Nas últimas ${dias.length} sessões ficou quase sempre trabalho por acabar. Talvez o bloco esteja longo — ou o trabalho a mais para o tempo que há.` };
  }
  return null;
}

function SeccaoCopia({ dados, recarregar }) {
  const [colado, setColado] = useState("");
  const [aviso, setAviso] = useState("");
  function exportar() {
    const b = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `trabalhos-de-casa-${hojeLogico()}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setAviso("Ficheiro guardado.");
  }
  async function restaurar(t) {
    try {
      const d = JSON.parse(t);
      if (!d || typeof d !== "object" || !("disciplinas" in d)) throw new Error();
      await escreverArquivo(d); recarregar(); setAviso("Restaurado."); setColado("");
    } catch (e) { setAviso("Esse texto não é uma cópia desta app."); }
  }
  function ficheiro(ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const r = new FileReader(); r.onload = () => restaurar(String(r.result)); r.readAsText(f);
  }
  return (
    <div className="space-y-4">
      <div className="text-[13px] leading-relaxed text-sec">
        Tudo fica só neste telemóvel. Se o aparelho se perder ou for trocado, os carimbos perdem-se.
      </div>
      <Botao className="w-full" onClick={exportar}>Guardar uma cópia</Botao>
      <div>
        <Rotulo>Restaurar</Rotulo>
        <input type="file" accept="application/json,.json" onChange={ficheiro}
          className="mt-2 w-full text-[13px] text-sec file:mr-3 file:rounded-lg file:border file:border-contorno file:bg-sup2 file:px-3 file:py-2 file:text-[13px] file:text-texto" />
        <textarea rows="3" value={colado} onChange={(e) => setColado(e.target.value)}
          placeholder="ou cola aqui o conteúdo da cópia"
          className="mt-2 w-full rounded-xl border border-contorno bg-sup px-3 py-2 text-[13px] text-texto placeholder:text-rot outline-none focus:border-magenta" />
        {colado.trim() && (
          <Botao tom="perigo" className="mt-2 w-full" onClick={() => restaurar(colado)}>
            Substituir tudo pelo que está aqui
          </Botao>
        )}
      </div>
      {aviso && <div className="text-[13px] text-turquesa">{aviso}</div>}
    </div>
  );
}

function FolhaResumo({ dados, hoje, aoFechar }) {
  const [copiado, setCopiado] = useState(false);
  const texto = useMemo(() => gerarResumo(dados, hoje), [dados, hoje]);
  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); } catch (e) {}
  }
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-texto/30" onClick={aoFechar} />
      <div className="relative max-h-[88vh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-fundo sm:rounded-3xl subir">
        <div className="sticky top-0 flex items-center justify-between border-b border-contorno bg-fundo px-4 py-3">
          <div className="text-[15px] font-semibold text-texto">Resumo</div>
          <button className="px-2 py-1 text-[14px] text-sec" onClick={aoFechar}>Fechar</button>
        </div>
        <div className="px-4 py-4">
          <div className="text-[13px] leading-relaxed text-sec">
            Leia primeiro e decida depois. A app não conhece o contacto da psicóloga e nunca envia
            nada sozinha.
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-contorno bg-sup p-3 text-[12.5px] leading-relaxed text-texto">
{texto}
          </pre>
          <Botao tom="forte" className="mt-3 w-full" onClick={copiar}>
            {copiado ? "Copiado" : "Copiar o texto"}
          </Botao>
          <Assinatura className="mt-4" />
        </div>
      </div>
    </div>
  );
}

function VistaAdultos({ dados, hoje, atualizar, recarregar, aoSair, guardadoEm, aoMostrarCorrecao }) {
  const [aberta, setAberta] = useState("disciplinas");
  /* «Guardado» aparece uns segundos depois de cada alteração: a app guarda sozinha,
     e sem este sinal parece que falta um botão. */
  const [vejoGuardado, setVejoGuardado] = useState(false);
  const guardadoAoEntrar = useRef(guardadoEm);   // não mostrar só por abrir esta área
  useEffect(() => {
    if (!guardadoEm || guardadoEm === guardadoAoEntrar.current) return;
    setVejoGuardado(true);
    const t = setTimeout(() => setVejoGuardado(false), 2500);
    return () => clearTimeout(t);
  }, [guardadoEm]);
  const [resumo, setResumo] = useState(false);
  const alternar = (k) => setAberta((a) => (a === k ? null : k));
  const cfg = dados.config;
  const mudar = (c) => atualizar((d) => { d.config = { ...d.config, ...c }; });
  const sugestao = sugestaoBloco(dados, hoje);
  /* Mudar a idade só mexe no bloco se este ainda for o de partida da idade
     anterior: um bloco afinado pelos pais nunca é sobrescrito. */
  const aoMudarIdade = (n) => {
    const antiga = cfg.idade;
    mudar({ idade: n, ...(cfg.bloco === blocoSugerido(antiga) ? { bloco: blocoSugerido(n) } : {}) });
  };
  const mudarHora = (k, v) => mudar({ horasPorDia: { ...(cfg.horasPorDia || {}), [k]: v } });
  /* sessões em que o prémio abriu no nível 1: serve a sugestão do nível 2 */
  const niveis1ComPremio = Object.values(dados.sessoes || {})
    .filter((x) => (x.feitos || []).length > 0 && x.nivel !== 2 && x.premio === true).length;

  return (
    <div className="px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <Rotulo>Área dos adultos</Rotulo>
        <button className="text-[13px] font-medium" style={{ color: TIJOLO }} onClick={aoSair}>
          Voltar à criança
        </button>
      </div>

      <div className="space-y-2.5">
        <Seccao titulo="Disciplinas" resumo={`${dados.disciplinas.length} escritas`}
                aberta={aberta === "disciplinas"} aoAlternar={() => alternar("disciplinas")}>
          <SeccaoDisciplinas dados={dados} atualizar={atualizar} />
        </Seccao>

        <Seccao titulo="O tempo"
                resumo={`blocos de ${cfg.bloco} min · ${ORDEM_DIAS.filter((k) => (cfg.horasPorDia || {})[k]).length} dias com hora`}
                aberta={aberta === "tempo"} aoAlternar={() => alternar("tempo")}>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <Campo etiqueta="Nome (opcional)" value={cfg.nome}
                     onChange={(e) => mudar({ nome: e.target.value })} />
              <div>
                <div className="mb-1 text-[12px] text-sec">Idade</div>
                <CampoNumero valor={cfg.idade} min={5} max={14} aoConfirmar={aoMudarIdade}
                  className="w-full rounded-xl border border-contorno bg-sup px-3 py-2.5 text-[15px] text-texto outline-none focus:border-magenta" />
              </div>
            </div>

            <div>
              <Rotulo>Hora combinada, por dia</Rotulo>
              <div className="mt-2 space-y-1.5">
                {ORDEM_DIAS.map((k) => {
                  const h = (cfg.horasPorDia || {})[k] || "";
                  return (
                    <div key={k} className="flex items-center gap-2">
                      <span className="w-20 text-[13px] text-texto">{NOME_DIA[k]}</span>
                      <input type="time" value={h} onChange={(e) => mudarHora(k, e.target.value)}
                        className="rounded-xl border border-contorno bg-sup px-3 py-2 text-[15px] text-texto outline-none focus:border-magenta" />
                      {h
                        ? <button className="px-1 text-[12px] text-sec" onClick={() => mudarHora(k, "")}>sem hora</button>
                        : <span className="text-[12px] text-rot">sem sessão prevista</span>}
                    </div>
                  );
                })}
              </div>
              <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
                A hora é do dia da semana, não da disciplina. Num dia sem hora não há sessão prevista,
                mas a criança pode fazê-la na mesma. A estrela dourada é para quem começa dentro dos
                quinze minutos da hora desse dia.
              </div>
            </div>

            <div>
              <Rotulo>Bloco de trabalho</Rotulo>
              <div className="mt-2 flex gap-2">
                {[10, 15, 20, 25].map((m) => (
                  <button key={m} onClick={() => mudar({ bloco: m })}
                    className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                      (cfg.bloco === m ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                    style={cfg.bloco === m ? { background: TIJOLO } : {}}>{m}</button>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-2 text-[12px] text-sec">
                ou outro valor, de 5 a 40 minutos:
                <CampoNumero valor={cfg.bloco} min={5} max={40} aoConfirmar={(n) => mudar({ bloco: n })}
                  className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-magenta" />
              </div>
              <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
                Para {cfg.idade} anos, o ponto de partida é {blocoSugerido(cfg.idade)} minutos.
                É uma orientação, não uma medida: o tempo depende muito mais da dificuldade da
                tarefa e do estado da criança do que da idade. Afina-se com o que acontece nesta.
              </div>
              {cfg.bloco !== blocoSugerido(cfg.idade) && (
                <Botao tom="linha" className="mt-2 w-full" onClick={() => mudar({ bloco: blocoSugerido(cfg.idade) })}>
                  Voltar ao ponto de partida ({blocoSugerido(cfg.idade)} min)
                </Botao>
              )}
            </div>

            {sugestao && (
              <div className="rounded-xl px-3 py-3 text-[12px] leading-relaxed"
                   style={{ background: "#D9700815", color: "#D97008" }}>
                {sugestao.texto}
                <div className="mt-2 flex gap-2">
                  <Botao className="flex-1" onClick={() => mudar({
                    bloco: Math.max(5, Math.min(40, cfg.bloco + (sugestao.sentido === "subir" ? 5 : -5))) })}>
                    {sugestao.sentido === "subir" ? "Subir 5 min" : "Descer 5 min"}
                  </Botao>
                  <Botao tom="linha" className="flex-1" onClick={() => {}}>Deixar como está</Botao>
                </div>
              </div>
            )}

            <div>
              <Rotulo>Pausa entre blocos</Rotulo>
              <div className="mt-2 flex gap-2">
                {[3, 5, 10].map((m) => (
                  <button key={m} onClick={() => mudar({ pausa: m })}
                    className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                      (cfg.pausa === m ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                    style={cfg.pausa === m ? { background: TIJOLO } : {}}>{m} min</button>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-2 text-[12px] text-sec">
                ou outro valor, de 1 a 20 minutos:
                <CampoNumero valor={cfg.pausa} min={1} max={20} aoConfirmar={(n) => mudar({ pausa: n })}
                  className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-magenta" />
              </div>
            </div>

            <Opcao ligada={cfg.mostrarBarra} aoAlternar={() => mudar({ mostrarBarra: !cfg.mostrarBarra })}
                   titulo="Mostrar a barra que encolhe"
                   nota="Sem números, porque um cronómetro em dígitos é ansiogénico em quem já está ansioso. Se mesmo assim a barra puser pressão, desligue-se: ficam só os blocos." />

            <Opcao ligada={cfg.esconderTempo} aoAlternar={() => mudar({ esconderTempo: !cfg.esconderTempo })}
                   titulo="Esconder qualquer indicação de tempo à criança"
                   nota="Desligada por omissão. Tira a barra, o contador da pausa e a hora prevista de fim. Para quem reage ao tempo visível: o bloco e a pausa acabam na mesma, mas sem nada a contar no ecrã." />

            <div>
              <Opcao ligada={cfg.primeiraAcao} aoAlternar={() => mudar({ primeiraAcao: !cfg.primeiraAcao })}
                     titulo="Pedir uma primeira ação no início de cada bloco"
                     nota="Desligada por omissão. Aparece um cartão com a ação combinada e a criança toca quando a fizer. Não tem efeito no carimbo, não é avaliada nem entra no Resumo: é só um sinal para arrancar." />
              {cfg.primeiraAcao && (
                <Campo className="mt-2" etiqueta="A ação combinada" value={cfg.primeiraAcaoTexto || ""}
                       onChange={(e) => mudar({ primeiraAcaoTexto: e.target.value })} />
              )}
            </div>
          </div>
        </Seccao>

        <Seccao titulo="O cartão e os prémios"
                resumo={`${(dados.cartao || []).length} de ${cfg.carimbosPorCartao} carimbos`}
                aberta={aberta === "cartao"} aoAlternar={() => alternar("cartao")}>
          <div className="space-y-5">
            <div>
              <div className="mb-1 text-[12px] text-sec">Carimbos até ao super prémio</div>
              <input type="number" min="4" max="20" value={cfg.carimbosPorCartao}
                onChange={(e) => mudar({ carimbosPorCartao: Math.max(4, Math.min(20, Number(e.target.value) || 8)) })}
                className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-magenta" />
            </div>
            <div>
              <Rotulo>Nível</Rotulo>
              <div className="mt-2 space-y-2">
                {[[1, "Nível 1 · começar e parar", "O prémio abre com um mínimo de blocos começados e fechados."],
                  [2, "Nível 2 · cumprir os blocos planeados", "O prémio abre quando se fazem todos os blocos que a criança planeou."],
                  [3, "Nível 3 · fazer e corrigir", "Depois dos blocos, o adulto assinala no papel o que há para corrigir e a criança faz um bloco de correção. O prémio abre com todos os blocos e a correção, se houver."]].map(([n, t, nota]) => {
                  const fechado = (n === 2 && !cfg.comoFuncionaVisto) || (n === 3 && !cfg.correcaoVista);
                  const ligado = ([1, 2, 3].includes(cfg.nivel) ? cfg.nivel : 1) === n;
                  return (
                    <button key={n} disabled={fechado} onClick={() => mudar({ nivel: n })}
                      className={"w-full rounded-xl border px-3 py-2.5 text-left transicao " + (fechado ? "opacity-50" : "")}
                      style={ligado ? { borderColor: TIJOLO, background: TIJOLO + "12" } : { borderColor: "#E2E7EF", background: "#fff" }}>
                      <div className="text-[14px] font-semibold text-texto">{ligado ? "✓ " : ""}{t}</div>
                      <div className="text-[12px] text-sec">{nota}</div>
                    </button>
                  );
                })}
              </div>
              {!cfg.comoFuncionaVisto && (
                <div className="mt-2 text-[12px] leading-relaxed text-laranja">
                  O nível 2 ainda está fechado: abre depois de a criança ver «Como funciona» no ecrã
                  da criança (o botão por baixo de «Começar»).
                </div>
              )}
              {!cfg.correcaoVista && (
                <div className="mt-2 text-[12px] leading-relaxed text-laranja">
                  O nível 3 ainda está fechado: abre depois de a criança ver «A correção», que
                  explica como se recebe uma correção.
                  <Botao className="mt-2 w-full" onClick={aoMostrarCorrecao}>Mostrar «A correção» à criança</Botao>
                </div>
              )}
              {cfg.comoFuncionaVisto && (cfg.nivel || 1) === 1 && niveis1ComPremio >= SESSOES_PARA_SUGERIR_NIVEL_2 && (
                <div className="mt-2 rounded-xl px-3 py-2.5 text-[12px] leading-relaxed"
                     style={{ background: "#D9700815", color: "#D97008" }}>
                  O prémio abriu em {niveis1ComPremio} sessões no nível 1. Pode ser altura de experimentar o
                  nível 2, se a criança já percebeu como se trabalha num bloco. É uma sugestão; decidem os
                  adultos, e podem voltar ao nível 1 em qualquer dia.
                </div>
              )}
              {(cfg.nivel === 3 || cfg.correcaoVista) && (
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="text-[12px] text-sec">Bloco de correção (nível 3), em minutos</div>
                    <div className="mt-2 flex gap-1.5">
                      {[5, 10, 15].map((n) => (
                        <button key={n} onClick={() => mudar({ blocoCorrecao: n })}
                          className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                            ((cfg.blocoCorrecao || 10) === n ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                          style={(cfg.blocoCorrecao || 10) === n ? { background: TIJOLO } : {}}>{n}</button>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[12px] text-sec">
                      ou outro valor, de 5 a 25 minutos:
                      <CampoNumero valor={cfg.blocoCorrecao || 10} min={5} max={25} aoConfirmar={(n) => mudar({ blocoCorrecao: n })}
                        className="w-20 rounded-lg border border-contorno bg-sup px-3 py-2 text-[14px] text-texto outline-none focus:border-magenta" />
                    </div>
                  </div>
                  <Opcao ligada={cfg.conferir} aoAlternar={() => mudar({ conferir: !cfg.conferir })}
                         titulo="Pedir uma conferência antes de entregar"
                         nota="Desligada por omissão. Três passos de autoverificação (reler, comparar, marcar uma dúvida), sem efeito no carimbo e fora do Resumo. Numa criança ansiosa ou perfecionista pode alimentar auto-observação excessiva: ligue-se só em consulta." />
                </div>
              )}
              {(cfg.nivel || 1) === 1 && (
                <div className="mt-4">
                  <div className="text-[12px] text-sec">Mínimo de blocos para o prémio (nível 1)</div>
                  <div className="mt-2 flex gap-1.5">
                    {[[0, "Automático"], [1, "1"], [2, "2"], [3, "3"], [4, "4"]].map(([n, t]) => (
                      <button key={n} onClick={() => mudar({ minimoBlocos: n })}
                        className={"flex-1 rounded-xl border py-2 text-[13px] transicao " +
                          ((cfg.minimoBlocos || 0) === n ? "border-transparent text-white" : "border-contorno bg-sup text-texto")}
                        style={(cfg.minimoBlocos || 0) === n ? { background: TIJOLO } : {}}>{t}</button>
                    ))}
                  </div>
                  <div className="mt-1.5 text-[11px] leading-relaxed text-rot">
                    Automático: metade dos blocos previstos nesse dia, no mínimo 1 (com 3 blocos, 2).
                    Um número fixo nunca passa dos blocos previstos. A criança vê sempre, antes de
                    começar, quantos blocos faltam para abrir o prémio.
                  </div>
                </div>
              )}
            </div>
            <div className="rounded-xl bg-sup2 px-3 py-3 text-[12px] leading-relaxed text-sec">
              O carimbo de cada bloco ganha-se por <span className="font-semibold">começar e parar no tempo
              combinado</span>, nunca por acabar o trabalho. Uma criança que não acabou porque o exercício
              era difícil ganha o carimbo na mesma — não há veredicto de esforço, nem do adulto nem da app.
              <br /><br />
              O cartão grande conta um carimbo por dia em que o prémio abriu, não um por bloco.
              <br /><br />
              A estrela dourada aparece quando começou dentro dos quinze minutos da hora combinada.
              Não tira nada a ninguém: só acrescenta.
              <br /><br />
              Se a família também usa o Pontos em Família: os trabalhos pagam-se aqui, ou entram como
              meta lá, nunca as duas coisas.
            </div>
            <div>
              <Rotulo>O cartão de agora</Rotulo>
              <div className="mt-2 max-w-[260px]">
                <CartaoCarimbos carimbos={dados.cartao || []} total={cfg.carimbosPorCartao} dados={dados} />
              </div>
            </div>
          </div>
        </Seccao>

        <Seccao titulo="Baralho do prémio do dia" resumo={`${baralhoDe(dados, false).length} cartas`}
                aberta={aberta === "bp"} aoAlternar={() => alternar("bp")}>
          <EditorBaralho dados={dados} atualizar={atualizar} grande={false} />
        </Seccao>

        <Seccao titulo="Baralho do super prémio" resumo={`${baralhoDe(dados, true).length} cartas`}
                aberta={aberta === "bg"} aoAlternar={() => alternar("bg")}>
          <EditorBaralho dados={dados} atualizar={atualizar} grande={true} />
        </Seccao>

        <Seccao titulo="Como funciona" resumo="para os adultos"
                aberta={aberta === "ajuda"} aoAlternar={() => alternar("ajuda")}>
          <ExplicacaoAdultos />
        </Seccao>

        <Seccao titulo="Cópia de segurança" resumo="guardar e restaurar"
                aberta={aberta === "copia"} aoAlternar={() => alternar("copia")}>
          <SeccaoCopia dados={dados} recarregar={recarregar} />
        </Seccao>

        <Cartao className="px-4 py-4">
          <Rotulo>Para a consulta</Rotulo>
          <div className="mt-1.5 text-[13px] text-sec">
            Um texto com o tempo que costuma levar até começar e onde o trabalho costuma parar.
          </div>
          <Botao tom="forte" className="mt-3 w-full" onClick={() => setResumo(true)}>Fazer o resumo</Botao>
        </Cartao>
      </div>

      {resumo && <FolhaResumo dados={dados} hoje={hoje} aoFechar={() => setResumo(false)} />}

      {vejoGuardado && (
        <div role="status" style={{ position: "fixed", left: 0, right: 0, bottom: 16, textAlign: "center", pointerEvents: "none" }}>
          <span className="inline-block rounded-full border border-contorno bg-sup px-3 py-1 text-[12px] text-turquesa">
            ✓ Guardado
          </span>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   PORTA, ARRANQUE E APLICAÇÃO
   -------------------------------------------------------------------------- */
function Porta({ codigo, aoEntrar, aoSair }) {
  const [t, setT] = useState(""), [erro, setErro] = useState(false);
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6">
      <Rotulo>Área dos adultos</Rotulo>
      <input inputMode="numeric" autoFocus value={t} maxLength="4"
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "").slice(0, 4);
          setT(v); setErro(false);
          if (v.length === 4) { if (v === codigo) aoEntrar(); else { setErro(true); setT(""); } }
        }}
        className="mt-4 w-40 rounded-xl border border-contorno bg-sup px-4 py-3 text-center text-[28px] tracking-[0.4em] text-texto outline-none focus:border-magenta"
        placeholder="••••" />
      {erro && <div className="mt-2 text-[13px] text-magenta">Não é esse.</div>}
      <button className="mt-6 text-[13px] text-sec" onClick={aoSair}>Voltar</button>
    </div>
  );
}

function Arranque({ aoComecar }) {
  const [codigo, setCodigo] = useState("");
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-[420px] flex-col justify-center px-5 py-10">
      <Desenho tamanho={68} />
      <div className="mt-4 text-[22px] font-semibold leading-tight text-texto">
        Os trabalhos de casa<br />sem guerra
      </div>
      <div className="mt-2 text-[14px] text-sec">
        Um minuto, antes de a criança usar.
      </div>
      <div className="mt-5"><ExplicacaoCurta /></div>
      <div className="mt-5 rounded-xl bg-sup2 px-3 py-3 text-[13px] leading-relaxed text-texto">
        <span className="font-semibold">Fica no telemóvel de um adulto, mas quem toca é a criança.</span>{" "}
        Juntem a app ao ecrã principal: é assim que os dados ficam seguros. Ficam só neste telemóvel e
        nada é enviado a ninguém.
      </div>
      <div className="mt-3 text-[12px] text-sec">
        Os níveis e o resto da explicação ficam na área dos adultos, em «Como funciona».
      </div>
      <div className="mt-7">
        <Campo etiqueta="Um código de quatro algarismos para a área dos adultos"
          inputMode="numeric" maxLength="4" placeholder="1234" value={codigo}
          onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 4))} />
      </div>
      <Botao tom="forte" className={"mt-6 w-full " + (codigo.length < 4 ? "opacity-40" : "")}
             disabled={codigo.length < 4} onClick={() => aoComecar(codigo)}>Começar</Botao>
      <Assinatura className="mt-8" />
    </div>
  );
}

function App() {
  const [dados, setDados] = useState(null);
  const [guardadoEm, setGuardadoEm] = useState(0);
  const [vista, setVista] = useState("crianca");
  const [aSessao, setASessao] = useState(false);
  /* «Como funciona» / «A correção», para a criança: null | "ver" | "antes" | "corrigir" */
  const [ajuda, setAjuda] = useState(null);
  const hoje = hojeLogico();

  useEffect(() => {
    (async () => {
      const d = await lerArquivo();
      d.aberturas = { ...(d.aberturas || {}), [hoje]: true };
      setDados(d);
      await escreverArquivo(d);
    })();
  }, []);

  function atualizar(mutador) {
    setDados((anterior) => { const d = { ...anterior }; mutador(d); escreverArquivo(d); return d; });
    setGuardadoEm(Date.now());
  }
  async function recarregar() { setDados(await lerArquivo()); }

  if (!dados) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-[14px] text-rot">A abrir…</div>;
  }
  if (!dados.config.arranqueVisto) {
    return <Arranque aoComecar={(codigo) => {
      atualizar((d) => { d.config = { ...d.config, arranqueVisto: true, codigo }; });
      setVista("adultos");
    }} />;
  }
  if (aSessao) {
    return <><style>{ESTILO}</style><Sessao dados={dados} data={hoje} atualizar={atualizar} aoSair={() => setASessao(false)} /></>;
  }
  if (ajuda === "corrigir") {
    return <ComoCorrigir aoFechar={(percebi) => {
      if (percebi) atualizar((d) => { d.config = { ...d.config, correcaoVista: true }; });
      setAjuda(null);
    }} />;
  }
  if (ajuda) {
    return <ComoFunciona aoFechar={(percebi) => {
      if (percebi) atualizar((d) => { d.config = { ...d.config, comoFuncionaVisto: true }; });
      const antes = ajuda === "antes";
      setAjuda(null);
      if (percebi && antes) setASessao(true);
    }} />;
  }

  return (
    <div className="min-h-[100dvh] bg-fundo">
      <style>{ESTILO}</style>
      <header className="border-b border-contorno bg-sup">
        <div className="mx-auto flex max-w-[520px] items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-texto">Os trabalhos de casa sem guerra</div>
            <Assinatura className="justify-start" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[520px]">
        {vista === "crianca" && (
          <VistaCrianca dados={dados} data={hoje}
                        aoComecar={() => (dados.config.comoFuncionaVisto ? setASessao(true) : setAjuda("antes"))}
                        aoComoFunciona={() => setAjuda("ver")}
                        aoCorrecao={() => setAjuda("corrigir")}
                        aoAdultos={() => setVista("porta")} />
        )}
        {vista === "porta" && (
          <Porta codigo={dados.config.codigo} aoEntrar={() => setVista("adultos")}
                 aoSair={() => setVista("crianca")} />
        )}
        {vista === "adultos" && (
          <VistaAdultos dados={dados} hoje={hoje} atualizar={atualizar} guardadoEm={guardadoEm}
                        aoMostrarCorrecao={() => { setVista("crianca"); setAjuda("corrigir"); }}
                        recarregar={recarregar} aoSair={() => setVista("crianca")} />
        )}
      </main>

      <footer className="mx-auto max-w-[520px] px-4 pb-8 pt-4">
        <Assinatura />
        <div className="mt-1 text-center text-[11px] text-rot">versão {VERSAO}</div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("raiz")).render(<App />);
