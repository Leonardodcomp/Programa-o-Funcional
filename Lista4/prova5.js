//A função reduceL(acc)(lista) realiza a operação reduce (com operação de soma), só quemantém o somatório parcial em cada posição da lista final. Ou seja, retorna uma nova lista ondecada posição é o somatório acumulado até então.Exemplos reduceL(0)([1,2,3,4]) ---> [0,1,3,6,10] (ou seja: [0,0+1,0+1+2,0+1+2+3,0+1+2+3+4]) reduceL('a')(['e','i','o','u']) ---> ['a','ae','aei','aeio','aeiou']


const reduceL = (acc) => (lista) =>
  lista.reduce(
    (res, x) => [...res, res[res.length - 1] + x],
    [acc]
  );


  console.log(reduceL(0)([1,2,3,4]))