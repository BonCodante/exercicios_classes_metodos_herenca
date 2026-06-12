class Temperatura {
    constructor(celsius) {

        // Inicializamos o objeto com o valor em Celsius
        this.valorCelsius = celsius
    }


    // Método que realiza a conversão e retorna o resultado
    paraFahreheit() {
        // Aplicamos a fórmula matemática
        const fahreheit = (this.valorCelsius * 9 / 5) + 32
        return fahreheit
    }
    // Método que permite atualizar o valor em Celsius
    atualizarCelsius(novoValor) {
        this.valorCelsius = novoValor
    }


}
// Criando uma instância com 25 graus Celsius
const clima = new Temperatura(25)

// Testando a conversão


// Atualizando para 30 Graus
clima.atualizarCelsius(30)
console.log(`A Temperatura em Celsius é : ${clima.valorCelsius}°C`)
console.log(`A Temperatura em fahreheit é ${clima.paraFahreheit()}°F`)