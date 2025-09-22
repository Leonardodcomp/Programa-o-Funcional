// Q11. Dados três valores, escreva um programa que retorne quantos desses três valores são maiores que o valor médio entre eles.

function reconhecerValores (valor1, valor2, valor3){

    const valorMedio = (valor1+valor2+valor3)/3
    
    if ((valor1>valorMedio && valor2>valorMedio) || (valor1>valorMedio && valor3>valorMedio) || (valor2>valorMedio && valor3>valorMedio)) {
    return '2'
    }

    if (valor1<valorMedio && valor2<valorMedio && valor3<valorMedio){
    return '0'

    } else {
    return '1'
    }
}




console.log(reconhecerValores(8,7,1))