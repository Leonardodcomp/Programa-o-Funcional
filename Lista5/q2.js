//Q2. Programa para encontrar o último elemento de uma lista passada. [dica: considere o uso da função pré-definida indexOf(...)]. Ex: ['Ana','Bia','Marcela','Carlos','Maria'] → 'Maria'. Faça também para encontrar o penúltimo.

const nomes = ['Ana', 'Bia', 'Marcela', 'Carlos','Maria']
const lastName = (lista) => lista[lista.length-1]
const preLastName = (lista) => lista[lista.length-2]

console.log(lastName(nomes))
console.log(preLastName(nomes))