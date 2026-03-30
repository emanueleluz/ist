// Função de login
function login(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('errorMessage');
  const successMessage = document.getElementById('successMessage');
  const btnLogin = document.getElementById('btnLogin');
  const loading = document.getElementById('loading');

  // Limpar mensagens anteriores
  errorMessage.style.display = 'none';
  successMessage.style.display = 'none';

  // Validação básica
  if (!email || !password) {
    errorMessage.textContent = 'Por favor, preencha todos os campos.';
    errorMessage.style.display = 'block';
    return;
  }

  if (email.length < 5 || !email.includes('@')) {
    errorMessage.textContent = 'Por favor, insira um email válido.';
    errorMessage.style.display = 'block';
    return;
  }

  if (password.length < 6) {
    errorMessage.textContent = 'A senha deve ter pelo menos 6 caracteres.';
    errorMessage.style.display = 'block';
    return;
  }

  // Mostrar loading
  btnLogin.disabled = true;
  loading.style.display = 'block';

  // Simular autenticação (em produção, isso seria uma chamada à API)
  setTimeout(() => {
    // Armazenar dados de login no localStorage
    localStorage.setItem('user', JSON.stringify({
      email: email,
      loginTime: new Date().toISOString()
    }));

    // Mostrar mensagem de sucesso
    successMessage.textContent = 'Login realizado com sucesso! Redirecionando...';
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