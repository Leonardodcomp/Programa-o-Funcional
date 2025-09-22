//Q10. Programa para replicar os elementos de uma lista um determinado número de vezes. Exemplo: replica [1,2,3] 4 vezes ---> [1,1,1,1,2,2,2,2,3,3,3,3]

const numbers = Array.from({length: 10}, (_,i)=> i+1)

console.log(numbers)

const stringados = numbers.map(String)

console.log(stringados)

const replicas = (repetidor) => stringados.map((x)=>x.repeat(repetidor))

console.log(replicas(8))