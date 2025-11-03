import { atualizarAnoRodape } from "./footer.js";

// Lógica específica da página de cadastro
document.addEventListener("DOMContentLoaded", () => {
  atualizarAnoRodape();

  const form = document.getElementById("cadastroForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (nome.length < 3) {
      alert("O nome deve ter pelo menos 3 caracteres.");
      return;
    }

    if (!email.includes("@")) {
      alert("Digite um e-mail válido.");
      return;
    }

    alert("Cadastro enviado com sucesso!");
    form.reset();
  });
});
