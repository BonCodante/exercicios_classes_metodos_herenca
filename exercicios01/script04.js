class Carro {
    constructor(velocidade) {
        // Inicializamos a velocidade sempre em 0, não precisamos passar nada no new Carro()
        this.velocidade = 0
    }

    //  O método acelerar modifica o estado interno
    acelerar() {
        // Pegamos o valor atual e somamos 10 a ele
        this.velocidade = this.velocidade + 10

    }
}
// Criamos a instância
const meuCarro = new Carro()


// 4. Chamamos o método para mudar o estado
meuCarro.acelerar()
console.log(`Velocidade atual é : ${meuCarro.velocidade}`)

meuCarro.acelerar()
console.log(`Velocidade atual é : ${meuCarro.velocidade}`)

meuCarro.acelerar()
console.log(`Velocidade atual é : ${meuCarro.velocidade}`)


