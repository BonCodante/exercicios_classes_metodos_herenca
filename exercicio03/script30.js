class Elevador {
    constructor(totalAndares, capacidade) {
        this.andarAtual = 0; // O elevador sempre começa no térreo
        this.totalAndares = totalAndares;
        this.capacidade = capacidade;
        this.pessoas = 0;
    }

    entrar() {
        // Validação: não pode exceder a capacidade
        if (this.pessoas < this.capacidade) this.pessoas++;
    }

    subir() {
        // Validação: não pode subir além do último andar
        if (this.andarAtual < this.totalAndares) this.andarAtual++;
    }

    descer() {
        // Validação: não pode descer abaixo do térreo (andar 0)
        if (this.andarAtual > 0) this.andarAtual--;
    }
}