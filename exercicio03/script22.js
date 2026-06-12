class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
}

class Biblioteca {
    constructor() { this.livros = []; }

    adicionar(livro) { this.livros.push(livro); }

    buscarPorAutor(nome) {
        // O .filter é o "peneira" do sistema
        return this.livros.filter(livro => livro.autor === nome);
    }
}