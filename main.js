let jogadores = [];

const input = document.getElementById("jogador-input");
const botao = document.getElementById("btn-adicionar");
const lista = document.getElementById("lista-jogadores");

botao.addEventListener("click", function () {
    let jogador = input.value;

    if (jogador === "") {
        alert("Digite o nome de um jogador!");
    } else {
        jogadores.push(jogador);

        lista.innerHTML = "";

        for (let i = 0; i < jogadores.length; i++) {
            let item = document.createElement("li");
            item.textContent = "🏆 Nº " + (i + 1) + " - " + jogadores[i];
            lista.appendChild(item);
        }

        input.value = "";
    }
});