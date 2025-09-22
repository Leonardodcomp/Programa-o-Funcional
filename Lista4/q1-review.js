//Q1. N-ésimo termo da sequência {3,6,12,24,48,...}.

const pa = (elem) =>{
    if(elem == 1) return 3
    else return pa(elem-1)*2
}

console.log(pa(4))