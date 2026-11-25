// Filtro do catálogo. Não interfere na página inicial.
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const cards = document.querySelectorAll('.malware-card');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function filterCards() {
    const term = normalize(search.value.trim());
    let total = 0;
    cards.forEach(card => {
        const name = normalize(card.querySelector('h2').textContent);
        const matches = name.includes(term) && (!category.value || card.dataset.category === category.value);
        card.hidden = !matches;
        if (matches) total++;
    });
    document.querySelector('#count').textContent = `${total} ameaça(s) encontrada(s)`;
    document.querySelector('#empty').hidden = total !== 0;
}
if (search && category) {
    search.addEventListener('input', filterCards);
    category.addEventListener('change', filterCards);
}





// SCRIPT PARA AMEACAS.HTML 


    const ENDPOINT_JSON = './data/ameacas.json';

    function criarCelula(texto) {
      const td = document.createElement('td');
      td.textContent = texto;
      return td;
    }

    function renderizarTabela(listaAmeacas) {
      const tabela = document.getElementById('tabela-ameacas');
      const tbody = document.getElementById('tabela-corpo');
      const status = document.getElementById('status');

      tbody.innerHTML = '';

      listaAmeacas.forEach((item) => {
        const tr = document.createElement('tr');
        tr.appendChild(criarCelula(item.ameaca));
        tr.appendChild(criarCelula(item.causa));
        tr.appendChild(criarCelula(item.ativo));
        tr.appendChild(criarCelula(item.impacto));
        tr.appendChild(criarCelula(item.controle));
        tbody.appendChild(tr);
      });

      status.hidden = true;
      tabela.hidden = false;
    }

    async function carregarERenderizar() {
      const status = document.getElementById('status');
      try {
        const resposta = await fetch(ENDPOINT_JSON);
        if (!resposta.ok) {
          throw new Error(`Erro HTTP ${resposta.status} ao buscar o JSON.`);
        }
        const dados = await resposta.json();
        renderizarTabela(dados);
      } catch (erro) {
        status.textContent = `Falha ao carregar a tabela: ${erro.message}`;
        status.classList.add('erro');
      }
    }

    document.addEventListener('DOMContentLoaded', carregarERenderizar);