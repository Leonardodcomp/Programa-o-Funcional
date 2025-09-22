//Q8. Escrever um programa que calcule o valor de um número elevado à quarta potência. Tente fazer uso do sub-problema de calcular o quadrado de um número qualquer.

function valor (y) {
    return y**2
}

function elevate4 (x){
    return valor(valor(x))
}

console.log(elevate4(2))