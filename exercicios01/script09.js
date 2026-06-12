class Filme{
    constructor(titulo, anoLancamento){
        this.titulo = titulo
        this.anoLancamento = anoLancamento
    }


    filmeAno(){
        const anoAtual = new Date().getFullYear()
        const idade = anoAtual - this.anoLancamento

        console.log(`O filme ${this.titulo}, tem ${idade} anos. `)

        if (idade >10){
            console.log("Esse filme é considerado um clássico")
        }

    }
}

const meuFilme = new Filme ("As aventura de Tim Tim", 2011)

meuFilme.filmeAno()