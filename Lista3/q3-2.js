//Q3. Programa para determinar se três valores passados podem representar um triângulo ou não.
const valores = (lado1, lado2, lado3) => 
    (lado1+lado2>=lado3 && lado1+lado3>=lado2 && lado2+lado3) ? "os lados configuram um triangulo" : "os lados nao comfiguram um triangulo"

// esse e o if com o operador ternario
console.log(valores(1,3,5))