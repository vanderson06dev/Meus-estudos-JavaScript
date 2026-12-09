const lista = JSON.parse(localStorage.getItem("lista")) || [];

let menu = prompt("oq você gostaria de fazer?");

if (menu === "adicionar"){
 let produto = prompt("qual produto deseja adicionar?");
 lista.push(produto);
 localStorage.setItem("lista", JSON.stringify(lista));
 console.log(produto + " adicionado!");
}

  else if (menu === "visualizar"){

let recuperada = JSON.parse(localStorage.getItem("lista"));
for (let i = 0; i< recuperada.length; i++){
  console.log(i+1 + "-" + recuperada[i]);
  
}
  } 
  
  else if (menu === "sair"){
    console.log("você saiu!");
  }
  else {
    console.log("opção inválida!");
  }