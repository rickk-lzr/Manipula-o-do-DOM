const numero = document.getElementById("numero");
const btnAdicionar = document.getElementById("adicionar");
const btnZerar = document.getElementById("zerar");

let contador = 0;

function atualizarContador() {
  numero.textContent = contador;
}

btnAdicionar.addEventListener("click", function () {
  contador += 1;
  atualizarContador();
});

btnZerar.addEventListener("click", function () {
  contador = 0;
  atualizarContador();
});
