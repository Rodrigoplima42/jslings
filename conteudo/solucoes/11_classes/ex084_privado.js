// Exercício 84: O que é só da classe
//
// Um campo com # na frente só pode ser usado dentro da classe. Fora dela, nem
// ler dá. Ele precisa ser declarado no alto da classe.
//
// O get cria um campo que só pode ser lido, e que é calculado por uma função.

import * as teste from "#teste";

class Cofre {
  #saldo = 0;

  guardar(valor) {
    this.#saldo += valor;
  }

  get saldo() {
    return this.#saldo;
  }
}

const cofre = new Cofre();
cofre.guardar(100);
teste.igual(cofre.saldo, 100);
