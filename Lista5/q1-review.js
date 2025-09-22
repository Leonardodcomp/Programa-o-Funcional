//Q1. Reconsidere o exemplo sobre as compras de produtos apresentado na aula sobre registros. Seu programa deve ser capaz de: (a) Mostrar o carrinho de compras com o preço dos produtos em outra moeda, aplicando-se alguma taxa de câmbio (ex. 5.5 vezes), (b) Calcular o valor total gasto com a compra, (c) Calcular o valor total gasto aplicando-se algum desconto, (d) Calcular o valor total gasto com os produtos frágeis, (e) Calcular o valor total gasto com produtos que se iniciam com uma determinada letra (ex. letra 'C'), (f) Calcular o valor médio gasto por tipo de produto com a compra realizada. Para resolver adequadamente os problemas descritos, seu programa deve fazer uso da notação mais compacta de representação e acesso a dados vista neste tópico e utilizar as três operações sobre coleções de dados estudadas: map, filter e reduce.
console.log(`Questao a)`)
carrinho = [
    { nome: 'Caneta', qtde: 10, preco: 7.99, fragil: true },
    { nome: 'Impressora', qtde: 1, preco: 649.50, fragil: true },
    { nome: 'Caderno', qtde: 4, preco: 27.10, fragil: false },
    { nome: 'Lapis', qtde: 3, preco: 5.82, fragil: false },
    { nome: 'Tesoura', qtde: 1, preco: 19.20, fragil: true },
]
const dolar = 0.18
const cambioDolar = (lista) => lista.map((compra)=> compra.preco*dolar)

console.log(cambioDolar(carrinho))

console.log(`Questao b)`)
const somaReduce = (acc, x) => acc + x
const valorTotalItens = (lista) => lista.map((x)=>x.preco * x.qtde)
console.log(valorTotalItens(carrinho))
const valorTotal = (lista) => lista.reduce(somaReduce,0)
console.log(valorTotal(valorTotalItens(carrinho)))

console.log(`Questao c)`)

const descontos = (desconto) => (lista) => lista.map((x) => x.preco - x.preco*(desconto/100))
console.log(descontos(10)(carrinho))

const valorTotalDesconto = (lista) => lista.reduce(somaReduce,0)

console.log(valorTotalDesconto(descontos(10)(carrinho)))

console.log('Letra d)')

const produtoFragil = (lista) => lista.filter((x)=> x.fragil)

console.log(produtoFragil(carrinho))

const somaFragil = (lista) => lista.map ((x)=> x.preco * x.qtde)
console.log(somaFragil(produtoFragil(carrinho)))

const somaTotalFragil = (lista) => lista.reduce(somaReduce,0)
console.log(somaTotalFragil(somaFragil(produtoFragil(carrinho))))

console.log('Letra e)')

const produtoInicial = (letra) => (lista) => lista.filter((x)=>x.nome[0] == letra)

console.log(produtoInicial('C')(carrinho))

