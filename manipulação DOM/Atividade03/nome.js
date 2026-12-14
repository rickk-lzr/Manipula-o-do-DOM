const inputNome = document.getElementById("nome");
const btnMostrar = document.getElementById("mostrar");
const btnLimpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");

function mostrarNome() {
  const nomeDigitado = inputNome.value.trim();
  resultado.textContent = `Nome do Aluno: ${nomeDigitado}`;
}

function limparCampos() {
  inputNome.value = "";
  resultado.textContent = "";
}

btnMostrar.addEventListener("click", mostrarNome);
btnLimpar.addEventListener("click", limparCampos);