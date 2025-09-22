//Q12 Q12. Escreva uma função recursiva que inverte uma string. Nome deve ser inverte

const inverte = (string) => {
    if (string.length <= 1) return string
    return inverte(string.slice(1)) + string[0]
}

console.log(inverte("macaco"))