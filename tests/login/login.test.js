import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import htmlLogin from '../../login.html?raw';
import { autenticar } from '../../js/api/login.js';
import { iniciarLogin } from '../../js/ui/login.js';

const cadastro = { email: 'cliente@example.test', senha: 'senha-de-teste' };
const senhaIncorreta = 'outra-senha';

function abrirPagina() {
    // Usa o formulário real para manter os testes alinhados à página.
    const pagina = new DOMParser().parseFromString(htmlLogin, 'text/html');
    document.body.innerHTML = pagina.body.innerHTML;
    iniciarLogin();
    return screen.getByRole('button', { name: 'Entrar no Sistema' });
}

async function preencherCredenciais(usuario, senha) {
    await usuario.type(screen.getByLabelText('E-mail corporativo'), cadastro.email);
    await usuario.type(screen.getByLabelText('Senha'), senha);
}

beforeEach(() => {
    // Só a consulta de cadastros é simulada.
    vi.stubGlobal('fetch', vi.fn(async () => Response.json([cadastro])));
});

afterEach(() => vi.unstubAllGlobals());

describe('Regras de autenticação', () => {
    it('LOGIN-01 — aceita credenciais válidas e confirma a sessão', async () => {
        const resultado = await autenticar(cadastro.email, cadastro.senha);

        expect(resultado).toBe('autorizado');
        expect(sessionStorage.getItem('cadastrado')).toBe('OK');
    });

    it('LOGIN-02 — recusa a segunda tentativa inválida e permite uma nova tentativa', async () => {
        sessionStorage.setItem('tentativasLogin', '1');
        const resultado = await autenticar(cadastro.email, senhaIncorreta);

        expect(resultado).toBe('recusado');
        expect(sessionStorage.getItem('tentativasLogin')).toBe('2');
        expect(sessionStorage.getItem('cadastrado')).toBeNull();

        await expect(autenticar(cadastro.email, cadastro.senha)).resolves.toBe('autorizado');
        expect(sessionStorage.getItem('tentativasLogin')).toBeNull();
    });

    it('LOGIN-03 — bloqueia o acesso na terceira tentativa inválida', async () => {
        sessionStorage.setItem('tentativasLogin', '2');
        const resultado = await autenticar(cadastro.email, senhaIncorreta);

        expect(resultado).toBe('bloqueado');
        expect(sessionStorage.getItem('tentativasLogin')).toBe('3');
        expect(sessionStorage.getItem('cadastrado')).toBeNull();
    });

    it('LOGIN-04 — mantém o bloqueio mesmo com credenciais válidas', async () => {
        sessionStorage.setItem('tentativasLogin', '3');
        const resultado = await autenticar(cadastro.email, cadastro.senha);

        expect(resultado).toBe('bloqueado');
        expect(sessionStorage.getItem('cadastrado')).toBeNull();
        expect(fetch).not.toHaveBeenCalled();
    });
});

describe('Exibição inicial da página', () => {
    it('LOGIN-05 — exibe os campos vazios e o botão disponível, sem mensagem', () => {
        const entrar = abrirPagina();

        expect(screen.getByLabelText('E-mail corporativo').value).toBe('');
        expect(screen.getByLabelText('Senha').value).toBe('');
        expect(entrar.disabled).toBe(false);
        expect(screen.getByRole('status').textContent).toBe('');
    });
});

describe('Integração entre o formulário e a autenticação', () => {
    let usuario;
    let entrar;

    beforeEach(() => {
        // Controla o atraso do redirecionamento após um login válido.
        vi.useFakeTimers();
        usuario = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
        entrar = abrirPagina();
    });

    afterEach(() => vi.useRealTimers());

    it('LOGIN-06 — confirma o acesso após o envio de credenciais válidas', async () => {
        await preencherCredenciais(usuario, cadastro.senha);
        await usuario.click(entrar);

        expect(screen.getByRole('status').textContent).toMatch(/login realizado/i);
    });

    it.each(['E-mail corporativo', 'Senha'])(
        'LOGIN-07 — identifica o campo vazio e permite corrigi-lo (%s)',
        async (rotulo) => {
            await preencherCredenciais(usuario, cadastro.senha);
            const campo = screen.getByLabelText(rotulo);
            const valorCorreto = campo.value;
            const aoInvalidar = vi.fn();
            campo.addEventListener('invalid', aoInvalidar);

            await usuario.clear(campo);
            await usuario.click(entrar);

            expect(aoInvalidar).toHaveBeenCalledOnce();
            expect(fetch).not.toHaveBeenCalled();
            expect(entrar.disabled).toBe(false);

            await usuario.type(campo, valorCorreto);
            await usuario.click(entrar);
            expect(screen.getByRole('status').textContent).toMatch(/login realizado/i);
        }
    );

    it('LOGIN-08 — permite duas recusas e mostra o bloqueio no terceiro envio', async () => {
        await preencherCredenciais(usuario, senhaIncorreta);
        const feedback = screen.getByRole('status');

        for (let tentativa = 1; tentativa <= 2; tentativa++) {
            await usuario.click(entrar);
            expect(feedback.textContent).toMatch(/e-mail ou senha incorretos/i);
            expect(entrar.disabled).toBe(false);
        }

        await usuario.click(entrar);
        expect(feedback.textContent).toMatch(/acesso bloqueado/i);
        expect(entrar.disabled).toBe(true);
    });
});
