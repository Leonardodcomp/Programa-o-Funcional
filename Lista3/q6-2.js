//Q6. Fornecidos três valores, a, b e c, escreva um programa que retorne quantos dos três são iguais. A resposta pode ser 3 (todos iguais), 2 (apenas um diferente) ou 0 (todos diferentes).

const valores = (fn,a,b,c) => fn(a,b,c)

const verificarValores = (valor1, valor2, valor3) => {
    if (valor1===valor2 && valor2===valor3) return '3'
    if (valor1 === valor2 || valor2===valor3 || valor1 === valor3) return '2'
    else return '0'
}

console.log(valores(verificarValores,4,4,1))