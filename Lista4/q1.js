//Q1. N-ésimo termo da sequência {3,6,12,24,48,...}.

const pa = (numero) => {
    if (numero==1) 
        return 3
    else 
        return pa(numero-1)*2
}

console.log(pa(3))

