// Classe base (O molde genérico)
class Funcionario{
    constructor(nome,salario){
        this.nome = nome
        this.salario = salario
    }

    exibirDetalhes(){
        return(`Funcionário: ${this.nome} Salário ${this.salario}`)
    }
}

// Classe filha (A especialização)
class Gerente extends Funcionario{
    constructor(nome,salario,departamento){
        // Chamamos o constructor do pai para o nome e salario
        super(nome,salario)
        // Adicionamos o atributo específico que só o Gerente tem
        this.departamento = departamento
    }

    exibirDetalhes(){
        // Sobrescrita do método para incluir o departamento
    return(`${super.exibirDetalhes()}, Departamento : ${this.departamento}`)
    }
}

// Instanciando
const meuGerente = new Gerente ("Guilherme", 7000, "Tecnologia")

console.log(meuGerente.exibirDetalhes())