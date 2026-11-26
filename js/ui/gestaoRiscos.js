// Página gestao-riscos.html: carrega ativos, escopo, riscos e tratamentos.
// Cada seção carrega sozinha: se uma falhar ou estiver vazia, as outras continuam normais.

import { carregarJSON, carregarAmeacas, ARQUIVOS_GESTAO } from '../api/dados.js';
import { calcularRisco } from '../modules/riscos.js';

// Junta cada risco (probabilidade/impacto) à sua ameaça em ameacas.json, sem repetir textos.
async function carregarRiscos() {
  const [riscos, ameacas] = await Promise.all([
    carregarJSON(ARQUIVOS_GESTAO.riscos),
    carregarAmeacas(),
  ]);
  if (!Array.isArray(riscos)) throw new Error('formato inválido (era esperada uma lista).');

  const ameacasPorId = new Map(ameacas.map((ameaca) => [ameaca.id, ameaca]));

  return riscos.map((risco) => {
    const ameaca = ameacasPorId.get(risco.ameacaId);
    const { pxi, nivel } = calcularRisco(risco.probabilidade, risco.impacto);
    const justificativa = [
      risco.justificativaProbabilidade && `P=${risco.probabilidade}: ${risco.justificativaProbabilidade}`,
      risco.justificativaImpacto && `I=${risco.impacto}: ${risco.justificativaImpacto}`,
    ].filter(Boolean);

    return {
      risco: ameaca?.ameaca ?? `Ameaça ${risco.ameacaId} não encontrada em ameacas.json`,
      ativo: ameaca?.ativo,
      causa: ameaca?.causa,
      probabilidade: risco.probabilidade,
      impacto: risco.impacto,
      pxi,
      nivel,
      medida: ameaca?.controle,
      justificativa: justificativa.length ? justificativa : undefined,
    };
  });
}

const TABELAS = [
  {
    id: 'ativos',
    carregar: () => carregarJSON(ARQUIVOS_GESTAO.ativos),
    colunas: ['ativo', 'tipo', 'responsavel'],
    vazio: 'Nenhum ativo cadastrado ainda.',
  },
  {
    id: 'riscos',
    carregar: carregarRiscos,
    colunas: ['risco', 'ativo', 'causa', 'probabilidade', 'impacto', 'pxi', 'nivel', 'medida', 'justificativa'],
    vazio: 'Nenhum risco registrado ainda.',
  },
  {
    id: 'painel',
    carregar: () => carregarJSON(ARQUIVOS_GESTAO.tratamentos),
    colunas: ['risco', 'tratamento', 'responsavel', 'prazo', 'evidencia'],
    vazio: 'Nenhum tratamento definido ainda.',
  },
];

// Valor da célula: texto, ou lista de textos (um por linha). textContent: nunca interpreta HTML.
function criarCelula(valor) {
  const celula = document.createElement('td');
  if (Array.isArray(valor)) {
    valor.forEach((texto) => {
      const linha = document.createElement('div');
      linha.textContent = texto;
      celula.append(linha);
    });
  } else {
    celula.textContent = valor ?? '—';
  }
  return celula;
}

function criarLinha(item, colunas) {
  const linha = document.createElement('tr');
  colunas.forEach((coluna) => linha.append(criarCelula(item[coluna])));
  return linha;
}

function mostrarErro(status, mensagem, erro) {
  status.textContent = `${mensagem}: ${erro.message}`;
  status.classList.add('erro');
}

async function iniciarTabela({ id, carregar, colunas, vazio }) {
  const status = document.querySelector(`#status-${id}`);
  const area = document.querySelector(`#area-${id}`);
  const corpo = document.querySelector(`#corpo-${id}`);
  if (!status || !area || !corpo) return;

  try {
    const linhas = await carregar();
    if (!Array.isArray(linhas)) throw new Error('formato inválido (era esperada uma lista).');

    if (linhas.length === 0) {
      status.textContent = vazio; // lista vazia: mostra o aviso e mantém a tabela oculta
      return;
    }
    corpo.replaceChildren(...linhas.map((linha) => criarLinha(linha, colunas)));
    status.hidden = true;
    area.hidden = false;
  } catch (erro) {
    mostrarErro(status, `Falha ao carregar a seção ${id}`, erro);
  }
}

async function iniciarEscopo() {
  const status = document.querySelector('#status-escopo');
  const area = document.querySelector('#area-escopo');
  const texto = document.querySelector('#escopo-texto');
  const lista = document.querySelector('#objetivos-lista');
  if (!status || !area || !texto || !lista) return;

  try {
    const dados = await carregarJSON(ARQUIVOS_GESTAO.escopo);
    const escopo = String(dados?.escopo ?? '').trim();
    const objetivos = Array.isArray(dados?.objetivos) ? dados.objetivos : [];

    if (!escopo && objetivos.length === 0) {
      status.textContent = 'Escopo e objetivos ainda não definidos.';
      return;
    }
    texto.textContent = escopo || '—';
    lista.replaceChildren(
      ...(objetivos.length ? objetivos : ['—']).map((objetivo) => {
        const item = document.createElement('li');
        item.textContent = objetivo;
        return item;
      }),
    );
    status.hidden = true;
    area.hidden = false;
  } catch (erro) {
    mostrarErro(status, 'Falha ao carregar o escopo', erro);
  }
}

export function iniciarGestaoRiscos() {
  TABELAS.forEach(iniciarTabela);
  iniciarEscopo();
}