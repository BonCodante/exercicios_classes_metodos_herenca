class Usuario {
    constructor(nome) {
        this.nome = nome;
    }
}

class Professor extends Usuario {
    lancarNota() {
        return "Nota lançada no sistema";
    }
}

class Aluno extends Usuario {
    entregarTrabalho() {
        return "Trabalho entregue";
    }
}

// Execução
const prof = new Professor("Ana");
const aluno = new Aluno("Pedro");

console.log(prof.lancarNota());
console.log(aluno.entregarTrabalho());