//Q1. Programa para calcular a área de um retângulo dados os comprimentos de duas arestas

const areaRect = (fn, lado1, lado2) => fn(lado1,lado2);
const result = areaRect(((lado1,lado2) => lado1*lado2),2,4);


console.log(result)