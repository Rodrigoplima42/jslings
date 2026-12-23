// Exercício 86: Da classe, e não do objeto
//
// Um método com static pertence à classe, e é chamado por ela. É útil para
// criar objetos de outro jeito, como a partir de um texto.

import * as teste from "#teste";

class Ponto {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  static lerTexto(texto) {
    const [x, y] = texto.split(",").map(Number);
    return new Ponto(x, y);
  }
}

const ponto = Ponto.lerTexto("3,7");
teste.igual(ponto.x, 3);
teste.igual(ponto.y, 7);
