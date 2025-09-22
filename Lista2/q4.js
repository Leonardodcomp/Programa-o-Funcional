//Q4. Programa para classificar um triângulo em Equilátero, Isósceles ou Escaleno a partir dos valores de seus três lados.

function valores(x,y,z){
    if(x===y && y===z){
        return `O triangulo e equilatero`
    }
    if (x===y || y===z || z===x){
        return `O triangulo e isosceles`
        
    }else{
        return 'O triangulo e escaleno'
    }
}
console.log(valores(3,3,3))