const caixa = document.getElementById("caixa");
const status = document.getElementById("status");

function selecionarCor(corCss, nomeCor) {
  caixa.style.backgroundColor = corCss;
  status.textContent = `Cor selecionada: ${nomeCor}`;
}

function restaurarPainel() {
  caixa.style.backgroundColor = "gray";
  status.textContent = "Nenhuma cor selecionada";
}

document.getElementById("azul").addEventListener("click", () => selecionarCor("blue", "Azul"));
document.getElementById("verde").addEventListener("click", () => selecionarCor("green", "Verde"));
document.getElementById("vermelho").addEventListener("click", () => selecionarCor("red", "Vermelho"));
document.getElementById("restaurar").addEventListener("click", restaurarPainel);
