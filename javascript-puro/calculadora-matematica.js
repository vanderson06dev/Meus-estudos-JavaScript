let conta = prompt("Digite sua operação matemática");

if (conta.includes("+")){
  console.log("operação de adição identificada!");
  let partes = conta.split("+");

  let número1 = Number(partes[0]);
  let número2 = Number(partes[1]);

  console.log("o resultado é: ", número1 + número2);
}
else if (conta.includes("-")){
  console.log("operação de subtração identificada!");
  let partes = conta.split("-");

  let número1 = Number(partes[0]);
  let número2 = Number(partes[1]);

  console.log("o resultado é: ", número1 - número2);
}
else if (conta.includes("*")){
  console.log("operação de multiplicação identificada!");
  let partes = conta.split("*");

  let número1 = Number(partes[0]);
  let número2 = Number(partes[1]);

  console.log("o resultado é: ", número1 * número2);
}
else if (conta.includes("/")){
  console.log("operação de divisão identificada!");
  let partes = conta.split("/");

  let número1 = Number(partes[0]);
  let número2 = Number(partes[1]);

  console.log("o resultado é: ", número1 / número2);
}