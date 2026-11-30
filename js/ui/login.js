import { acessoBloqueado, autenticar } from '../api/login.js';

export function iniciarLogin() {
    const formulario = document.querySelector('.login-form');
    const { email, senha } = formulario.elements;
    const entrar = formulario.querySelector('button[type="submit"]');
    const feedback = formulario.querySelector('#feedback');

    function mostrarFeedback(mensagem, sucesso = false) {
        feedback.textContent = mensagem;
        feedback.style.color = sucesso ? '#16a34a' : '#dc2626';
    }

    function mostrarBloqueio() {
        entrar.disabled = true;
        mostrarFeedback('Acesso bloqueado após 3 tentativas.');
    }

    if (acessoBloqueado()) mostrarBloqueio();

    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        if (entrar.disabled) return;

        if (!email.value.includes('.')) {
            mostrarFeedback('Digite um endereço de e-mail válido.');
            return;
        }

        // Aguarda a consulta antes de aceitar outro envio.
        entrar.disabled = true;
        feedback.textContent = '';

        try {
            const resultado = await autenticar(email.value, senha.value);
            if (resultado === 'bloqueado') {
                mostrarBloqueio();
                return;
            }
            if (resultado === 'autorizado') {
                mostrarFeedback('Login realizado! Redirecionando...', true);
                setTimeout(() => window.location.replace('index.html'), 1000);
                return;
            }
            mostrarFeedback('E-mail ou senha incorretos.');
        } catch (erro) {
            console.error(erro);
            mostrarFeedback('Erro ao carregar os dados de acesso. Tente novamente.');
        }
        entrar.disabled = false;
    });
}
