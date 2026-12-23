// Exercício 83: O this que se perde
//
// O this depende de como a função é chamada. Ao passar objeto.metodo para
// outra função, ele vai sozinho, sem o objeto. Uma função com seta em volta
// resolve: ela chama o método do jeito certo.

import * as teste from "#teste";

class Placar {
  pontos = 0;

  marcar() {
    this.pontos++;
  }
}

const placar = new Placar();
[1, 2, 3].forEach(() => placar.marcar());
teste.igual(placar.pontos, 3);
