class Contato {
    constructor(nome, telefone) {
        this.nome = nome;
        this.telefone = telefone;
    }
}

class Agenda {
    constructor() { this.contatos = []; }

    adicionar(contato) { this.contatos.push(contato); }

    excluir(nome) {
        // A mágica da exclusão: "mantenha tudo o que NÃO for igual ao nome fornecido"
        this.contatos = this.contatos.filter(contato => contato.nome !== nome);
    }
}