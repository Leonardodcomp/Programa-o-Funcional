//Dada uma lista com 5 elementos, [100, 80, 60, 120, 90], devolva a soma de todos os elementos, só que usando Map no resultado, ou seja, uma lista com o mesmo resultado repetido 5 vezes

const numeros = [100, 80, 60, 120, 90]

const somaReduce = (acc,numero) => acc+numero

const somaGeral = numeros.reduce(somaReduce,0)

const resultadoFinal = (lista) => lista.map((x)=>somaGeral)

console.log(resultadoFinal(numeros))