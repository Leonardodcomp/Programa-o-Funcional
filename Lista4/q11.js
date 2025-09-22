//Q11. Dado um número, devolva a soma total desse número multiplicado por cada número entre 1 e 10. Nome da função deve ser multiSoma.

const multiSoma = (nfixo, n=10) => nfixo*n + multiSomaAux (nfixo, n)
const multiSomaAux = (nfixo, n) => {
    if (n==0) return 0
    else return multiSoma (nfixo, n-1)
}

console.log(multiSoma(2))