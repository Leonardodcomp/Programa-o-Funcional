//Q6. Resto da divisão entre dois números inteiros positivos fornecidos, n e m. Naturalmente, você não deve utilizar operadores de divisão da linguagem.
const resto = (m,n) => {
    if(m<n) return m
    else return resto(m-n, n)
}
console.log(resto(10,6))