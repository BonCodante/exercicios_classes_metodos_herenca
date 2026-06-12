class Personagem {
    constructor(nome, vida, ataque) {
        this.nome = nome;
        this.vida = vida;
        this.ataque = ataque;
    }

    atacar(inimigo) {
        console.log(`${this.nome} ataca ${inimigo.nome}!`);
        // O método recebe outro OBJETO como parâmetro e altera o ESTADO dele
        inimigo.vida -= this.ataque; 
    }
}