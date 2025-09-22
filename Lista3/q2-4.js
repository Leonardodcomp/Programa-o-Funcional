//Q2. Programa para calcular a área de uma circunferência dado o valor do raio.


//curryng
const eleva = (expoente) => (base)=> base**expoente
const quadrado = eleva(2)

//funcao anonima

const areaCirc = (fn, r, pi=3) => fn(r,pi);
const resultAreaCirc = areaCirc ((r,pi)=>pi*quadrado(r),2)

console.log(resultAreaCirc)