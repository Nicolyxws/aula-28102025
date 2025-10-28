const {soma, subtrair, multi, dividir} = require('./operacoesmatematicas.js');

const prompt = require ("prompt-sync")()

let A, B = 0
let opcao = -1;

while(opcao !== 0){
    console.log(
    `
    1-soma
    2-subtrair
    3-dividir
    4-multi
    0-sair
    `
    )

opcao =  parseInt(prompt("escolha a operaçao:"))
if (opcao === 0){
    return
}
A = parseInt(prompt("informe parametro A: "))
B = parseInt(prompt("informe parametro B: "))

if (opcao === 1){
    console.log(soma(A, B));
}
else if (opcao === 2){
    console.log(subtrair(A, B));
}
else if (opcao === 3){
    console.log(dividir(A, B));
}
else if (opcao === 4){
    console.log(multi(A, B));
}
else if (opcao === 0){
    console.log("saindo");
}
}

