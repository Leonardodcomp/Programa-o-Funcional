// Q8. Escrever um programa que calcule o valor de um número elevado à quarta potência. Tente fazer uso do sub-problema de calcular o quadrado de um número qualquer.

const exponencial = (expoente) => (base) => base **expoente

const quadrado = exponencial(2)

const quartaP = (x) => (x)**2


console.log(quartaP(quadrado(2)))