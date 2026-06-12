// 1. A Classe Pai (A base)

class Animal{
    constructor(nome){
        this.nome = nome
    }

    emitirSom(){
        return "Som génerio do Animal"
    }
}


// 2. A Classe Filha (A especialização)
// 'extends' é a palavra-chave que cria a herança
class Cachorro extends Animal{
    constructor(nome){
        // 'super' chama o construtor da classe Pai (Animal)
        super(nome)
    }

    emitirSom(){

        // Sobrescrita: O Cachorro "reescreve" o método do Pai
        return "Latido"
    }
}


// Testando
const meuCachorro = new Cachorro ("Tusk")
console.log(`${meuCachorro.nome} faz : ${meuCachorro.emitirSom()}`)