function soma(a, b){
    //console.log("Soma:", soma(15, 20))
    return a + b;
    
}

function subtrair(a, b){
    //console.log("Subtração:", subtrair(30, 15))
    return a - b;
}

function multi(a, b){
    //console.log("Multiplicação:", multi(5, 3))
    return a * b;
}

function dividir(a, b){
    //console.log("Divisão:", dividir(15, 3))
    return a / b
}

module.exports = {soma, subtrair, multi, dividir}