//Q4. Programa para classificar um triângulo em Equilátero, Isósceles ou Escaleno a partir dos valores de seus três lados.

//notação arrow
//retorno de função
//função como argumento
//funções anônimas

const valores = (fn, valor1, valor2, valor3) => fn(valor1,valor2,valor3)

const verificaTri = (lado1, lado2, lado3) => {
    if(lado1===lado2 && lado2===lado3){
        return 'Triagulo e equilatero'
    } if(lado1 === lado2 || lado2 === lado3 || lado3===lado1){
        return 'Triangulo e isosceles'
    } else{
    'Triangulo e escaleno'
    }
    
}


console.log(valores (verificaTri, 1,2,1))
