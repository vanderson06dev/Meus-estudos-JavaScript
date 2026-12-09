
function calcularMedia() {

  let soma = 0;

  for (let i = 1; i <= 3; i++) {

    let nota = Number(prompt("Digite a " + i + "ª nota:"));

    if (isNaN(nota) || nota < 0 || nota > 10) {
      alert("Nota inválida! Digite um número entre 0 e 10.");
      return;
    }

    soma += nota;
  }

  let media = soma / 3;

  if (media >= 7) {
    alert("Você foi aprovado!");
  } else {
    alert("Você foi reprovado!");
  }

  alert("Sua média foi: " + media.toFixed(2));
}

calcularMedia();
