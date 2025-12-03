// Seleciona o ícone do olho (mostrar/ocultar senha)
let btn = document.querySelector('.fa-eye')

// Adiciona evento de clique no ícone
btn.addEventListener('click', ()=>{
  let inputSenha = document.querySelector('#senha')
  
  // Alterna o tipo do input entre 'password' e 'text'
  if(inputSenha.getAttribute('type') == 'password'){
    inputSenha.setAttribute('type', 'text') // Mostra a senha
  } else {
    inputSenha.setAttribute('type', 'password') // Oculta a senha
  }
})

// Função ao clicar no botão "Entrar"
function entrar(){
  // Captura os campos e elementos da tela
  let usuario = document.querySelector('#usuario');
  let userLabel = document.querySelector('#userLabel');

  let senha = document.querySelector('#senha');
  let senhaLabel = document.querySelector('#senhaLabel');

  let msgError = document.querySelector('#msgError');
  // Inicializa a lista de usuários
  let listaUser = JSON.parse(localStorage.getItem('listaUser') || '[]');

  // Armazena o usuário validado
  let userValid = {
    nome: '',
    user: '',
    senha: ''
  };

  // Verifica se há correspondência nos dados cadastrados
  listaUser.forEach((item) => {
    if (usuario.value === item.userCad && senha.value === item.senhaCad) {
      userValid = {
        nome: item.nomeCad,
        user: item.userCad,
        senha: item.senhaCad
      };
    }
  });

  // Validação de campos vazios
  if (usuario.value.trim() === '' || senha.value.trim() === '') {
    msgError.setAttribute('style', 'display: block');
    msgError.innerHTML = 'Preencha todos os campos';
    usuario.focus();
    return;
  }

  // Verifica se o usuário encontrado é válido, faz login e gera token
  if (usuario.value === userValid.user && senha.value === userValid.senha) {
    let token = Math.random().toString(16).substr(2) + Math.random().toString(16).substr(2);
    // Salva o token e os dados do usuário logado no localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('userLogado', JSON.stringify(userValid));
    window.location.href = "../html/index.html"; // Redireciona para a página principal
  } else {
    // Se os dados estiverem incorretos, mostra o erro na tela
    userLabel.style.color = 'red';
    usuario.style.borderColor = 'red';
    senhaLabel.style.color = 'red';
    senha.style.borderColor = 'red';
    msgError.setAttribute('style', 'display: block');
    msgError.innerHTML = 'Usuário ou senha incorretos';
    usuario.focus();
  }
}

