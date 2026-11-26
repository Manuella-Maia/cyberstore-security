// Regras de cálculo dos riscos (P × I). Não acessa o DOM.

export const NIVEIS = [
  { nome: 'Baixo', min: 1, max: 4 },
  { nome: 'Moderado', min: 5, max: 9 },
  { nome: 'Alto', min: 10, max: 15 },
  { nome: 'Crítico', min: 16, max: 25 },
];

const notaValida = (nota) => Number.isInteger(nota) && nota >= 1 && nota <= 5;

/** Retorna { pxi, nivel }; nota fora de 1 a 5 (ou ausente) resulta em null. */
export function calcularRisco(probabilidade, impacto) {
  if (!notaValida(probabilidade) || !notaValida(impacto)) return { pxi: null, nivel: null };
  const pxi = probabilidade * impacto;
  const nivel = NIVEIS.find((faixa) => pxi >= faixa.min && pxi <= faixa.max).nome;
  return { pxi, nivel };
}