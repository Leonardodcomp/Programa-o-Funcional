//Q7. Programa para retornar o menor valor entre três números quaisquer. Tente resolver considerando o sub-problema de determinar o menor valor entre dois números quaisquer (obs: em caso de valores iguais, deve-se retornar como resultado o próprio valor).

const valores = (fn1,fn2,a,b,c) => fn1(fn2(a,b),c)

const menorValor2 = (valor1, valor2) => {
    if (valor1<valor2) return valor1
    if(valor1>valor2) return valor2
    else return valor1
}

const menorValor3 = (menorValor2, valor3) => {
    if (menorValor2<valor3) return menorValor2
    if (valor3<menorValor2) return valor3
    else return menorValor2
}

console.log(valores(menorValor3,menorValor2, 3,2,1))