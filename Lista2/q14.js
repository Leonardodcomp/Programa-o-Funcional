//Q14. Programa que escreva por extenso um determinado algarismo passado como argumento.
function numeroExtenso (numero){
    const extenso = [
        'zero', 'um', 'dois', 'tres', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'
    ]
    if (numero>=0 && numero<=9){
        return extenso [numero]
    }else{
        return 'Numero inserido é inválido, insira um número de 0 a 9'
    }
}


console.log (numeroExtenso(0))