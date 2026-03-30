// Função para validar senha
function validarSenha(senha) {
  const requisitos = {
    minimo: senha.length >= 6,
    maiuscula: /[A-Z]/.test(senha),
    minuscula: /[a-z]/.test(senha),
    numero: /[0-9]/.test(senha)
  };
  return requisitos;
}

// Atualizar indicador de requisitos da senha
document.addEventListener('DOMContentLoaded', function() {
  const passwordInput = document.getElementById('password');
  
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const requisitos = validarSenha(this.value);
      
      const minCheck = document.getElementById('minCheck');
      const maiusCheck = document.getElementById('maiusCheck');
      const minusCheck = document.getElementById('minusCheck');
      const numeroCheck = document.getElementById('numeroCheck');
      
      if (minCheck) minCheck.textContent = requisitos.minimo ? '✓' : '';
      if (minCheck) minCheck.className = requisitos.minimo ? 'requirement-check valid' : 'requirement-check';
      
      if (maiusCheck) maiusCheck.textContent = requisitos.maiuscula ? '✓' : '';
      if (maiusCheck) maiusCheck.className = requisitos.maiuscula ? 'requirement-check valid' : 'requirement-check';
      
      if (minusCheck) minusCheck.textContent = requisitos.minuscula ? '✓' : '';
      if (minusCheck) minusCheck.className = requisitos.minuscula ? 'requirement-check valid' : 'requirement-check';
      
      if (numeroCheck) numeroCheck.textContent = requisitos.numero ? '✓' : '';
      if (numeroCheck) numeroCheck.className = requisitos.numero ? 'requirement-check valid' : 'requirement-check';
    });
  }
});

// Função de cadastro
function cadastrar(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('errorMessage');
  const successMessage = document.getElementById('successMessage');
  const btnCadastro = document.getElementById('btnCadastro');
  const loading = document.getElementById('loading');

  // Limpar mensagens anteriores
  errorMessage.style.display = 'none';
  successMessage.style.display = 'none';

  // Validação básica
  if (!name || !email || !password) {
    errorMessage.textContent = 'Por favor, preencha todos os campos.';
    errorMessage.style.display = 'block';
    return;
  }

  if (name.length < 3) {
    errorMessage.textContent = 'O nome deve ter pelo menos 3 caracteres.';
    errorMessage.style.display = 'block';
    return;
  }

  if (email.length < 5 || !email.includes('@') || !email.includes('.')) {
    errorMessage.textContent = 'Por favor, insira um email válido.';
    errorMessage.style.display = 'block';
    return;
  }

  if (password.length < 6) {
    errorMessage.textContent = 'A senha deve ter pelo menos 6 caracteres.';
    errorMessage.style.display = 'block';
    return;
  }

  const requisitos = validarSenha(password);
  if (!requisitos.maiuscula || !requisitos.minuscula || !requisitos.numero) {
    errorMessage.textContent = 'A senha deve conter maiúscula, minúscula e número.';
    errorMessage.style.display = 'block';
    return;
  }

  // Verificar se email já existe (simulado)
  const usuariosExistentes = JSON.parse(localStorage.getItem('usuarios') || '[]');
  if (usuariosExistentes.some(u => u.email === email)) {
    errorMessage.textContent = 'Este email já está cadastrado.';
    errorMessage.style.display = 'block';
    return;
  }

  // Mostrar loading
  btnCadastro.disabled = true;
  loading.style.display = 'block';

  // Simular cadastro (em produção, isso seria uma chamada à API)
  setTimeout(() => {
    // Armazenar novo usuário
    const novoUsuario = {
      id: Date.now(),
      name: name,
      email: email,
      password: password, // Em produção, nunca armazenar senha em texto plano!
      dataCadastro: new Date().toISOString()
    };

    usuariosExistentes.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosExistentes));

    // Armazenar dados de login
    localStorage.setItem('user', JSON.stringify({
      id: novoUsuario.id,
      name: name,
      email: email,
      loginTime: new Date().toISOString()
    }));

    // Mostrar mensagem de sucesso
    successMessage.textContent = 'Cadastro realizado com sucesso! Redirecionando...';
    successMessage.style.display = 'block';
    loading.style.display = 'none';

    // Redirecionar para página inicial após 1.5 segundos
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  }, 1000);
}

// Verificar se usuário já está logado
window.addEventListener('load', function() {
  const user = localStorage.getItem('user');
  if (user) {
    // Se já está logado, redirecionar para página inicial
    window.location.href = 'index.html';
  }
});
