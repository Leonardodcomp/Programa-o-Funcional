//Q4. Fatorial de um número natural qualquer.

const fat = (numero) =>{
    if(numero==0) return 1
    else return numero*fat(numero-1)
}

console.log(fat(1))