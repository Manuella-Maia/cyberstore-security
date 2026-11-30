import { carregarJSON } from './dados.js';

const ARQUIVO_CADASTROS = new URL('../../data/cadastros.json', import.meta.url);
const LIMITE_TENTATIVAS = 3;

function contarTentativas() {
    return Number(sessionStorage.getItem('tentativasLogin')) || 0;
}

export function acessoBloqueado() {
    return contarTentativas() >= LIMITE_TENTATIVAS;
}

export async function autenticar(email, senha) {
    if (acessoBloqueado()) return 'bloqueado';

    const cadastros = await carregarJSON(ARQUIVO_CADASTROS);
    const emailNormalizado = email.trim().toLowerCase();
    const credenciaisValidas = cadastros.some(
        (usuario) => usuario.email.toLowerCase() === emailNormalizado && usuario.senha === senha
    );

    if (credenciaisValidas) {
        sessionStorage.setItem('cadastrado', 'OK');
        // Um login válido encerra a sequência de tentativas inválidas.
        sessionStorage.removeItem('tentativasLogin');
        return 'autorizado';
    }

    const tentativas = contarTentativas() + 1;
    sessionStorage.setItem('tentativasLogin', String(tentativas));
    return tentativas >= LIMITE_TENTATIVAS ? 'bloqueado' : 'recusado';
}
