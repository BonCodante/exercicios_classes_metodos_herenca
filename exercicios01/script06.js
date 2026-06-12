    // A CLASSE é o molde, a "planta baixa" de como o contador será construído.
class Contador {
  
    // O CONSTRUCTOR é a função executada automaticamente no momento do "nascimento" (instanciação).
    // Ele define as propriedades iniciais (o estado) do objeto.
    constructor(valorInicial) {

    // 'this.valor' cria uma propriedade vinculada a este objeto. 
    // Estamos atribuindo a ela o valor que recebemos lá fora.
        this.valor = valorInicial
    }

    // MÉTODO: Define o comportamento "incrementar".
    incrementar() {
        this.valor = this.valor + 1
    }

    // MÉTODO: Define o comportamento "decrementar".
    decrementar() {

        // ESTRUTURA CONDICIONAL: Antes de subtrair, o 'if' protege o estado.
        // Só subtrai se o valor for estritamente maior que 0.
        if (this.valor > 0) {
            this.valor = this.valor - 1
        }
    }
}

// INSTANCIAÇÃO: Aqui criamos a "cópia real" do contador na memória (chamada meuContador).
const meuContador = new Contador(9)

// A partir daqui, estamos observando o "estado" do objeto em cada etapa da sua vida:

// Exibe o estado inicial do objeto.
console.log(`Valor inicial : ${meuContador.valor}`)

// Executa a ação de incrementar e exibe o estado atualizado.
meuContador.incrementar()
console.log(`Após incrementar ${meuContador.valor}`)

// Executa a ação de decrementar e exibe o estado final.
meuContador.decrementar()
console.log(`Após decrementar ${meuContador.valor}`)

