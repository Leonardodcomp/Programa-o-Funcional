//Q2. N-ésimo termo da sequência {0,1,1,2,3,5,8,13,21,34,55,...}.

const fibo = (elemento) => {
    if(elemento==0) return 0
    else if (elemento ==1) return 1
    else return fibo(elemento-1) + fibo(elemento-2)
}

console.log(fibo(8))