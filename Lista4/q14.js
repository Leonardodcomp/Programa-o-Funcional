//Q14. Criar uma função recursiva chamada repita que pega dois parâmetros e repete a string n vezes. O primeiro parâmetro txt é a string a ser repetida e o segundo parâmetro é o número de vezes que a string deve ser repetida.

const repita = (string, repete) => {
    if (string == "") return ""
    else return string[0].repeat(repete) + repita(string.slice(1), repete)
}
console.log(repita('macaco', 7))