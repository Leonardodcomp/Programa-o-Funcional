//Q6. Fornecidos três valores, a, b e c, escreva um programa que retorne quantos dos três são iguais. A resposta pode ser 3 (todos iguais), 2 (apenas um diferente) ou 0 (todos diferentes).

const valores = (fn,a,b,c) => fn(a,b,c)
console.log(valores((x,y,z)=>{if(x===y && y===z) return '3'; if(x===y || y===z || x===z) return '2'; else return '0'},5,5,5))