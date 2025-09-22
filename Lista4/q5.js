//Q5. Potência natural do número 2: 2**n . Naturalmente, você não deve utilizar o operador de expoente da linguagem.

const potencia = (numero) => {
    if (numero == 0)
        return 1
    else 
        return 2 * potencia(numero-1)
}
console.log(potencia(1))