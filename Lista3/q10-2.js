//Q10. Escreva um programa que dados o primeiro nome e o último sobrenome de uma pessoa qualquer, retorne-os em forma de citação bibliográfica conforme exemplo: Fulano Santos --> Santos, Fulano.


const valores = (fn,nome, sobrenome) => fn(nome,sobrenome)

console.log(valores((x,y)=>`${y}, ${x}`,'Fernando', 'De noronha'))



