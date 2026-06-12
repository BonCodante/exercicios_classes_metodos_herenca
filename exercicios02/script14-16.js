class Conta{
    constructor(titular,saldo){
        this.titular = titular
        this.saldo = saldo

    }

    exibirSaldo(){
        return `Saldo Atual de ${this.titular}: R$ ${this.saldo}`
    }
    
}

class ContaPoupanca extends Conta{
    constructor(titular,saldo, taxaJuros){
        // O super() passa o básico para a conta geral
        super(titular,saldo)
        // O atributo exclusivo da poupança
        this.taxaJuros = taxaJuros
    }

    aplicarJuros(){
        // Cálculo: saldo = saldo + (saldo * taxa)
        const rendimento = this.saldo * this.taxaJuros
        this.saldo += rendimento
        console.log(`Juros aplicado, o Rendimento : R$ ${rendimento.toFixed(2)}`)

    }
}

// Instanciando
const minhaPoupanca = new ContaPoupanca("Guilherme", 1000, 0.05) // 5% de juros
console.log(minhaPoupanca.exibirSaldo())

minhaPoupanca.aplicarJuros()

console.log(minhaPoupanca.exibirSaldo())

minhaPoupanca.aplicarJuros()

console.log(minhaPoupanca.exibirSaldo())