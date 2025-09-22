// Trio formado por: Leonardo Souza, Renato Vasconselos, Victor Gabriel



//1. Criar um registro
const aluno = Object.freeze({})


//2. Criar uma turma
const turma = Object.freeze([])


//3. Funcao adicionar aluno
const adicionarAluno = (nome, idade, matricula, curso) => { 
    aluno.nome = nome,
    aluno.idade = idade,
    aluno.matricula = matricula,
    aluno.curso = curso

    return {nome, idade, matricula, curso}

}

const adicionarTurma = (lista, registro) => [...lista, registro]

// 5. Criando alunos individualmente
const aluno0 = adicionarAluno('Caliu', 50, 20250001193, 'SI')
const turma1 = adicionarTurma(turma, aluno0)

const aluno1 = adicionarAluno('Pedro', 17, 20250001115, 'CC')
const turma2 = adicionarTurma(turma1, aluno1)

const aluno2 = adicionarAluno('Andre', 22, 20250001119, 'EC')
const turma3 = adicionarTurma(turma2, aluno2)

const aluno3 = adicionarAluno('Fernando', 19, 20250001113, 'SI')
const turma4 = adicionarTurma(turma3, aluno3)

const aluno4 = adicionarAluno('Maria', 89, 202500012233, 'CC')
const turma5 = adicionarTurma(turma4, aluno4)

//console.log(turma5)



//4. Listagem de alunos
const listarAlunos = (nome) => turma5.filter((x)=>x.nome == nome)

//console.log(listarAlunos('Pedro'))



//5. Buscar por curso
const buscarPorCurso = (curso) => turma5.filter((x)=>x.curso == curso)

//console.log(buscarPorCurso('SI'))


//6. Remover aluno
const removerAluno = (nome) => turma5.filter((x)=>x.nome !== nome)

//console.log(removerAluno('Caliu'))



//7. Ordenar turma
const turmaOrdenada = [...turma5].sort((a,b)=> a.matricula - b.matricula)

//console.log(copiaTurma)
//console.log(turmaOrdenada)


//8. Contagem de alunos
const AlunosSI = turma5.filter((x)=>x.curso == 'SI')
const AlunosEC = turma5.filter((x)=>x.curso == 'EC')
const AlunosCC = turma5.filter((x)=>x.curso == 'CC')

contagemAlunosSI = AlunosSI.length
contagemAlunosEC = AlunosEC.length
contagemAlunosCC = AlunosCC.length

//console.log (contagemAlunosCC)
//console.log (contagemAlunosEC)
//console.log (contagemAlunosSI)



//9. Edicao de dados

const alterarNome = (x) => (novoDado) => (turma5[x].nome = novoDado)
const alterarIdade = (x) => (novoDado) => (turma5[x].idade = novoDado)
const alterarMatricula = (x) => (novoDado) => (turma5[x].matricula = novoDado)
const alterarCurso = (x) => (novoDado) => (turma5[x].curso = novoDado)

console.log(turma5)
const alterarAluno = alterarCurso(0)('CC')
console.log(turma5)

