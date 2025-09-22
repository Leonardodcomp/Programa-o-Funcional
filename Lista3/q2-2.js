//Q2. Programa para calcular a área de uma circunferência dado o valor do raio.

const areaCirc = (fn, r, p=3) => fn(r, p)
const result = areaCirc(((r, p)=> p*r**2),2)

console.log(result)