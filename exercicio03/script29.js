class Musica {
    constructor(nome, duracao) {
        this.nome = nome;
        this.duracao = duracao;
    }
}

class Playlist {
    constructor() { this.musicas = []; }

    adicionar(musica) { this.musicas.push(musica); }

    ordernarPorDuração() {
        // .sort é o método que organiza a lista
        return this.musicas.sort((a, b) => a.duracao - b.duracao);
    }
}