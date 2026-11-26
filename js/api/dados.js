// Camada de acesso aos arquivos JSON (fetch).

const ARQUIVO_AMEACAS = './data/ameacas.json';
// Se o conteúdo for dividido em partes, basta listar os arquivos aqui.
const ARQUIVOS_MALWARES = ['./data/informacoes_cartao.json'];

// Gestão de riscos: um arquivo por seção (cada tarefa edita o seu, evitando conflitos no Git).
export const ARQUIVOS_GESTAO = {
  ativos: './data/ativos.json',
  escopo: './data/escopo.json',
  riscos: './data/riscos.json',
  tratamentos: './data/tratamentos.json',
};

export async function carregarJSON(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`Erro HTTP ${resposta.status} ao buscar ${url}.`);
  }
  return resposta.json();
}

export const carregarAmeacas = () => carregarJSON(ARQUIVO_AMEACAS);

export async function carregarMalwares() {
  const partes = await Promise.all(ARQUIVOS_MALWARES.map(carregarJSON));
  return partes.flatMap((parte) => parte.malwares ?? []);
}