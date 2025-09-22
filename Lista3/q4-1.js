//Q4. Programa para classificar um triângulo em Equilátero, Isósceles ou Escaleno a partir dos valores de seus três lados.

//notação arrow
//retorno de função
//função como argumento
//funções anônimas

const valores = (fn, lado1, lado2, lado3) => fn(lado1,lado2,lado3)

const result = valores((lado1,lado2,lado3) => lado1===lado2 && lado2===lado3 ? 'triangulo e equilatero' : 'Nao e equilatero', 1, 2, 1 )

console.log(result)
