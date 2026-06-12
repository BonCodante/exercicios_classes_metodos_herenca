class Funcionario {
    constructor(nome, salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }
    calcularSalario() { return this.salarioBase; }
}

class Vendedor extends Funcionario {
    constructor(nome, salarioBase, comissao) {
        super(nome, salarioBase);
        this.comissao = comissao;
    }
    calcularSalario() { return this.salarioBase + this.comissao; }
}

class Diretor extends Funcionario {
    constructor(nome, salarioBase, bonus) {
        super(nome, salarioBase);
        this.bonus = bonus;
    }
    calcularSalario() { return this.salarioBase + this.bonus; }
}