//Q8. Escrever um programa que calcule o valor de um número elevado à quarta potência. Tente fazer uso do sub-problema de calcular o quadrado de um número qualquer.

const elevate2 = (fn,x) => fn(x)

const elevate4 = (fn,y) => fn(fn(y))

//const result = elevate4((x)=>x**2,2)

//console.log(result)

console.log(elevate4((x)=>x**2,2))

