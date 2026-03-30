const API = "http://localhost:3000";

/* =========================
   CADASTRO
========================= */
async function cadastrar(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const res = await fetch(`${API}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Erro ao cadastrar");
      return;
    }

    alert("Cadastro realizado com sucesso!");
  } catch (error) {
    console.error(error);
    alert("Erro de conexão com o servidor");
  }
}

/* =========================
   LOGIN
========================= */
async function login(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const res = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Email ou senha inválidos");
      return;
    }

    localStorage.setItem("token", data.token);

    alert("Login realizado com sucesso!");
    window.location.href = "index.html"; // redireciona após login

  } catch (error) {
    console.error(error);
    alert("Erro de conexão com o servidor");
  }
}