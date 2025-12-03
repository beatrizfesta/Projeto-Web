# 🌐 Projeto Web – Sistema de Login, Cadastro e Formulário

Este projeto é um site desenvolvido como **atividade somativa** da disciplina de **Fundamentos de Programação Web**, utilizando apenas **HTML, CSS e JavaScript puro (sem frameworks)**.

O sistema simula uma aplicação simples com:

- **Cadastro de usuário**
- **Login com validação**
- **Controle de acesso usando `localStorage`**
- **Página inicial com saudação personalizada**
- **Formulário com envio via método GET**
- **Página para exibição dos dados enviados**
- **Página “Sobre” explicando o projeto**

---

## 🎯 Objetivo do projeto

O objetivo deste trabalho é:

- Colocar em prática conceitos de **desenvolvimento web front-end**;
- Exercitar a **organização de arquivos** em pastas (`html`, `css`, `js`);
- Implementar **telas de cadastro e login** com validação no lado do cliente;
- Simular **autenticação e sessão** usando `localStorage`;
- Criar um **formulário** com envio dos dados via método **GET** e exibição em outra página;
- Trabalhar com **UX básica** (feedback visual, mensagens de erro/sucesso, alerts).

---

## 🧩 Funcionalidades

### 🔐 Autenticação

- **Cadastro de usuário (`signup.html`)**
  - Campos: nome, usuário, senha e confirmação de senha.
  - Validações:
    - Nome: mínimo de 3 caracteres.
    - Usuário: mínimo de 5 caracteres.
    - Senha: mínimo de 6 caracteres.
    - Confirmação de senha deve ser igual à senha.
  - Exibição de mensagens de **erro** e **sucesso**.
  - Os dados são salvos no `localStorage` em `listaUser`.
  - Redireciona para a página de login após o cadastro.

- **Login (`signin.html`)**
  - Valida se o usuário e senha existem na lista cadastrada no `localStorage`.
  - Exibe mensagem de erro caso os dados estejam incorretos ou campos vazios.
  - Ao logar, gera um **token** e salva no `localStorage`:
    - `token`
    - `userLogado` (objeto com nome, usuário e senha)
  - Redireciona para a página inicial (`index.html`).

- **Proteção de página (`index.js`)**
  - Em `index.html`, o script verifica se existe `token` no `localStorage`.
  - Se não houver, o usuário é redirecionado para `signin.html` com um alerta:
    > "Você precisa estar logado para acessar essa página"
  - Se estiver logado, a página mostra:
    > `Olá, NOME! Seja bem-vindo ao sistema.`

- **Logout**
  - Opção **"Sair"** no menu e no botão da página inicial.
  - Remove `token` e `userLogado` do `localStorage`.
  - Redireciona para `signin.html`.

---

### 📝 Formulário com método GET

- **Formulário (`form.html`)**
  - Campos:
    - Nome
    - E-mail
    - Mensagem
  - Validações:
    - Todos obrigatórios (`required` + validação manual).
    - Alerta caso algum campo esteja vazio:
      > "Por favor, preencha todos os campos corretamente."
  - Envio com método **GET** para `formAction.html`.
  - Antes do envio mostra:
      > "Dados enviados com sucesso!"

- **Recepção dos dados (`formAction.html`)**
  - Lê os parâmetros da URL usando `URLSearchParams`.
  - Recupera `nome`, `email`, `mensagem`.
  - Exibe os dados numa área de resultado:
    - Nome
    - Email
    - Mensagem
  - Exibe um alerta ao carregar a página:
    > "Dados enviados com sucesso!"

---

### ℹ️ Página “Sobre”

- **`about.html`**
  - Explica o contexto do projeto:
    - Atividade somativa da disciplina de **Fundamentos de Programação Web**.
    - Uso de **HTML, CSS e JavaScript**, sem frameworks.
    - Objetivo: demonstrar domínio do lado cliente, validação, organização e interatividade.

---

## 🧱 Estrutura de pastas

```txt
Projeto-Web/
 ├─ html/
 │   ├─ index.html        # Página inicial (após login)
 │   ├─ signin.html       # Tela de login
 │   ├─ signup.html       # Tela de cadastro
 │   ├─ form.html         # Formulário (envio via GET)
 │   ├─ formAction.html   # Página de exibição dos dados enviados
 │   ├─ about.html        # Página "Sobre o Projeto"
 │
 ├─ css/
 │   ├─ menu.css          # Estilo do menu de navegação
 │   ├─ signin.css        # Estilo da tela de login
 │   ├─ signup.css        # Estilo da tela de cadastro
 │   └─ form.css          # (opcional, caso utilizado)
 │
 ├─ js/
 │   ├─ index.js          # Proteção de rota, saudação e navegação
 │   ├─ signin.js         # Lógica do login e exibição da senha
 │   └─ signup.js         # Lógica do cadastro e validações
 │
 └─ README.md
