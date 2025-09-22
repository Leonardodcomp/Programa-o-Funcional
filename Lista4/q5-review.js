//Q5. Potência natural do número 2: 2**n . Naturalmente, você não deve utilizar o operador de expoente da linguagem.

const pot = (n) => {
    if (n==0) return 1
    else return 2 * pot(n-1)
}

console.log(pot(3))