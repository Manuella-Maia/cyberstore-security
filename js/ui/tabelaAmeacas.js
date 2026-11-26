// Página ameacas.html: carrega o JSON e monta a tabela.

import { carregarAmeacas } from '../api/dados.js';

const COLUNAS = ['ameaca', 'causa', 'ativo', 'impacto', 'controle'];

function criarLinha(item) {
  const linha = document.createElement('tr');
  COLUNAS.forEach((coluna) => {
    const celula = document.createElement('td');
    celula.textContent = item[coluna] ?? '—';
    linha.append(celula);
  });
  return linha;
}

export async function iniciarTabelaAmeacas() {
  const status = document.querySelector('#status');
  const area = document.querySelector('#area-tabela');
  const corpo = document.querySelector('#tabela-corpo');
  if (!status || !area || !corpo) return;

  try {
    const ameacas = await carregarAmeacas();
    corpo.replaceChildren(...ameacas.map(criarLinha));
    status.hidden = true;
    area.hidden = false;
  } catch (erro) {
    status.textContent = `Falha ao carregar a tabela: ${erro.message}`;
    status.classList.add('erro');
  }
}