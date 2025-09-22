// Q6. Programa para retornar a diferença entre o quadrado da soma dos 10 primeiros números naturais e a soma dos quadrados dos primeiros 10 números naturais. Ou seja, (1+2+3+...+10)**2−(1**2+2**2+3**2+...+10**2)
const lista = [1,2,3,4,5,6,7,8,9,10]
const quadrado = lista.map((x)=>x**2)
const somaQuadrado = quadrado.reduce((acc,x)=> acc+x)

const somaTotal = lista.reduce((acc,x)=> acc+x, 0)
const galeraQuadrado = somaTotal**2

console.log(galeraQuadrado - somaQuadrado)