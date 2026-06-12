class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
}

class Carrinho {
    constructor() { this.produtos = []; } // O coração do carrinho é uma lista vazia

    adicionar(produto) { this.produtos.push(produto); } // Adiciona um objeto Produto à lista

    calcularTotal() {
        // .reduce é o método "mestre" para somar listas
        return this.produtos.reduce((total, p) => total + p.preco, 0);
    }
}