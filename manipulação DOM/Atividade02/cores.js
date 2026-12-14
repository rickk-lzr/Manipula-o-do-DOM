const botaoVermelho = document.querySelector("#vermelho");
const botaoVerde = document.querySelector("#verde");

let vermelhoInvertido = false;
let verdeInvertido = false;

botaoVermelho.addEventListener("click", function () {
  if (!vermelhoInvertido) {
    botaoVermelho.style.backgroundColor = "white";
    botaoVermelho.style.color = "red";
    vermelhoInvertido = true;
  } else {
    botaoVermelho.style.backgroundColor = "red";
    botaoVermelho.style.color = "white";
    vermelhoInvertido = false;
  }
});

botaoVerde.addEventListener("click", function () {
  if (!verdeInvertido) {
    botaoVerde.style.backgroundColor = "white";
    botaoVerde.style.color = "green";
    verdeInvertido = true;
  } else {
    botaoVerde.style.backgroundColor = "green";
    botaoVerde.style.color = "white";
    verdeInvertido = false;
  }
});