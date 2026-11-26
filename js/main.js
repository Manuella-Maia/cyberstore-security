// Orquestração: cada página declara o seu nome em <body data-pagina="...">.

import { iniciarCatalogo } from './ui/catalogo.js';
import { iniciarTabelaAmeacas } from './ui/tabelaAmeacas.js';
import { iniciarGestaoRiscos } from './ui/gestaoRiscos.js';

const paginas = {
  catalogo: iniciarCatalogo,
  ameacas: iniciarTabelaAmeacas,
  'gestao-riscos': iniciarGestaoRiscos,
};

paginas[document.body.dataset.pagina]?.();