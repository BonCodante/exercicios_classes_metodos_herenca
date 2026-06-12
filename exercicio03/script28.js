class Estacionamento {
    constructor(vagasTotais) {
        this.vagasTotais = vagasTotais; // Limite máximo do sistema
        this.carros = [];              // Onde os dados são guardados
    }

    estacionar(carro) {
        // A regra de validação: "Só entre se ainda houver espaço"
        if (this.carros.length < this.vagasTotais) {
            this.carros.push(carro);
            return true; // Sucesso
        }
        return false; // Falha (lotado)
    }
}