const pedra = document.getElementById("pedra");
const papel = document.getElementById("papel");
const tesoura = document.getElementById("tesoura");
const resultado = document.getElementById("resultado");
const escolha = document.getElementById("escolha");
const reiniciar = document.getElementById("reiniciar")

reiniciar.addEventListener("click", function() {
    location.reload();
});

pedra.addEventListener("click", function () {
    jogar("pedra");
});

papel.addEventListener("click", function() {
    jogar("papel");
});

tesoura.addEventListener("click", function() {
    jogar("tesoura");
});

function jogar(jogador) {
    const opcoes = ["pedra", "papel", "tesoura"];
    const sorteio = Math.floor(Math.random() * 3);
    const computador = opcoes[sorteio];

    resultado.classList.remove("animar");
    void resultado.offsetWidth;
    resultado.classList.add("animar");

    escolha.innerHTML = "Jogador: " + jogador +
    "<br>Computador: " + computador;
    if (jogador === computador) {
        resultado.innerHTML = "Empate";
    } 
    else if ((jogador === "pedra" &&
         computador === "tesoura") || 
         (jogador === "papel" && 
           computador === "pedra") ||
         (jogador === "tesoura" && computador === "papel")
         ) {
            resultado.innerHTML = "<strong>você ganhou!</strong>";
         } else {
            resultado.innerHTML = "<h4><strong>PERDEUUU!</strong></h4>"
         }  

}