//Q2. Programa para encontrar o último elemento de uma lista passada. [dica: considere o uso da função pré-definida indexOf(...)]. Ex: ['Ana','Bia','Marcela','Carlos','Maria'] → 'Maria'. Faça também para encontrar o penúltimo.
lista = ['Ana','Bia','Marcela','Carlos','Maria']

const lastName = lista[lista.length-1]
const lastLastName = lista[lista.length-2]


console.log(lastLastName)