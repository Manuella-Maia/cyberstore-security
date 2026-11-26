// Página malware.html: carrega os dados, monta os cartões e liga o filtro.

import { carregarMalwares } from '../api/dados.js';
import { filtrarItens, SITUACAO } from '../modules/filtro.js';
import { criarCartao } from './cartoes.js';

const TAMANHO_MAXIMO_EXIBIDO = 40;

function recortar(texto) {
  return texto.length > TAMANHO_MAXIMO_EXIBIDO
    ? texto.slice(0, TAMANHO_MAXIMO_EXIBIDO) + '…'
    : texto;
}

function textoContagem(total) {
  if (total === 0) return 'Nenhuma ameaça encontrada';
  return total === 1 ? '1 ameaça encontrada' : `${total} ameaças encontradas`;
}

export async function iniciarCatalogo() {
  const campoBusca = document.querySelector('#search');
  const campoCategoria = document.querySelector('#category');
  const contador = document.querySelector('#count');
  const aviso = document.querySelector('#empty');
  const grade = document.querySelector('#malware-grid');
  if (!campoBusca || !campoCategoria || !contador || !aviso || !grade) return;

  const mensagemPadrao = aviso.textContent;

  // 1) Carrega os dados e monta os cartões
  let itens;
  try {
    const malwares = await carregarMalwares();
    itens = malwares.map((malware, indice) => {
      const dados = {
        ...malware,
        categoria: malware.categoria ?? 'Outros',
        numero: String(indice + 1).padStart(2, '0'),
      };
      return { nome: dados.tipo, categoria: dados.categoria, elemento: criarCartao(dados) };
    });
  } catch (erro) {
    contador.textContent = `Falha ao carregar o catálogo: ${erro.message}`;
    contador.classList.add('erro');
    return;
  }

  grade.replaceChildren(...itens.map((item) => item.elemento));

  // 2) Preenche o seletor com as categorias existentes (sem repetir)
  const categorias = [...new Set(itens.map((item) => item.categoria))];
  campoCategoria.append(...categorias.map((categoria) => new Option(categoria, categoria)));

  // 3) Filtro por nome ou categoria
  function aplicarFiltro() {
    const { resultado, total, situacao } = filtrarItens(itens, {
      termo: campoBusca.value,
      categoria: campoCategoria.value,
    });
    const visiveis = new Set(resultado);

    itens.forEach((item) => {
      item.elemento.hidden = !visiveis.has(item);
    });

    contador.textContent = textoContagem(total);
    aviso.hidden = situacao !== SITUACAO.INEXISTENTE;

    if (situacao === SITUACAO.INEXISTENTE) {
      const digitado = campoBusca.value.trim().replace(/\s+/g, ' ');
      // textContent evita injeção de HTML pelo que foi digitado
      aviso.textContent = digitado
        ? `Nenhum malware encontrado para "${recortar(digitado)}". Tente outro termo.`
        : mensagemPadrao;
    }
  }

  campoBusca.addEventListener('input', aplicarFiltro);
  campoCategoria.addEventListener('change', aplicarFiltro);
  aplicarFiltro(); // sincroniza ao abrir (inclui valores restaurados pelo navegador)
}