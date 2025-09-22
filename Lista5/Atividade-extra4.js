
//1. Criar um registro
const aluno = Object.freeze({})


//2. Criar uma turma
const turma = Object.freeze([])


const copiaTurma = [...turma]



//3. Funcao adicionar aluno
const adicionarAluno = (nome, idade, matricula, curso) => { 
    aluno.nome = nome,
    aluno.idade = idade,
    aluno.matricula = matricula,
    aluno.curso = curso

    return {nome, idade, matricula, curso}

}


const adicionarTurma = (lista,registro) => lista.push(registro)


//Adicionando elementos


aluno0 = adicionarAluno ('Caliu', 50, 20250001193, 'SI')
adicao0 = adicionarTurma (copiaTurma,aluno0)

aluno1 = adicionarAluno ('Pedro', 17, 20250001115, 'CC')
adicao1 = adicionarTurma (copiaTurma,aluno1)

aluno2 = adicionarAluno ('Andre', 22, 20250001119, 'EC')
adicao2 = adicionarTurma (copiaTurma,aluno2)

aluno3 = adicionarAluno ('Fernando', 19, 20250001113, 'SI')
adicao3 = adicionarTurma (copiaTurma,aluno3)

aluno4 = adicionarAluno ('Maria', 89, 202500012233, 'CC')
adicao4 = adicionarTurma (copiaTurma,aluno4)

//console.log(copiaTurma)



//4. Listagem de alunos
const listarAlunos = (nome) => copiaTurma.filter((x)=>x.nome == nome)

//console.log(listarAlunos('Andre'))



//5. Buscar por curso
const buscarPorCurso = (curso) => copiaTurma.filter((x)=>x.curso == curso)

//console.log(buscarPorCurso('SI'))


//6. Remover aluno
const removerAluno = (nome) => copiaTurma.filter((x)=>x.nome !== nome)

//console.log(removerAluno('Caliu'))



//7. Ordenar turma
const turmaOrdenada = [...copiaTurma].sort((a,b)=> a.matricula - b.matricula)

//console.log(copiaTurma)
//console.log(turmaOrdenada)


//8. Contagem de alunos
const AlunosSI = copiaTurma.filter((x)=>x.curso == 'SI')
const AlunosEC = copiaTurma.filter((x)=>x.curso == 'EC')
const AlunosCC = copiaTurma.filter((x)=>x.curso == 'CC')

contagemAlunosSI = AlunosSI.length
contagemAlunosEC = AlunosEC.length
contagemAlunosCC = AlunosCC.length

//console.log (contagemAlunosCC)
//console.log (contagemAlunosEC)
//console.log (contagemAlunosSI)



//9. Edicao de dados

const alterarNome = (x) => (novoDado) => (copiaTurma[x].nome = novoDado)
const alterarIdade = (x) => (novoDado) => (copiaTurma[x].idade = novoDado)
const alterarMatricula = (x) => (novoDado) => (copiaTurma[x].matricula = novoDado)
const alterarCurso = (x) => (novoDado) => (copiaTurma[x].curso = novoDado)

//console.log(copiaTurma)
//const alterarPedro = alterarCurso(2)('CC')
//console.log(copiaTurma)