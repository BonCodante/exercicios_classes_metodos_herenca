class Forma {
    desenhar() {
        return "Desenhando forma...";
    }
}

class Circulo extends Forma {
    desenhar() {
        return "Desenhando um círculo ◯";
    }
}

class Quadrado extends Forma {
    desenhar() {
        return "Desenhando um quadrado □";
    }
}

// Execução
const meuCirculo = new Circulo();
const meuQuadrado = new Quadrado();

console.log(meuCirculo.desenhar());
console.log(meuQuadrado.desenhar());    