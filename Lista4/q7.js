//Q7. Quociente da divisão entre dois números inteiros positivos fornecidos, n e m. Naturalmente, você não deve utilizar operadores de divisão da linguagem.

const divisao = (m,n) => {
    if(m<n) return 0
    else if (n==m) return 1
    else return divisao(m-n,n)+1

}

console.log(divisao(25,4))