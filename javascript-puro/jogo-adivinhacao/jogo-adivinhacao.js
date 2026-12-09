let numeroSecreto = Math.floor(Math.random() * 100) + 1;

let entrada;
let tentativa;
let jogoativo = true;
let acertou = false;

while (acertou === false && jogoativo === true) {

  entrada = prompt("Adivinhe o número secreto (1 a 100): ");

  if (entrada === null) {
    jogoativo = false;
    break;
  }

  while (
    entrada.trim() === "" ||
    isNaN(Number(entrada)) ||
    Number(entrada) < 1 ||
    Number(entrada) > 100
  ) {

    entrada = prompt("Entrada inválida! Digite um número entre 1 e 100:");

    if (entrada === null) {
      jogoativo = false;
      break;
    }
  }

  if (jogoativo === true) {

    tentativa = Number(entrada);

    if (tentativa === numeroSecreto) {
      acertou = true;
      alert("Você acertou! Número: " + numeroSecreto);
    }
    else if (tentativa > numeroSecreto) {
      alert("O número secreto é menor!");
    }
    else {
      alert("O número secreto é maior!");
    }
  }
}

if (acertou === true) {
  alert("Parabéns! Você venceu!");
}
else {
  alert("Jogo encerrado. Até a próxima!");
}
