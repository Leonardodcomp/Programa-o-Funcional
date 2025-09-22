// 1. Criar um registro base (congelado, vazio - opcional)
const aluno = Object.freeze({})

// 2. Criar uma turma base (congelada, vazia - opcional)
const turma = Object.freeze([])

let copiaTurma = [...turma] // começamos com uma cópia vazia da turma

// 3. Função para criar um novo aluno (sem modificar o objeto congelado)
const adicionarAluno = (nome, idade, matricula, curso) => ({
    nome,
    idade,
    matricula,
    curso
})

// 4. Função funcional para adicionar aluno à turma (retorna nova lista)
const adicionarTurma = (lista, registro) => [...lista, registro]

// 5. Adicionando elementos de forma funcional
copiaTurma = adicionarTurma(copiaTurma, adicionarAluno('Caliu', 50, 20250001193, 'SI'))
copiaTurma = adicionarTurma(copiaTurma, adicionarAluno('Pedro', 17, 20250001115, 'CC'))
copiaTurma = adicionarTurma(copiaTurma, adicionarAluno('Andre', 22, 20250001119, 'EC'))
copiaTurma = adicionarTurma(copiaTurma, adicionarAluno('Fernando', 19, 20250001113, 'SI'))
copiaTurma = adicionarTurma(copiaTurma, adicionarAluno('Maria', 89, 202500012233, 'CC'))

console.log(copiaTurma)