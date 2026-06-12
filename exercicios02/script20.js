class CarroBase {
    constructor(marca) {
        this.marca = marca;
    }
}

class CarroEletrico extends CarroBase {
    constructor(marca, bateria) {
        super(marca); // O "Pai" cuida da marca
        this.bateria = bateria; // O "Filho" cuida da bateria
    }
}

const tesla = new CarroEletrico("Tesla", "85 kWh");
console.log(`Marca: ${tesla.marca}`);
console.log(`Bateria: ${tesla.bateria}`);