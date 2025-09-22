//A função restoSeq(lista,n) elimina os primeiros n elementos da lista .

const restoSeq = (lista,n) => {
    rol = [...lista]
    const eliminar = rol.slice(n)
    return eliminar
}

console.log(restoSeq([1,2,3,4,5],3))
