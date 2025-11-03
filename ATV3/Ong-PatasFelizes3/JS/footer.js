// Atualiza o ano no rodapé de todas as páginas
export function atualizarAnoRodape() {
  const ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
}
