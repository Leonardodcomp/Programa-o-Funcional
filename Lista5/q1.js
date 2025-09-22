carrinho = [
    { nome: 'Caneta', qtde: 10, preco: 7.99, fragil: true },
    { nome: 'Impressora', qtde: 1, preco: 649.50, fragil: true },
    { nome: 'Caderno', qtde: 4, preco: 27.10, fragil: false },
    { nome: 'Lapis', qtde: 3, preco: 5.82, fragil: false },
    { nome: 'Tesoura', qtde: 1, preco: 19.20, fragil: true },
]

//Q1. Reconsidere o exemplo sobre as compras de produtos apresentado na aula sobre registros. Seu programa deve ser capaz de: 
// (a) Mostrar o carrinho de compras com o preço dos produtos em outra moeda, aplicando-se alguma taxa de câmbio (ex. 5.5 vezes), 
// (b) Calcular o valor total gasto com a compra, 
// (c) Calcular o valor total gasto aplicando-se algum desconto, 
// (d) Calcular o valor total gasto com os produtos frágeis, 
// (e) Calcular o valor total gasto com produtos que se iniciam com uma determinada letra (ex. letra 'C'), 
// (f) Calcular o valor médio gasto por tipo de produto com a compra realizada. 


// Para resolver adequadamente os problemas descritos, seu programa deve fazer uso da notação mais compacta de representação e acesso a dados vista neste tópico e utilizar as três operações sobre coleções de dados estudadas: map, filter e reduce.


//a)
console.log('Letra A) ')
const ConversaoMoeda = (taxaCambioDolar = 0.18) => (lista) => lista.map((compra)=>compra.preco*taxaCambioDolar)

const pCarrinho = ConversaoMoeda()(carrinho)

console.log(pCarrinho)

//b)
console.log('Letra B) ')
const precoTotal = carrinho.map((x)=>x.preco*x.qtde)

console.log(precoTotal)

const somaReduce = (acc,compra)=> acc+compra

const somaTotal = precoTotal.reduce(somaReduce,0)

console.log(somaTotal)

//c)
console.log('Letra C) ')

const precoDesconto = (desconto) => somaTotal-(somaTotal*desconto/100)

console.log(precoDesconto(50))

//d)
console.log('Letra D) ')

const produtoFragil = carrinho.filter((x)=>x.fragil==true)
console.log(produtoFragil)

const produtoResistente = carrinho.filter((x)=>x.fragil==false)
console.log(produtoResistente)

const valorFragil = produtoFragil.map((x)=>x.preco*x.qtde)
console.log(valorFragil)

const valorTotalFragil = valorFragil.reduce(somaReduce,0)
console.log(valorTotalFragil)


//e)
console.log('Letra E) ')

const produtosComC = (letra) => (texto) => texto.nome[0]==letra
const produtosC = carrinho.filter(produtosComC('C'))
console.log(produtosC)

const valorProdutosC = produtosC.map((x)=>x.qtde*x.preco)
console.log(valorProdutosC)

const valorTotalProdutosC = valorProdutosC.reduce(somaReduce,0)
console.log(valorTotalProdutosC)

//f)
console.log('Letra F) ')


const valorResistente = produtoResistente.map((x)=>x.preco*x.qtde)
console.log(valorResistente)

const valorTotalResistente = valorResistente.reduce(somaReduce,0)
console.log(valorTotalResistente)

const mediaResistente = valorTotalResistente/valorResistente.length

const mediaFragil = valorTotalFragil/valorFragil.length

console.log(`A media gasta com produtos do tipo resistente é ${mediaResistente}`)
console.log(`A media gasta com produtos do tipo resistente é ${mediaFragil}`)