//Q2. N-ésimo termo da sequência {0,1,1,2,3,5,8,13,21,34,55,...}.

const fibonnaci = (numero) => {
    if (numero == 0) 
        return 0
    else if (numero == 1)
        return 1
    else
        return fibonnaci(numero-1)+fibonnaci(numero-2)
}

console.log(fibonnaci(20))