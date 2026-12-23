// Exercício 80: Criando objetos em série
//
// Uma classe é um molde de objetos. O constructor prepara cada objeto novo, e
// o this é o objeto que está sendo criado. Para usar o molde, é preciso
// escrever new.

import * as teste from "#teste";

class Pet {
  constructor(nome) {
    this.nome = nome;
  }
}

const gato = new Pet("Mingau");
teste.igual(gato.nome, "Mingau");
