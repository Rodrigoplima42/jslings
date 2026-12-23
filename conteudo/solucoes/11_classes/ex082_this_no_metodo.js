// Exercício 82: O this nos métodos
//
// Os métodos ficam na classe, sem a palavra function. Para ler um dado do
// objeto, o this é obrigatório: só o nome não basta.

import * as teste from "#teste";

class Retangulo {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }

  area() {
    return this.largura * this.altura;
  }
}

teste.igual(new Retangulo(4, 3).area(), 12);
