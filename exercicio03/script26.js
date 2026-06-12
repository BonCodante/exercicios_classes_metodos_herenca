class ContaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    transferir(valor, contaDestino) {
        // A regra de negócio: só transfere se tiver saldo
        if (this.saldo >= valor) {
            this.saldo -= valor;        // Debita do remetente
            contaDestino.saldo += valor; // Credita no destinatário
            console.log(`Transferência de R$${valor} concluída.`);
        }
    }
}