const status = document.getElementById("status");
const indicador = document.getElementById("indicador");
const btnLigar = document.getElementById("ligar");
const btnDesligar = document.getElementById("desligar");
const btnAlternar = document.getElementById("alternar");

let ligada = false;

function ligarMaquina() {
  ligada = true;
  indicador.style.backgroundColor = "green";
  status.textContent = "MÁQUINA LIGADA";
}

function desligarMaquina() {
  ligada = false;
  indicador.style.backgroundColor = "red";
  status.textContent = "MÁQUINA DESLIGADA";
}

function alternarMaquina() {
  if (ligada) {
    desligarMaquina();
  } else {
    ligarMaquina();
  }
}

btnLigar.addEventListener("click", ligarMaquina);
btnDesligar.addEventListener("click", desligarMaquina);
btnAlternar.addEventListener("click", alternarMaquina);