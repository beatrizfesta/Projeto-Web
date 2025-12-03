// Verifica se o usuário está autenticado (se existe um token no localStorage)
if (localStorage.getItem("token") === null) {
  // Caso não esteja logado, exibe um alerta e redireciona para a página de login
  alert("Você precisa estar logado para acessar essa página");
  window.location.href = "signin.html"; 
} else {
  // Se estiver logado, pega os dados do usuário logado salvos no localStorage
  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  // Seleciona o elemento onde a saudação será exibida
  const logado = document.querySelector("#logado");
  // Exibe uma saudação personalizada usando o nome do usuário
  logado.innerHTML = `Olá, <strong>${userLogado.nome}</strong>! Seja bem-vindo ao sistema.`;
}

// Função ao clicar em "Sair" no menu ou botão
function sair() {
  // Remove os dados de autenticação do localStorage
  localStorage.removeItem("token");
  localStorage.removeItem("userLogado");
  // Redireciona o usuário para a página de login
  window.location.href = "signin.html";
}

// Função que redireciona para a página do formulário
function formulario() {
  window.location.href = "form.html";
}

// Função que redireciona para a página "Sobre"
function sobre() {
  window.location.href = "about.html";
}


