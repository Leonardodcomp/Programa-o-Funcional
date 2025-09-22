const aluno = Object.freeze({})

const turma = Object.freeze([])

const copiaAluno = {...aluno}
const copiaTurma = [...turma]

const adicionarAluno = (nome, idade, matricula, curso) => { 
    copiaAluno.nome = nome,
    copiaAluno.idade = idade,
    copiaAluno.matricula = matricula,
    copiaAluno.curso = curso

    return {nome, idade, matricula, curso}

}

const adicionarTurma = (lista,registro) => lista.push(registro)


//Adicionando elementos
aluno1 = adicionarAluno ('Caliu', 50, 20250001112, 'SI')
adicao1 = adicionarTurma (copiaTurma,aluno1)

aluno2 = adicionarAluno ('Pedro', 17, 20250001113, 'CC')
adicao2 = adicionarTurma (copiaTurma,aluno2)

aluno3 = adicionarAluno ('Andre', 22, 20250001114, 'EC')
adicao3 = adicionarTurma (copiaTurma,aluno3)

aluno4 = adicionarAluno ('Fernando', 19, 20250001115, 'SI')
adicao4 = adicionarTurma (copiaTurma,aluno4)

//console.log(copiaTurma)



//4. Listagem de alunos
const listarAlunos = (nome) => copiaTurma.filter((x)=>x.nome == nome)

//console.log(listarAlunos('Andre'))



//5. Buscar por curso
const buscarPorCurso = (curso) => copiaTurma.filter((x)=>x.curso == curso)

//console.log(buscarPorCurso('SI'))







