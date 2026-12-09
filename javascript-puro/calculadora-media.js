function divisão() {

let n1 = Number(prompt("digite o primeiro número: "));
if (n1 < 0 || n1 > 10) {
  console.log("nota inválida");
  return;
}

let n2 = Number(prompt("digite o segundo número: "));
if (n2 < 0 || n2 > 10) {
  console.log("nota inválida");
  return;
}

let n3 = Number(prompt("digite o terceiro número: "));
if (n3 < 0 || n3 > 10) {
  console.log("nota inválida");
  return;
} 

let soma = n1 + n2 + n3;
let div = soma / 3;

if (div >= 7) {
   console.log("você foi aprovado!");
   console.log("sua média foi: " + div);
}
else {
  console.log("você foi reprovado!");
  console.log("sua média foi: " + div);
}
}

divisão();