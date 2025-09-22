const subcorried = (a) => (b) => (c) => (a)*(b-c)

const subtacao = subcorried (1)
const multi = (x) => (y) => subcorried (x)(y)(0)
const soma = (x) => (y) => subcorried (-1)(-x)(y)


console.log(soma(2)(3))