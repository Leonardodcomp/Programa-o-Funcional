//Q5. Programa para calcular a distância euclidiana entre dois pontos [(x1,y1), (x2,y2)] no plano cartesiano. Utilize a equacao da reta para calcular a distancia quando a reta nao for pararela a nenhum dos eixos (abscissas ou ordenadas) e as versões simplificadas quando for paralela.

function pontos (x1,y1,x2,y2){
    const argum = (x2-x1)**2+(y2-y1)**2
    const raiz = Math.sqrt(argum)
    return (raiz)
}
console.log(pontos(1,1,2,2))


// ???terminar depois