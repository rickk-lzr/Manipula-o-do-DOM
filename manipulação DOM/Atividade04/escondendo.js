const mensagem = document.getElementById("mensagem");
const botaoAlternar = document.getElementById("alternar");
let visivel = true;

botaoAlternar.addEventListener("click", function () {
  if (visivel) {
    mensagem.style.display = "none";
    botaoAlternar.textContent = "Mostrar";
    visivel = false;
  } else {
    mensagem.style.display = "block";
    botaoAlternar.textContent = "Esconder";
    visivel = true;
  }
});
