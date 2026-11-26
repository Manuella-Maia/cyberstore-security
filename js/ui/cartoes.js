// Criação dos cartões do catálogo. Usa textContent (nunca innerHTML) com os dados do JSON.

// Ícone padrão de cada categoria. Um item do JSON pode sobrescrever com o campo "icone".
const ICONES_CATEGORIA = {
  'Infecção': '🦠',
  'Propagação': '🐛',
  'Disfarce': '🐴',
  'Extorsão': '🔒',
  'Espionagem': '👁️',
  'Ocultação': '👻',
  'Acesso indevido': '🚪',
  'Automação': '🤖',
  'Publicidade': '📢',
};
const ICONE_PADRAO = '⚠️';

const SECOES = [
  { titulo: 'Sintomas', chave: 'sintomas', icone: '🔍' },
  { titulo: 'Impactos (CID)', chave: 'impactos', icone: '⚠️' },
  { titulo: 'Prevenção', chave: 'prevencao', icone: '🛡️' },
];

function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function criarIcone(classe, simbolo) {
  const icone = criar('span', classe, simbolo);
  icone.setAttribute('aria-hidden', 'true'); // decorativo
  return icone;
}

function criarLista(itens = []) {
  const lista = criar('ul');
  itens.forEach((texto) => lista.append(criar('li', '', texto)));
  return lista;
}

// Seção recolhível. O atributo "name" faz só uma seção ficar aberta por cartão.
function criarSecao({ titulo, icone }, itens, grupo) {
  const secao = criar('details', 'card-secao');
  secao.setAttribute('name', grupo);

  const resumo = criar('summary');
  resumo.append(criarIcone('card-secao-icone', icone), criar('span', '', titulo));

  secao.append(resumo, criarLista(itens));
  return secao;
}

/**
 * @param {{tipo, categoria, numero, descricao?, icone?, imagem?, imagemAlt?,
 *          sintomas?, impactos?, prevencao?}} malware
 */
export function criarCartao(malware) {
  const cartao = criar('article', 'card malware-card');
  cartao.dataset.category = malware.categoria;

  const simbolo = malware.icone ?? ICONES_CATEGORIA[malware.categoria] ?? ICONE_PADRAO;
  const topo = criar('div', 'card-topo');
  topo.append(
    criarIcone('card-icone', simbolo),
    criar('span', 'tag', malware.categoria),
    criar('span', 'number', malware.numero),
  );
  cartao.append(topo, criar('h2', '', malware.tipo));

  if (malware.descricao) cartao.append(criar('p', 'description', malware.descricao));

  // Imagem opcional (campo "imagem" no JSON, ex.: "img/virus.png")
  if (malware.imagem) {
    const imagem = criar('img', 'card-imagem');
    imagem.src = malware.imagem;
    imagem.alt = malware.imagemAlt ?? `Ilustração: ${malware.tipo}`;
    imagem.loading = 'lazy';
    cartao.append(imagem);
  }

  const grupo = `secoes-${malware.numero}`;
  SECOES.forEach((secao) => cartao.append(criarSecao(secao, malware[secao.chave], grupo)));

  return cartao;
}