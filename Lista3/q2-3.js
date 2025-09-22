//Q2. Programa para calcular a área de uma circunferência dado o valor do raio.


//fazer um programa que eleva o numero ao quadrado
const eleva = (expoente) => (base)=> base**expoente
const quadrado = eleva(2)

const areaCirc = (r, pi=3) => pi*quadrado(r)

console.log(areaCirc(2))