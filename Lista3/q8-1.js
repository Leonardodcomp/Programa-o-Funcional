// Q8. Escrever um programa que calcule o valor de um número elevado à quarta potência. Tente fazer uso do sub-problema de calcular o quadrado de um número qualquer.

const valores = (fn1, fn2, valor1) => fn1(fn2(valor1))

const exponencial = (expoente) => (base) => base **expoente

const quadrado = exponencial(2)


console.log(valores(quadrado,quadrado,2))