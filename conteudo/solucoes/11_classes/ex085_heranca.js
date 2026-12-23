// Exercício 85: Uma classe a partir de outra
//
// Com extends, uma classe herda tudo de outra. Se ela tiver o próprio
// constructor, precisa chamar o da outra com super antes de usar o this.

import * as teste from "#teste";

class Animal {
  constructor(nome) {
    this.nome = nome;
  }
}

class Cachorro extends Animal {
  constructor(nome, raca) {
    super(nome);
    this.raca = raca;
  }
}

const rex = new Cachorro("Rex", "vira-lata");
teste.igual(rex.nome, "Rex");
teste.igual(rex.raca, "vira-lata");
