//Q3. Programa para determinar se três valores passados podem representar um triângulo ou não.
const valores = (lado1, lado2, lado3) => {
    if (lado1+lado2>=lado3 && lado1+lado3>=lado2 && lado2+lado3){
        return "os lados configuram um triangulo"
    }else{
        return "os lados inseridos nao retornam um triangulo"
    }
}

console.log(valores(1,3,5))