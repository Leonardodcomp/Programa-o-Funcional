/* Q10. Programa para replicar os elementos de uma lista um determinado número de vezes. Exemplo: replica [1,2,3] 4 vezes ---> [1,1,1,1,2,2,2,2,3,3,3,3] */

const numeros = ([x,...xs]) => {
    const lista = [x,...xs]
    if(x===undefined) return ""
    else return [x,x,x,x, ...numeros(xs)]
}

console.log(numeros([1,2,3,4]))