//Q5. Programa para calcular a distância euclidiana entre dois pontos (x1,y1) e (x2,y2)

const valores = (fn,ponto1, ponto2, ponto3, ponto4) => fn(ponto1,ponto2, ponto3, ponto4)

const exponencial = (expoente) => (base) => base**expoente
//const raizQuadrada = exponencial(1/2)
//const quadrado = exponencial(2)

console.log(valores((x1,y1,x2,y2)=>exponencial(1/2)(exponencial(2)((x2-x1)) + exponencial(2)((y2-y1))), 1,1,2,2))