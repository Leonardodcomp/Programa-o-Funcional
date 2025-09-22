// Q12. Escreva um programa para calcular o maior e o menor valor real das raízes de uma equação de segundo grau. A expressão genérica para cálculo das raízes é dada por -b +-raiz(delta)/2a

function valores (a,b,c){
    const delta = (b**2 - 4*a*c)
    const raiz1 = (-b + Math.sqrt(delta))/2*a
    const raiz2 = (-b - Math.sqrt(delta))/2*a
    if(raiz1>raiz2){
        return `O maior valor e ${raiz1} e o menor valor e ${raiz2}`
    } else {
        return `O maior valor e ${raiz2} e o menor valor e ${raiz1}`
    }
}


console.log (valores(1,-5,6))