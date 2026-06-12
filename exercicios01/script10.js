class Lampada{
    constructor(){
        // Estado inicial: toda lâmpada começa desligada
        this.ligada = false

    }

    ligar(){
        // Mudamos o estado para true (verdadeiro/ligado)
        this.ligada = true
        console.log("A lâmpada foi ligada")
    }

    desligar(){
        // Mudamos o estado para false (falso/desligado)
        this.ligada = false
        console.log("A lâmpada foi desligada")
    }

    verificarEstado(){
        // Usamos o if para tomar uma decisão baseada no estado booleano
        if(this.ligada === true){
            console.log("A lãmpada está acessa.")
        }else{
                console.log("A lâmpada está apagada")
            }
    }
}

// Criando a instância
const minhaLampada = new Lampada()

minhaLampada.verificarEstado() // Começa apagada
minhaLampada.ligar()  // Muda o estado para true
minhaLampada.verificarEstado() // Agora está acendeu
minhaLampada.desligar() // Agora está desligada
