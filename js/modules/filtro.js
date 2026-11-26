// Regras do filtro por nome ou categoria. Não acessa o DOM (fácil de testar).

export const SITUACAO = Object.freeze({
  VAZIO: 'vazio',             // nenhum termo digitado: não restringe por nome
  EXISTENTE: 'existente',     // há resultados para o termo
  INEXISTENTE: 'inexistente', // nenhum resultado
});

// Ignora maiúsculas/minúsculas, acentos e espaços extras ("  VÍRUS " = "virus").
export function normalizarTexto(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * @param {{nome: string, categoria: string}[]} itens
 * @param {{termo?: string, categoria?: string}} filtros  categoria '' = todas
 * @returns {{resultado: object[], total: number, situacao: string}}
 */
export function filtrarItens(itens, { termo = '', categoria = '' } = {}) {
  const termoNormalizado = normalizarTexto(termo);
  const categoriaNormalizada = normalizarTexto(categoria);

  const resultado = (Array.isArray(itens) ? itens : []).filter((item) => {
    const confereNome =
      termoNormalizado === '' || normalizarTexto(item.nome).includes(termoNormalizado);
    const confereCategoria =
      categoriaNormalizada === '' || normalizarTexto(item.categoria) === categoriaNormalizada;
    return confereNome && confereCategoria;
  });

  let situacao = SITUACAO.EXISTENTE;
  if (resultado.length === 0) situacao = SITUACAO.INEXISTENTE;
  else if (termoNormalizado === '') situacao = SITUACAO.VAZIO;

  return { resultado, total: resultado.length, situacao };
}