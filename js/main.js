// Orquestração: cada página declara o seu nome em <body data-pagina="...">.

import { iniciarCatalogo } from './ui/catalogo.js';
import { iniciarTabelaAmeacas } from './ui/tabelaAmeacas.js';

const paginas = {
  catalogo: iniciarCatalogo,
  ameacas: iniciarTabelaAmeacas,
};

paginas[document.body.dataset.pagina]?.();