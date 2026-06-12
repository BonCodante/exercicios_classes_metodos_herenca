class Produto {
    constructor(nome, preco) {
        this.nome = nome
        this.preco = preco // Armazene apenas o número
    }

    aplicarDesconto(porcentagem) {
        // 1. Calculamos o valor do desconto: (preço * porcentagem) / 100
        const valorDesconto = (this.preco * porcentagem) / 100

        // 2. Atualizamos o preço subtraindo o desconto

        this.preco = this.preco - valorDesconto
    }
}

// Criamos o objeto com preço 2500 
const meuProduto = new Produto("Notebook", 2500)

// Aplicamos 10% de desconto
meuProduto.aplicarDesconto(10)

console.log(`O Produto ${meuProduto.nome} agora custa: R$ ${meuProduto.preco}`)

