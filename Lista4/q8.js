//Q8. Máximo Divisor Comum (MDC) entre dois números inteiros positivos, n e m. Naturalmente, você não deve utilizar operadores de divisão da linguagem.

const mdc = (n,m) => {
    if (n>m) return mdc(m,n)
    else if (n==0) return m
    else return mdc(n,m-n)
}


console.log(mdc(12,13))