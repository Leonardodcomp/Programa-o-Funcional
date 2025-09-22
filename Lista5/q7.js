//Q7. Programa para retornar a lista de todos os números primos menores que um número natural n qualquer

const numbers = Array.from({length:100},(_,i)=> i+1)

const impares = number.filter((x)=> x==2 || x%2 !==0 )

const primos = impares.filter((x)=> x==3 || x%3 !== 0).filter((x)=> x==5 || x%5 !== 0).filter((x)=> x==7 || x%7 !== 0)

console.log(primos)

const resultPrimos = (numero) => primos.filter((x)=>x<=numero)

console.log(resultPrimos(10))