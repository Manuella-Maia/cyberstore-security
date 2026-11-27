// Página privacidade.html: validação local do cadastro e simulação de direitos do titular sem envio.

const EMAIL_SIMPLES_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MENSAGENS_DIREITOS = {
  consultar:
    'Simulação local (sem envio nem armazenamento): na consulta aos seus dados, seriam exibidos apenas os campos mínimos necessários para a entrega (nome, e-mail e endereço de entrega) referentes ao registro fictício.',
  corrigir:
    'Simulação local (sem envio nem armazenamento): na correção dos seus dados, você poderia atualizar informações incompletas, inexatas ou desatualizadas de nome, e-mail ou endereço de entrega.',
  eliminar:
    'Simulação local (sem envio nem armazenamento): a solicitação de eliminação depende das condições legais aplicáveis, como o cumprimento de obrigações legais ou regulatórias, execução de contrato ou exercício regular de direitos em processo.',
};

function validarCampos({ nome, email, endereco }) {
  const erros = [];

  if (!nome.trim()) {
    erros.push('Informe o nome completo.');
  }

  const emailLimpo = email.trim();
  if (!emailLimpo) {
    erros.push('Informe o e-mail.');
  } else if (!EMAIL_SIMPLES_REGEX.test(emailLimpo)) {
    erros.push('Informe um e-mail válido.');
  }

  if (!endereco.trim()) {
    erros.push('Informe o endereço de entrega.');
  }

  return erros;
}

function iniciarCadastro() {
  const form = document.querySelector('[data-demo-form="privacidade-cadastro"]');
  if (!form) return;

  const campoNome = form.querySelector('#cadastro-nome');
  const campoEmail = form.querySelector('#cadastro-email');
  const campoEndereco = form.querySelector('#cadastro-endereco');
  const botaoValidar = form.querySelector('#cadastro-validar-btn');
  const feedback = form.querySelector('#cadastro-feedback');
  if (!campoNome || !campoEmail || !campoEndereco || !botaoValidar || !feedback) return;

  const campos = [campoNome, campoEmail, campoEndereco];

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
  });

  botaoValidar.addEventListener('click', () => {
    campos.forEach((campo) => campo.removeAttribute('aria-invalid'));

    const erros = validarCampos({
      nome: campoNome.value,
      email: campoEmail.value,
      endereco: campoEndereco.value,
    });

    if (!campoNome.value.trim()) campoNome.setAttribute('aria-invalid', 'true');
    if (!campoEmail.value.trim() || !EMAIL_SIMPLES_REGEX.test(campoEmail.value.trim())) {
      campoEmail.setAttribute('aria-invalid', 'true');
    }
    if (!campoEndereco.value.trim()) campoEndereco.setAttribute('aria-invalid', 'true');

    feedback.hidden = false;
    if (erros.length > 0) {
      feedback.textContent = `Atenção: ${erros.join(' ')} (Nenhum dado enviado ou salvo.)`;
      return;
    }

    feedback.textContent =
      'Campos válidos na simulação local. Nenhum dado foi enviado ou salvo.';
  });
}

function iniciarDireitosTitular() {
  const botoes = document.querySelectorAll('[data-direito-titular]');
  const feedback = document.querySelector('#direitos-feedback');
  if (!botoes.length || !feedback) return;

  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      const acao = botao.dataset.direitoTitular;
      const mensagem = MENSAGENS_DIREITOS[acao];
      if (!mensagem) return;

      feedback.hidden = false;
      feedback.textContent = mensagem;
    });
  });
}

export function iniciarPrivacidade() {
  iniciarCadastro();
  iniciarDireitosTitular();
}