//Q10. Escreva um programa que dados o primeiro nome e o último sobrenome de uma pessoa qualquer, retorne-os em forma de citação bibliográfica conforme exemplo: Fulano Santos --> Santos, Fulano.

function nomeSobrenome (firstName, lastName){
    return `${lastName}, ${firstName}`;
}

console.log(nomeSobrenome('Arturo', 'Vidal'))