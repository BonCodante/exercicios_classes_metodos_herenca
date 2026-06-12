class ItemPedido {
    constructor(qtd, preco) {
        this.quantidade = qtd;
        this.preco = preco;
    }

    total() {
        return this.quantidade * this.preco;
    }
}

// Instanciando
const item = new ItemPedido(3, 50);
console.log(`Total do Item: R$ ${item.total().toFixed(2)}`);