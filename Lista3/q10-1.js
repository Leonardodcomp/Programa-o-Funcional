//Q10. Escreva um programa que dados o primeiro nome e o último sobrenome de uma pessoa qualquer, retorne-os em forma de citação bibliográfica conforme exemplo: Fulano Santos --> Santos, Fulano.


const valores = (fn,nome, sobrenome) => fn(nome,sobrenome)

const citacao = (x,y) => `${y}, ${x}`

console.log(valores(citacao,'Fernando', 'De noronha'))



