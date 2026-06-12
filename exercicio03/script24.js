class Veiculo {
    constructor(modelo, manutencao) {
        this.modelo = modelo;
        this.manutencao = manutencao; // true = precisa, false = ok
    }
}

class Empresa {
    constructor() { this.veiculos = []; }

    adicionar(veiculo) { this.veiculos.push(veiculo); }

    listarManutencao() {
        // O .filter só deixa passar quem tem manutencao === true
        return this.veiculos.filter(veiculo => veiculo.manutencao === true);
    }
}