//Q10. Escreva uma função recursiva chamada tamanho que retorne o comprimento de uma string.

const tamanho = (string) => {
    if(string == "") return 1
    else return 1 + tamanho(string.slice(1))
}

console.log(tamanho("cavalo"))