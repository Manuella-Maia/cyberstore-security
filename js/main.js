// Orquestração: cada página declara o seu nome em <body data-pagina="...">.

import { iniciarCatalogo } from './ui/catalogo.js';
import { iniciarTabelaAmeacas } from './ui/tabelaAmeacas.js';
import { iniciarGestaoRiscos } from './ui/gestaoRiscos.js';
import { iniciarPrivacidade } from './ui/privacidade.js';
import { iniciarLogin } from './ui/login.js';

const paginas = {
  login: iniciarLogin,
  catalogo: iniciarCatalogo,
  ameacas: iniciarTabelaAmeacas,
  'gestao-riscos': iniciarGestaoRiscos,
  privacidade: iniciarPrivacidade,
};

paginas[document.body.dataset.pagina]?.();
