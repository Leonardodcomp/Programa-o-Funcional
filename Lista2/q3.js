//Q3. Programa para determinar se três valores passados podem representar um triângulo ou não.

function valores(x,y,z){
    if(x+y>z && x+z>y && y+z>x){
        return `Os valores formam um triangulo`
    }else{
        return `Os valores nao formam um triangulo`
    }
}

console.log(valores(5,2,5))