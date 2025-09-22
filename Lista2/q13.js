// Q13. Um móvel com velocidade constante percorre uma trajetória retilínea. Considere t0 = 0, o instante inicial e x0 = 500 a posição inicial. Escreva um programa para calcular a velocidade do objeto em um dado instante t e posição x

function parametros (t, x){
    const x0 = 500
    const deltaS = x - x0
    vm = deltaS/t
    return vm
}

console.log(parametros(10, 700))