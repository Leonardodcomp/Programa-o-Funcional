//Q4. Programa para contar quantos elementos presentes numa primeira lista estão presentes numa segunda. Dica: o index de um elemento inexistente é -1. Ex: ['Ana','Bia','Marcela','Carlos','Maria'] e ['Bia','João, 'Marcela','Carlos','Camila'] 

const lista1 = ['Ana', 'Bia','Marcela','Carlos','Maria']
const lista2 = ['Bia','Joao','Marcela','Carlos','Camila']

const concordancia = lista1.filter((x)=> lista2.indexOf(x) !== -1)

console.log(concordancia)

const resultado = concordancia.length

console.log(resultado)