// Q6. Programa para retornar a diferença entre o quadrado da soma dos 10 primeiros números naturais e a soma dos quadrados dos primeiros 10 números naturais. Ou seja, (1+2+3+...+10)**2−(1**2+2**2+3**2+...+10**2)

const numbers = [1,2,3,4,5,6,7,8,9,10]

const quadradoNumbers = numbers.map((x)=>x**2)

console.log(quadradoNumbers)

const somaReduce = (acc,number)=> acc+number

const somaNumbers = numbers.reduce(somaReduce,0)
console.log(somaNumbers)
const somaQuadradoNumbers = quadradoNumbers.reduce(somaReduce,0)
console.log(somaQuadradoNumbers)

//const result = somaNumbers**2 - somaQuadradoNumbers

console.log(somaNumbers**2 - somaNumbers)

