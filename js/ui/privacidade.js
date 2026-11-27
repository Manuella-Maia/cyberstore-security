// Página privacidade.html: validação local do formulário de cadastro sem envio ou persistência.

const EMAIL_SIMPLES_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export function iniciarPrivacidade() {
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