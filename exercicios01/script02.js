class Pessoa {
    constructor(nome) {
        this.nome = nome;
    }

    falar() {
        console.log(`Olá, meu nome é ${this.nome}`);
    }
}



const usuario = new Pessoa("Guilherme");
usuario.falar();