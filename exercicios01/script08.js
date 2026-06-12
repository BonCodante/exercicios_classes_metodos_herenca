class Animal{
    constructor(nome, tipo, som){
        this.nome = nome
        this.tipo = tipo
        this.som = som
    }

    emitirSom(){

        console.log(`${this.nome} (${this.tipo}) diz:  ${this.som}!`)
    }
}

const meuCachorro = new Animal("Tusk", "Cachorro", "Au Au")
const meuGato = new Animal ("Garfield", "Gato", "Miau Miau")
const meuPassaro = new Animal ("Pop", "Passáro", "Piu Piu" )

meuCachorro.emitirSom()  
meuGato.emitirSom()
meuPassaro.emitirSom()