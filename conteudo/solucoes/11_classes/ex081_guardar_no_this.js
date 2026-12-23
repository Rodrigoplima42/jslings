// Exercício 81: Guardando no objeto
//
// Os parâmetros do constructor somem quando ele termina. Só fica no objeto o
// que for guardado no this.

import * as teste from "#teste";

class Conta {
  constructor(dono, saldo) {
    this.dono = dono;
    this.saldo = saldo;
  }
}

const conta = new Conta("Lia", 50);
teste.igual(conta.dono, "Lia");
teste.igual(conta.saldo, 50);
