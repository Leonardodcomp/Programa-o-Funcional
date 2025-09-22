//Q7. Programa para retornar o menor valor entre três números quaisquer. Tente resolver considerando o sub-problema de determinar o menor valor entre dois números quaisquer (obs: em caso de valores iguais, deve-se retornar como resultado o próprio valor).
const a = 7
const b = 5
const c = 2


function menorvalor(){
    if (a===b){
        return a
    }
    if(a<b){
        return a
    } else{
        return b
    }
}
const mintotal = menorvalor()

function menortotal(){
    if (mintotal===c){
        return mintotal
    }
    if(mintotal<c){
        return mintotal
    } else{
        return c
    }
}
console.log(menortotal())