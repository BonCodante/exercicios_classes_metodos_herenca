class Veiculo {
    mover() {
        return "Movendo";
    }
}

class Aviao extends Veiculo {
    mover() {
        return "Avião voando";
    }
}

class Carro extends Veiculo {
    mover() {
        return "Carro andando";
    }
}

// Execução
const meuAviao = new Aviao();
const meuCarro = new Carro();

console.log(meuAviao.mover());
console.log(meuCarro.mover());