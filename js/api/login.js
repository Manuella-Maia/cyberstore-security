const ARQUIVO_CADASTROS = "../data/cadastros.json";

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

  const email = document.querySelector("#email").value.trim();
  const senha = document.querySelector("#senha").value;
  const btnEntrar = document.querySelector("#btnEntrar");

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
    btnEntrar.disabled = true;
    btnEntrar.textContent = "Verificando...";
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
    }
  } catch (erro) {
    console.error(erro);
    mostrarFeedback("Erro ao carregar os dados de acesso. Tente novamente.");
  } finally {
    // Reativa o botão caso o login falhe
    btnEntrar.disabled = false;
    btnEntrar.textContent = "Entrar";
  }
}
