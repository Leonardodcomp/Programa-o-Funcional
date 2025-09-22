//Q7. Programa para retornar o menor valor entre três números quaisquer. Tente resolver considerando o sub-problema de determinar o menor valor entre dois números quaisquer (obs: em caso de valores iguais, deve-se retornar como resultado o próprio valor).

const valores = (fn1,fn2,a,b,c) => fn1(fn2(a,b),c)

const menorValor2 = (valor1, valor2)  => valor1<valor2 ? valor1 : valor2

console.log(valores((menorValor2,valor3)=>menorValor2<valor3 ? menorValor2 : valor3, menorValor2, 1, 2, 3))