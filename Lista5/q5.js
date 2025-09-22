//Q5. Programa para somar todos os múltiplos de 3 e os múltiplos de 5, que são menores que 1000

const gerarLista = () => Array.from({length: 1000}, (_,i)=> i+1);

const multiplos3 = (lista) => lista.filter((x)=>x%3==0)

const multiplos5 = (lista) => lista.filter((x)=>x%5 == 0)

console.log(multiplos3(gerarLista()))

console.log(multiplos5(gerarLista()))

const somaReduce = (acc,numero) => acc+numero

const somaMultiplo3 = (lista) => lista.reduce(somaReduce,0)

const somaMultiplo5 = (lista) => lista.reduce(somaReduce,0)

console.log(somaMultiplo3(multiplos3(gerarLista())))
console.log(somaMultiplo5(multiplos5(gerarLista())))




