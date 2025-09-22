//Q8. Programa para retornar os nn primeiros algarismos de um número inteiro qualquer

const numbers = Array.from({length:1000},(_,i)=> i+1)

console.log(numbers)

const firtNumbers = (numero) => numbers.filter((x)=>x<numero)

console.log(firtNumbers(50))