//Q5. Programa para somar todos os múltiplos de 3 e os múltiplos de 5, que são menores que 1000

const lista100 = () => Array.from({length:1000}, (_,i) => i+1)

const multiplos3 = (lista) => lista.filter((x)=> x%3==0)

const multiplos5 = (lista) => lista.filter((x)=> x%5 == 0)

const reduce3 = multiplos3(lista100()).reduce((acc,x)=> acc+x, 0)

const reduce5 = multiplos5(lista100()).reduce((acc,x)=> acc+x, 0)




console.log(reduce3)
console.log(reduce5)


