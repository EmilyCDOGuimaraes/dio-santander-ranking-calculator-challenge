
function saldoVitorias(vitorias, derrotas) {
    let saldo = vitorias - derrotas;
    return saldo;
}

function calculaNivel(vitorias) {
    if (vitorias <= 10) return "Ferro";
    if (vitorias <= 20) return "Bronze";
    if (vitorias <= 50) return "Prata";
    if (vitorias <= 80) return "Ouro";
    if (vitorias <= 90) return "Diamante";
    if (vitorias <= 100) return "Lendário";
    return "Imortal";
} 

function printMensagem(nome, saldo, nivel) {
    return `O Herói ${nome} tem saldo de ${saldo} e está no nível ${nivel}.`;
}

// -- Loop requirement: multiple players --
const jogadores = [
    { nome: "Emily", vitorias: 45, derrotas: 10 },
    { nome: "Mathis", vitorias: 9, derrotas: 2 },
    { nome: "Mabel", vitorias: 120, derrotas: 30 },
];

for (let i = 0; i < jogadores.length; i++) {
    const { nome, vitorias, derrotas } = jogadores[i];

    const saldo = saldoVitorias(vitorias, derrotas);
    const nivel = calculaNivel(vitorias);
    const mensagem = printMensagem(nome, saldo, nivel);

    console.log(mensagem);
}

