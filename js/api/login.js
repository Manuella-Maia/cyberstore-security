const ARQUIVO_CADASTROS = "../data/cadastros.json";
let tentativaslogin = 0

async function buscarCadastros() {
    const resposta = await fetch(ARQUIVO_CADASTROS);

    if (!resposta.ok) {
        throw new Error(`Erro ao buscar os cadastros. Status: ${resposta.status}`);
    }

    const dados = await resposta.json();
    return dados;
}

// Função auxiliar para exibir mensagens coloridas na tela
function mostrarFeedback(mensagem, tipo = "erro") {
    const feedback = document.querySelector("#feedback");
    feedback.textContent = mensagem;
    feedback.style.color = tipo === "sucesso" ? "#16a34a" : "#dc2626";
}

async function login(event) {
    event.preventDefault();
    // Lê o número de tentativas salvas (ou começa em 0 se ainda não houver nenhuma)
    const tentativas = Number(sessionStorage.getItem("tentativasLogin")) || 0;
    const btnEntrar = document.querySelector("#btnEntrar");

    if (tentativas >= 3) {
        // Bloqueia o botão
        btnEntrar.disabled = true;
        mostrarFeedback("Acesso bloqueado após 3 tentativas.");
        return
    } else {
        // Mantém o botão liberado
        btnEntrar.disabled = false;
    }


    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value;


    // 1. Validação de campos vazios
    if (!email || !senha) {
        mostrarFeedback("Preencha o e-mail e a senha.");
        return;
    }

    // 2. Validação básica de formato de e-mail
    if (!email.includes("@") || !email.includes(".")) {
        mostrarFeedback("Digite um endereço de e-mail válido.");
        return;
    }

    try {
        // Feedback de carregamento e bloqueio de cliques duplos
     
        mostrarFeedback("");

        const cadastros = await buscarCadastros();

        // Compara o e-mail ignorando maiúsculas/minúsculas
        const cadastrado = cadastros.find(
            (usuario) =>
                usuario.email.toLowerCase() === email.toLowerCase() &&
                usuario.senha === senha
        );

        if (cadastrado) {
            sessionStorage.setItem("cadastrado", "OK");
            mostrarFeedback("Login realizado! Redirecionando...", "sucesso");

            setTimeout(() => {
                window.location.replace("/index.html");
            }, 1000);
        } else {
            mostrarFeedback("E-mail ou senha incorretos.");
            tentativaslogin++;
            sessionStorage.setItem("tentativasLogin", tentativaslogin);
            
        }
    } catch (erro) {
        console.error(erro);
        mostrarFeedback("Erro ao carregar os dados de acesso. Tente novamente.");
    }
}
