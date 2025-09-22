//Q10. Escreva um programa que dados o primeiro nome e o último sobrenome de uma pessoa qualquer, retorne-os em forma de citação bibliográfica conforme exemplo: Fulano Santos --> Santos, Fulano.


function nome1 (nomeSobrenome){
    const parts = nomeSobrenome.trim().split(` `);
    const lastName = parts.pop();
    //o que o pop fizer vai ser permanente para o parts
    const firstName = parts.join(` `);
    return `${lastName}, ${firstName}`;
}

const nomeRecebido = `Arturo Vidal`
const citacao = nome1(nomeRecebido)

console.log(citacao)