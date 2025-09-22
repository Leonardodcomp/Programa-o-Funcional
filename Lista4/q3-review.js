//Q3. Soma dos n primeiros números naturais.

const numero = (elemento) => {
    if (numero == 0) return 
    else return elemento + numero(elemento-1)
}